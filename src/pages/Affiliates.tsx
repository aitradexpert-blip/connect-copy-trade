import { useEffect, useMemo, useState } from "react";
import AppLayout from "@/components/AppLayout";
import ShareMenu from "@/components/share/ShareMenu";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { buildShareLink } from "@/lib/referral";
import { formatZar } from "@/lib/mentorFees";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CalendarDays, Check, Copy, Loader2, Users, Wallet } from "lucide-react";

interface AffiliateRecord {
  id: string;
  user_id: string;
  referral_code: string;
  commission_pct: number;
  status: string;
  bank_name: string | null;
  account_holder: string | null;
  account_number: string | null;
  branch_code: string | null;
}

interface CommissionRecord {
  id: string;
  referred_user_id: string;
  plan_name: string | null;
  period_month: string;
  subscription_amount_cents: number;
  commission_cents: number;
  status: string;
  payout_reference: string | null;
  paid_at: string | null;
  available_at: string;
}

const emptyBankDetails = { bank_name: "", account_holder: "", account_number: "", branch_code: "" };

export default function Affiliates() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [affiliate, setAffiliate] = useState<AffiliateRecord | null>(null);
  const [commissions, setCommissions] = useState<CommissionRecord[]>([]);
  const [referralCount, setReferralCount] = useState(0);
  const [bankDetails, setBankDetails] = useState(emptyBankDetails);
  const [fromMonth, setFromMonth] = useState("");
  const [toMonth, setToMonth] = useState("");
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [savingBank, setSavingBank] = useState(false);
  const [copied, setCopied] = useState(false);

  const loadData = async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const [affiliateResult, commissionResult, referralResult] = await Promise.all([
        supabase.from("affiliates").select("*").eq("user_id", user.id).maybeSingle(),
        supabase.from("affiliate_commissions").select("*").eq("affiliate_user_id", user.id).order("period_month", { ascending: false }).limit(1000),
        supabase.from("referral_signups").select("id", { count: "exact", head: true }).eq("referrer_user_id", user.id).eq("ref_type", "affiliate"),
      ]);
      if (affiliateResult.error) throw affiliateResult.error;
      if (commissionResult.error) throw commissionResult.error;
      if (referralResult.error) throw referralResult.error;

      const row = affiliateResult.data as AffiliateRecord | null;
      setAffiliate(row);
      setCommissions((commissionResult.data || []) as CommissionRecord[]);
      setReferralCount(referralResult.count || 0);
      if (row) {
        setBankDetails({
          bank_name: row.bank_name || "",
          account_holder: row.account_holder || "",
          account_number: row.account_number || "",
          branch_code: row.branch_code || "",
        });
      }
    } catch (error: any) {
      toast({ title: "Could not load affiliate details", description: error.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void loadData(); }, [user?.id]);

  const visibleCommissions = useMemo(() => commissions.filter((item) => {
    if (fromMonth && item.period_month < fromMonth) return false;
    if (toMonth && item.period_month > toMonth) return false;
    return true;
  }), [commissions, fromMonth, toMonth]);

  const lifetimeEarnings = commissions.reduce((sum, item) => sum + item.commission_cents, 0);
  const paidOut = commissions.filter((item) => item.status === "paid").reduce((sum, item) => sum + item.commission_cents, 0);
  const now = Date.now();
  const availableBalance = commissions
    .filter((item) => item.status !== "paid" && item.status !== "refunded" && new Date(item.available_at).getTime() <= now)
    .reduce((sum, item) => sum + item.commission_cents, 0);
  const thisMonth = new Date().toISOString().slice(0, 7);
  const paidThisMonth = commissions.filter((item) => item.period_month.slice(0, 7) === thisMonth).length;
  const referralUrl = affiliate ? buildShareLink("affiliate", affiliate.referral_code) : "";
  const bankReady = Object.values(bankDetails).every((value) => value.trim().length > 0);

  const joinProgram = async () => {
    if (!user?.id) return;
    setJoining(true);
    try {
      const code = `humi-${user.id.replace(/-/g, "").slice(0, 12)}`;
      const { error } = await supabase.from("affiliates").insert({
        user_id: user.id,
        referral_code: code,
        commission_pct: 50,
        status: "active",
      });
      if (error) throw error;
      toast({ title: "Affiliate account ready", description: "Your tracked referral link is ready to share." });
      await loadData();
    } catch (error: any) {
      toast({ title: "Could not join the affiliate program", description: error.message, variant: "destructive" });
    } finally {
      setJoining(false);
    }
  };

  const saveBankDetails = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user?.id || !affiliate || !bankReady) return;
    setSavingBank(true);
    try {
      const { error } = await supabase.from("affiliates").update(bankDetails).eq("user_id", user.id);
      if (error) throw error;
      toast({ title: "Payout details saved" });
      await loadData();
    } catch (error: any) {
      toast({ title: "Could not save payout details", description: error.message, variant: "destructive" });
    } finally {
      setSavingBank(false);
    }
  };

  const copyLink = async () => {
    if (!referralUrl) return;
    try {
      await navigator.clipboard.writeText(referralUrl);
      setCopied(true);
      toast({ title: "Referral link copied" });
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast({ title: "Copy was blocked", description: "Use the Share menu to send your link." });
    }
  };

  if (loading) {
    return <AppLayout><div className="flex min-h-[50vh] items-center justify-center"><Loader2 className="h-7 w-7 animate-spin text-primary" /></div></AppLayout>;
  }

  if (!affiliate) {
    return (
      <AppLayout>
        <div className="mx-auto max-w-3xl space-y-6 p-4 md:p-8">
          <div>
            <p className="text-sm font-medium text-primary">HuMi Partner Program</p>
            <h1 className="mt-1 text-3xl font-bold">Become an affiliate</h1>
            <p className="mt-2 text-muted-foreground">Share HuMi with your audience and track every attributed signup and paid subscription.</p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>50% recurring commission</CardTitle>
              <CardDescription>You earn half of each referred member’s paid HuMi subscription while they remain active. Payouts are processed daily when earnings have cleared.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={joinProgram} disabled={joining} className="min-h-11">
                {joining ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Users className="mr-2 h-4 w-4" />}
                Join the affiliate program
              </Button>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">HuMi Partner Program</p>
            <h1 className="mt-1 text-3xl font-bold">Affiliate dashboard</h1>
            <p className="mt-2 text-muted-foreground">Your referrals, recurring commissions, and daily payout status.</p>
          </div>
          <Badge variant={affiliate.status === "active" ? "default" : "secondary"}>{affiliate.status}</Badge>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Your tracked link</CardTitle>
            <CardDescription>Signups from this link are attributed to your affiliate account for 30 days.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <code className="min-w-0 flex-1 break-all rounded-md bg-muted px-3 py-2 text-sm">{referralUrl}</code>
            <div className="flex gap-2">
              <Button variant="outline" onClick={copyLink} className="min-h-11">
                {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                Copy
              </Button>
              <ShareMenu text="Join HuMi and explore its trading tools." url={referralUrl} />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card><CardContent className="p-5"><Users className="mb-3 h-5 w-5 text-primary" /><p className="text-2xl font-bold">{referralCount}</p><p className="text-sm text-muted-foreground">Attributed signups</p></CardContent></Card>
          <Card><CardContent className="p-5"><CalendarDays className="mb-3 h-5 w-5 text-primary" /><p className="text-2xl font-bold">{paidThisMonth}</p><p className="text-sm text-muted-foreground">Paid subscriptions this month</p></CardContent></Card>
          <Card><CardContent className="p-5"><Wallet className="mb-3 h-5 w-5 text-primary" /><p className="text-2xl font-bold">{formatZar(lifetimeEarnings)}</p><p className="text-sm text-muted-foreground">Commission earned</p></CardContent></Card>
          <Card><CardContent className="p-5"><Wallet className="mb-3 h-5 w-5 text-primary" /><p className="text-2xl font-bold">{formatZar(availableBalance)}</p><p className="text-sm text-muted-foreground">Cleared for daily payout</p></CardContent></Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Card>
            <CardHeader>
              <CardTitle>Commission history</CardTitle>
              <CardDescription>Amounts are shown in South African rand. Referred account IDs are shortened for privacy.</CardDescription>
              <div className="flex flex-wrap gap-3 pt-2">
                <div className="space-y-1"><Label htmlFor="affiliate-from">From</Label><Input id="affiliate-from" type="date" value={fromMonth} onChange={(event) => setFromMonth(event.target.value)} className="w-44" /></div>
                <div className="space-y-1"><Label htmlFor="affiliate-to">To</Label><Input id="affiliate-to" type="date" value={toMonth} onChange={(event) => setToMonth(event.target.value)} className="w-44" /></div>
                {(fromMonth || toMonth) && <Button variant="ghost" className="mt-auto min-h-11" onClick={() => { setFromMonth(""); setToMonth(""); }}>Clear dates</Button>}
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader><TableRow><TableHead>Period</TableHead><TableHead>Member</TableHead><TableHead>Subscription</TableHead><TableHead>Your share</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {visibleCommissions.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{new Date(`${item.period_month}T00:00:00`).toLocaleDateString("en-ZA", { month: "short", year: "numeric" })}</TableCell>
                        <TableCell className="font-mono text-xs">{item.referred_user_id.slice(0, 8)}…</TableCell>
                        <TableCell>{formatZar(item.subscription_amount_cents)}</TableCell>
                        <TableCell className="font-medium">{formatZar(item.commission_cents)}</TableCell>
                        <TableCell><Badge variant={item.status === "paid" ? "secondary" : "outline"}>{item.status === "pending" && new Date(item.available_at).getTime() > now ? "Clearing" : item.status}</Badge>{item.paid_at && <span className="ml-2 text-xs text-muted-foreground">{new Date(item.paid_at).toLocaleDateString("en-ZA")}</span>}</TableCell>
                      </TableRow>
                    ))}
                    {visibleCommissions.length === 0 && <TableRow><TableCell colSpan={5} className="h-24 text-center text-muted-foreground">No commissions in this date range yet.</TableCell></TableRow>}
                  </TableBody>
                </Table>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">Paid out to date: {formatZar(paidOut)}. Daily payout records appear here once an administrator confirms payment.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payout bank details</CardTitle>
              <CardDescription>Keep these details current so daily payouts can be reconciled correctly.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={saveBankDetails}>
                <div className="space-y-2"><Label htmlFor="affiliate-bank">Bank name</Label><Input id="affiliate-bank" value={bankDetails.bank_name} onChange={(event) => setBankDetails({ ...bankDetails, bank_name: event.target.value })} required /></div>
                <div className="space-y-2"><Label htmlFor="affiliate-holder">Account holder</Label><Input id="affiliate-holder" value={bankDetails.account_holder} onChange={(event) => setBankDetails({ ...bankDetails, account_holder: event.target.value })} required /></div>
                <div className="space-y-2"><Label htmlFor="affiliate-account">Account number</Label><Input id="affiliate-account" inputMode="numeric" autoComplete="off" value={bankDetails.account_number} onChange={(event) => setBankDetails({ ...bankDetails, account_number: event.target.value })} required /></div>
                <div className="space-y-2"><Label htmlFor="affiliate-branch">Branch code</Label><Input id="affiliate-branch" inputMode="numeric" value={bankDetails.branch_code} onChange={(event) => setBankDetails({ ...bankDetails, branch_code: event.target.value })} required /></div>
                <Button type="submit" disabled={savingBank || !bankReady} className="min-h-11 w-full">
                  {savingBank && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save payout details
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}