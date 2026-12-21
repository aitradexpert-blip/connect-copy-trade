# Mentor Marketplace, Access, Earnings and Daily Payouts

## Outcome

Complete the mentor marketplace workflow without recreating the existing Affiliate dashboard, referral attribution, Mentor Hub, landing page, or payment tables. Mentors can set a client-facing monthly fee, collect it through HuMi's EFT-and-proof process, see separate earnings streams, and receive daily payouts when their cleared balance reaches R100. Admins verify bank receipt before activating a client subscription or marking an EFT payout paid.

## Confirmed rules

- **Two separate revenue streams:** the mentor sets the monthly fee paid by their own clients; separately, HuMi and the mentor split eligible HuMi app-subscription revenue 50/50 when that paying app subscriber was referred by that mentor. Never subtract a fixed HuMi fee from the mentor-set fee.
- A mentor pays no HuMi app subscription after one successful paid HuMi subscription from a client attributed to that mentor; this unlock is permanent.
- Before that first paid referral, a mentor gets limited setup only: create/share their mentor referral page and configure their client-facing plan. The full Mentor Hub unlocks after the qualifying payment.
- Mentors may connect no more than two of their own trading accounts, with at most one master account. Do not remove existing accounts as part of enforcement; grandfather existing records and block additions that would exceed the cap.
- A follower's mentor subscription lasts 30 days. At expiry without an approved renewal, copying pauses immediately; no grace period.
- Mentor and affiliate EFT payouts are processed daily, subject to a per-recipient minimum cleared balance of R100. Smaller balances roll forward.
- Use one primary referrer per signup and prevent duplicate mentor-plus-affiliate payment for the same HuMi subscription. Continue the affiliate's existing 50% recurring commission for affiliate-attributed subscriptions; mentor-attributed app subscriptions use the separate mentor 50/50 split.
- Prices and subscription limits come from `subscription_plans`; all stored monetary calculations use integer cents. The current public domain is `https://www.humi.co.za`.
- Do not treat proof-of-payment upload as proof that funds arrived. An administrator must match the transfer to HuMi's bank record before approval.

## Verified current state

- `/affiliates` already provides affiliate enrollment, a referral link, sign-up/commission history, date filters, and affiliate bank-detail entry. Keep and extend it rather than creating a second affiliate page.
- Signup already captures referral data in `Auth.tsx`; the database trigger classifies a referral as mentor, affiliate, self, or unknown. The referral row is unique per referred user.
- `MentorHub.tsx` currently has Home, Ideas, Copy, and Bot tabs; there is no Earnings tab.
- `/mentor-hub` is currently behind `PaidRoute` in `App.tsx`. `/ref/:slug` already renders a mentor landing page, but its CTA routes to authentication rather than a mentor-fee checkout.
- Existing migrations define `mentor_plans`, `mentor_subscriptions`, `mentor_ledger_entries`, `mentor_payout_accounts`, `mentor_payouts`, `affiliate_commissions`, and `approve_mentor_subscription()`; the expiry function also pauses linked copy relationships.
- The existing mentor-fee implementation conflicts with the confirmed money model: `mentor_plans` enforces a fixed R174.50 platform fee/minimum, and `approve_mentor_subscription()` subtracts that amount from the mentor-set fee. Replace this behavior additively and preserve historical rows.
- `/admin` already has an AdminRoute-protected tabbed screen with general pending payments, but no dedicated mentor marketplace approval or combined mentor/affiliate payout workflow.
- Live row counts, live function definitions, current RLS/storage policies, the configured business bank instructions, and the actual payment-success event that should issue HuMi subscription shares must be checked read-only before migration or launch. This plan does not assume those runtime details.

## Build sequence

### Phase 0 — Read-only financial and access preflight

1. Inspect the live definitions of mentor entitlement/unlock logic, referral attribution, subscription activation, `approve_mentor_subscription()`, expiry processing, `has_role()`, and the account-limit triggers. Confirm which payment webhook or verified billing record represents a successful HuMi app subscription charge and renewal.
2. Read current counts/statuses for mentor plans, mentor subscriptions, payout accounts, ledgers, mentor accounts, affiliate commissions, and pending subscriptions. Identify duplicate, legacy, over-cap, and already-paid records without updating them.
3. Check effective RLS and storage policies for all involved tables and payment proofs. Confirm public mentor pages can read only active plan/display information, never private payout or proof data.
4. Confirm the business EFT instructions and the manual bank-reconciliation procedure with the owner. If bank instructions are not configured, checkout stays unavailable; do not invent account details.
5. Record a before-state export/report of affected financial rows and the exact database objects to be changed. No live financial rows, existing accounts, or copy relationships are modified in this phase.

**Exit check:** there is one verified payment-success source for each revenue stream, an identified source for each legacy row, and an approved business-bank reconciliation procedure.

### Phase 1 — Correct the money model and make ledger writes safe

1. Add an additive migration that keeps existing tables and historical values. Retain the legacy `platform_fee_cents` column for compatibility/history, but stop using it to set a minimum mentor price or deduct from the mentor's client fee.
2. Extend the mentor ledger with explicit revenue-source and source-event identity, including a reference to the relevant HuMi app subscription payment/period for the app-subscription share. Add a unique idempotency key so repeated webhook delivery, approval retries, and renewal updates cannot create duplicate earnings.
3. Represent mentor client-fee collections and HuMi app-subscription shares as distinct ledger rows:
   - **Mentor client fee:** amount is the mentor's configured fee. For HuMi-collected EFT, the mentor receives the full mentor-set fee; no 50% HuMi app-subscription split is deducted from it. Record any separately authorized refund/adjustment as its own audited event, not as a hidden percentage.
   - **HuMi app subscription:** for a successfully paid HuMi plan attributed to a mentor, calculate a 50/50 split from the actual plan amount and persist both shares in cents. Use the same verified payment source and idempotency key on renewals.
4. Keep affiliate commissions attributed only to affiliate referrals; do not create an affiliate commission for a mentor-attributed user. Preserve the existing one-referrer-per-user record and ensure self-referrals never earn.
5. Add an affiliate payout record/link if needed to preserve each daily EFT batch and its bank reference. Reuse `mentor_payouts` and `mentor_ledger_entries.payout_id` for mentor payouts; do not replace them with a parallel payout framework unless the preflight proves their live data or constraints make that unsafe.
6. Route approvals, ledger credits, and payout-state transitions through transactional database functions. Check the signed-in caller's admin role using the existing server-validated role system; never trust browser state or client-supplied commission, net amount, approval user, or paid status.
7. Preserve public read access only for active mentor plan/display fields. Protect payout bank details and proof files with owner/admin access. Keep account numbers masked in displays and use private, time-limited proof access.

**Exit check:** tests prove a R349 app subscription attributed to a mentor creates one R174.50 mentor share and one R174.50 HuMi share; a mentor-set client fee is not reduced by R174.50; affiliate referrals still use their own 50% rule; duplicate payment events create no duplicate ledger row.

### Phase 2 — Permanent mentor access and pre-referral setup

1. Replace the single paid-route decision for `/mentor-hub` with explicit states: not a mentor, limited mentor setup, and permanently unlocked mentor. Preserve the existing protected route and paid checks for non-mentor features.
2. In limited setup, allow only mentor profile/landing-page setup, referral-link sharing, and creation/editing of the mentor's monthly client plan. Do not expose broadcasting, trade execution, copy-master controls, or unrestricted account connection before qualification.
3. On the first verified successful HuMi app-subscription payment attributed to the mentor, atomically set the permanent unlock once. Later cancellations or non-payment do not revoke this entitlement. Do not unlock on signup, referral click, proof upload, or an unverified pending payment.
4. After unlock, allow full Mentor Hub access without requiring a paid HuMi subscription. Enforce the two-account/one-master limit at the account-creation/update boundary as well as in the UI. Do not delete, demote, or disconnect grandfathered accounts automatically; report existing over-cap states and block further additions until within policy.
5. Ensure students can copy the mentor's designated master account only when the follower's mentor subscription is active. Preserve the existing immediate-pause expiry behavior and require approved renewal to resume copying.

**Exit check:** an unqualified mentor can set/share a page but cannot broadcast or copy; a verified paid referral permanently unlocks the hub; an unrelated user's subscription does not unlock it; an already-unlocked mentor remains unlocked after referral cancellation; cap checks reject a third account and a second master without changing old accounts.

### Phase 3 — Mentor plan setup and Earnings tab

1. Add a focused limited-setup panel that reuses the existing mentor profile and `/ref/:slug` data. It supports landing-page details, a tracked share link on `https://www.humi.co.za`, and a mentor-selected monthly client price stored in cents.
2. For the first marketplace release, offer the agreed HuMi-collected EFT/proof route. Do not pretend the fixed-price PayPal hosted button can charge different mentor prices. Keep any mentor-direct collection path clearly separate and disabled until it can be verified and reconciled safely.
3. Add a Mentor Hub Earnings tab for unlocked mentors. Include editable plan price, private payout-bank details, verification status, active/pending client counts, and history filters.
4. Show the two revenue streams in separate sections and totals: mentor client-fee payments, and the mentor's 50% share of attributed HuMi app subscriptions. Include gross, mentor share, status, eligible date, and payout reference; do not combine the rows into one ambiguous "platform fee" total.
5. Show daily-payout readiness from cleared records only, the R100 threshold, rollover amount, paid history, and masked bank details. Prevent client-side edits to computed earnings or payout status.

**Exit check:** changing a plan only affects new checkouts; an existing pending/active subscriber keeps its price snapshot. Earnings totals equal their underlying ledger rows for each stream and date range.

### Phase 4 — Mentor landing-page subscription and EFT proof flow

1. Extend `/ref/:slug` with the active mentor plan, price, billing period, payment method, subscription terms, and a Subscribe action. Do not expose mentor bank or payout-account details publicly.
2. For signed-out visitors, preserve the mentor slug and intended subscribe action through authentication, then return to the same checkout. Keep existing share/idea attribution and the correct primary domain.
3. For signed-in followers, reject self-subscription, prevent duplicate active or pending subscriptions, and create a server-generated unique payment reference tied to the pending subscription. Snapshot the current mentor plan price in integer cents.
4. Display only configured HuMi business EFT instructions. Require a matching amount and reference; allow upload of a supported proof file to private storage. Save the proof path, never a public URL. Proof submission creates a pending review only; it does not activate copying or unlock a mentor.
5. Provide clear pending, rejected/re-upload, approved, active, and expired states. Pending/active duplicates should route users to their existing record instead of collecting again.
6. Admin approval begins the 30-day period only after the actual bank receipt has been reconciled. The approval transaction activates the subscription, creates exactly one client-fee ledger entry, resumes the eligible mentor copy relationship, and notifies the follower. Rejection records an admin reason and leaves copy inactive.
7. When the 30-day term expires without approved renewal, keep the current immediate `past_due`/inactive copy-pause rule; do not add a grace period.

**Exit check:** a submitted receipt alone cannot activate a subscription; a reconciled EFT activates once; wrong amount/reference and self-subscription are rejected; duplicate requests are idempotent; expiry pauses copying immediately.

### Phase 5 — Admin marketplace approvals and daily payout operations

1. Add a dedicated marketplace operations tab to the existing protected `/admin` screen rather than creating a second admin interface.
2. Build the pending mentor-payment queue with mentor/follower/plan/amount/reference, proof preview through a short-lived authorized URL, and bank-reconciliation status. Approve only after matching the actual bank transaction; capture the bank transaction reference/date. Reject with a reason and allow corrected proof resubmission.
3. Build daily payout queues for mentors and affiliates, grouped by recipient and never mixing their earnings. Include cleared balance, sub-R100 rollover, verified bank-detail status, masked destination, included ledger rows, and payout-period range.
4. For each recipient, prepare a payout only when that recipient's cleared amount is at least R100. Keep sub-threshold balances unpaid and roll them into the next day's total. Respect each ledger row's `available_at`; do not accelerate funds to make the threshold.
5. Because the current agreed flow is EFT, the app records a manually executed bank transfer; it does not claim to send money automatically. Require the admin to enter the bank reference and paid date after the EFT is sent. A transactional admin-only operation creates the payout record and marks precisely the included ledger rows/commissions paid atomically, preventing double payment.
6. Add auditable history for paid, rejected, reversed, and corrected payouts. Do not let an admin mark a payout paid without a reference; do not let ordinary users alter payout or approval statuses.
7. Extend the existing Affiliate dashboard with actual payout history/status from the payout records; retain its referral link, 50% recurring commission display, date filters, and bank-detail form.

**Exit check:** daily queue reconciles exactly to ledger totals; two simultaneous admin actions cannot pay the same rows twice; a sub-R100 balance rolls over; missing/unverified destination blocks payout; both mentor and affiliate see the same confirmed status the admin recorded.

### Phase 6 — Verification and controlled release

1. Add focused tests for the 50/50 app-subscription split, untouched mentor-set fee, one-referrer exclusivity, permanent unlock, pre-unlock restrictions, 2-account/1-master cap, duplicate webhook/approval idempotency, R100 rollover, payout atomicity, bank-reconciled approval, 30-day expiry, and immediate copy pause.
2. Exercise user journeys in the preview: pre-unlock mentor setup; first verified paid referral; full Mentor Hub/Earnings; public mentor page to EFT proof; admin bank reconciliation/approval; follower copy activation/expiry; mentor and affiliate daily payout; user payout-history view.
3. Run database policy checks for owner/admin access, anonymous plan reads, private proofs, bank details, and restricted financial writes. Confirm user roles are checked server-side through the existing role system.
4. Run all monetary flows in test/staging data first. Compare before/after ledger totals and legacy rows, then make the additive migration and deploy the reviewed functions. Never backfill or change live balances until the read-only reconciliation has been signed off.
5. Keep checkout/payout operations disabled until the business EFT instructions, payment-success source, bank-reconciliation procedure, and legal review of mentor trade-idea/subscription wording are confirmed. The existing exact FSCA disclosure must remain unchanged.

## Technical decisions

- Prefer additive migrations and the existing marketplace tables; preserve historical values and API compatibility until callers are migrated. Do not drop columns or rewrite live financial rows as a cleanup shortcut.
- Use one authenticated, role-checked transactional path for every approval, entitlement unlock, ledger credit, and payout transition. Row-level policies must independently protect the data.
- Keep public plan display separate from private payment proof, bank account data, ledger details, and admin actions.
- Treat PayPal's existing hosted fixed-price button as unrelated to mentor-specific pricing. MVP mentor fees use HuMi-collected EFT/proof and manual bank reconciliation.
- Keep all stored money in integer cents and calculate percentages in database functions from the authoritative paid amount; the UI is read-only for calculated amounts.

## Dependencies to resolve before release

- HuMi's official EFT beneficiary/bank instructions and how they will be configured for payer display.
- The verified HuMi app-subscription payment event and renewal event to use as the source for the recurring mentor 50/50 share.
- A reconciler/admin must confirm bank receipt; proof images alone are insufficient.
- Legal review of the mentor marketplace terms and trade-idea wording. Do not market mentorship as guaranteed returns or financial advice.