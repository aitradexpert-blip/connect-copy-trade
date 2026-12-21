export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      academy_progress: {
        Row: {
          lessons: NonNullable<Json>
          quizzes: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          lessons?: NonNullable<Json>
          quizzes?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          lessons?: NonNullable<Json>
          quizzes?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      affiliate_commissions: {
        Row: {
          affiliate_user_id: string
          available_at: string
          commission_cents: number
          created_at: string
          id: string
          paid_at: string | null
          payout_reference: string | null
          period_month: string
          plan_name: string | null
          referred_user_id: string
          status: string
          subscription_amount_cents: number
        }
        ComputedFields: never
        Insert: {
          affiliate_user_id: string
          available_at?: string
          commission_cents: number
          created_at?: string
          id?: string
          paid_at?: string | null
          payout_reference?: string | null
          period_month: string
          plan_name?: string | null
          referred_user_id: string
          status?: string
          subscription_amount_cents: number
        }
        Update: {
          affiliate_user_id?: string
          available_at?: string
          commission_cents?: number
          created_at?: string
          id?: string
          paid_at?: string | null
          payout_reference?: string | null
          period_month?: string
          plan_name?: string | null
          referred_user_id?: string
          status?: string
          subscription_amount_cents?: number
        }
        Relationships: []
      }
      affiliates: {
        Row: {
          account_holder: string | null
          account_number: string | null
          bank_name: string | null
          branch_code: string | null
          commission_pct: number
          created_at: string
          id: string
          referral_code: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_holder?: string | null
          account_number?: string | null
          bank_name?: string | null
          branch_code?: string | null
          commission_pct?: number
          created_at?: string
          id?: string
          referral_code: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          account_holder?: string | null
          account_number?: string | null
          bank_name?: string | null
          branch_code?: string | null
          commission_pct?: number
          created_at?: string
          id?: string
          referral_code?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_bot_assignments: {
        Row: {
          auto_execute: boolean | null
          bot_id: string
          created_at: string
          executed_at: string | null
          id: string
          signal_id: string | null
          status: string
          subscription_mentor_id: string | null
          trading_account_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_execute?: boolean | null
          bot_id: string
          created_at?: string
          executed_at?: string | null
          id?: string
          signal_id?: string | null
          status?: string
          subscription_mentor_id?: string | null
          trading_account_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          auto_execute?: boolean | null
          bot_id?: string
          created_at?: string
          executed_at?: string | null
          id?: string
          signal_id?: string | null
          status?: string
          subscription_mentor_id?: string | null
          trading_account_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_bot_assignments_bot_id_fkey"
            columns: ["bot_id"]
            isOneToOne: false
            referencedRelation: "ai_bots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_bot_assignments_signal_id_fkey"
            columns: ["signal_id"]
            isOneToOne: false
            referencedRelation: "trading_signals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_bot_assignments_subscription_mentor_id_fkey"
            columns: ["subscription_mentor_id"]
            isOneToOne: false
            referencedRelation: "mentor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_bot_assignments_trading_account_id_fkey"
            columns: ["trading_account_id"]
            isOneToOne: false
            referencedRelation: "public_master_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_bot_assignments_trading_account_id_fkey"
            columns: ["trading_account_id"]
            isOneToOne: false
            referencedRelation: "trading_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_bots: {
        Row: {
          bot_name: string
          created_at: string
          id: string
          settings: Json | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bot_name: string
          created_at?: string
          id?: string
          settings?: Json | null
          status?: string
          updated_at?: string
        }
        Update: {
          bot_name?: string
          created_at?: string
          id?: string
          settings?: Json | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      announcements: {
        Row: {
          audience: Database["public"]["Enums"]["announcement_audience"]
          body: string
          created_at: string
          created_by: string | null
          ends_at: string | null
          id: string
          is_active: boolean
          starts_at: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience?: Database["public"]["Enums"]["announcement_audience"]
          body: string
          created_at?: string
          created_by?: string | null
          ends_at?: string | null
          id?: string
          is_active?: boolean
          starts_at?: string
          title: string
          updated_at?: string
        }
        Update: {
          audience?: Database["public"]["Enums"]["announcement_audience"]
          body?: string
          created_at?: string
          created_by?: string | null
          ends_at?: string | null
          id?: string
          is_active?: boolean
          starts_at?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      bankii_wallets: {
        Row: {
          balance: number | null
          bankii_user_id: string | null
          created_at: string | null
          currency: string | null
          deposit_address: string | null
          id: string
          last_synced_at: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance?: number | null
          bankii_user_id?: string | null
          created_at?: string | null
          currency?: string | null
          deposit_address?: string | null
          id?: string
          last_synced_at?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          balance?: number | null
          bankii_user_id?: string | null
          created_at?: string | null
          currency?: string | null
          deposit_address?: string | null
          id?: string
          last_synced_at?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      broker_deposit_addresses: {
        Row: {
          address: string
          broker_name: string | null
          cached_at: string | null
          currency: string | null
          expires_at: string | null
          id: string
          trading_account_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address: string
          broker_name?: string | null
          cached_at?: string | null
          currency?: string | null
          expires_at?: string | null
          id?: string
          trading_account_id?: string | null
          user_id: string
        }
        Update: {
          address?: string
          broker_name?: string | null
          cached_at?: string | null
          currency?: string | null
          expires_at?: string | null
          id?: string
          trading_account_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "broker_deposit_addresses_trading_account_id_fkey"
            columns: ["trading_account_id"]
            isOneToOne: false
            referencedRelation: "public_master_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "broker_deposit_addresses_trading_account_id_fkey"
            columns: ["trading_account_id"]
            isOneToOne: false
            referencedRelation: "trading_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_history: {
        Row: {
          content: string
          created_at: string | null
          id: string
          metadata: Json | null
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          metadata?: Json | null
          role: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          metadata?: Json | null
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      copy_execution_claims: {
        Row: {
          claim_key: string
          created_at: string
          follower_account_id: string
          signal_id: string | null
        }
        ComputedFields: never
        Insert: {
          claim_key: string
          created_at?: string
          follower_account_id: string
          signal_id?: string | null
        }
        Update: {
          claim_key?: string
          created_at?: string
          follower_account_id?: string
          signal_id?: string | null
        }
        Relationships: []
      }
      copy_trading_relationships: {
        Row: {
          copyfactory_subscriber_id: string | null
          created_at: string
          follower_account_id: string | null
          follower_user_id: string | null
          id: string
          master_account_id: string | null
          master_user_id: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          copyfactory_subscriber_id?: string | null
          created_at?: string
          follower_account_id?: string | null
          follower_user_id?: string | null
          id?: string
          master_account_id?: string | null
          master_user_id?: string | null
          status?: string | null
        }
        Update: {
          copyfactory_subscriber_id?: string | null
          created_at?: string
          follower_account_id?: string | null
          follower_user_id?: string | null
          id?: string
          master_account_id?: string | null
          master_user_id?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "copy_trading_relationships_follower_account_id_fkey"
            columns: ["follower_account_id"]
            isOneToOne: false
            referencedRelation: "public_master_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "copy_trading_relationships_follower_account_id_fkey"
            columns: ["follower_account_id"]
            isOneToOne: false
            referencedRelation: "trading_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "copy_trading_relationships_master_account_id_fkey"
            columns: ["master_account_id"]
            isOneToOne: false
            referencedRelation: "public_master_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "copy_trading_relationships_master_account_id_fkey"
            columns: ["master_account_id"]
            isOneToOne: false
            referencedRelation: "trading_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      credit_usage: {
        Row: {
          created_at: string | null
          credits_used: number
          description: string | null
          id: string
          service: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          credits_used: number
          description?: string | null
          id?: string
          service: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          credits_used?: number
          description?: string | null
          id?: string
          service?: string
          user_id?: string | null
        }
        Relationships: []
      }
      crypto_transactions: {
        Row: {
          broker_name: string | null
          created_at: string | null
          fee: number | null
          from_address: string | null
          from_amount: number | null
          from_currency: string | null
          id: string
          notes: string | null
          status: string | null
          to_address: string | null
          to_amount: number | null
          to_currency: string | null
          transaction_type: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          broker_name?: string | null
          created_at?: string | null
          fee?: number | null
          from_address?: string | null
          from_amount?: number | null
          from_currency?: string | null
          id?: string
          notes?: string | null
          status?: string | null
          to_address?: string | null
          to_amount?: number | null
          to_currency?: string | null
          transaction_type?: string | null
          user_id?: string | null
        }
        Update: {
          broker_name?: string | null
          created_at?: string | null
          fee?: number | null
          from_address?: string | null
          from_amount?: number | null
          from_currency?: string | null
          id?: string
          notes?: string | null
          status?: string | null
          to_address?: string | null
          to_amount?: number | null
          to_currency?: string | null
          transaction_type?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      crypto_wallets: {
        Row: {
          address: string | null
          balance: number | null
          created_at: string | null
          currency: string
          id: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          balance?: number | null
          created_at?: string | null
          currency: string
          id?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          address?: string | null
          balance?: number | null
          created_at?: string | null
          currency?: string
          id?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      fund_transfers: {
        Row: {
          amount: number
          completed_at: string | null
          created_at: string | null
          currency: string | null
          current_step: number | null
          deposit_address: string | null
          dest_id: string | null
          dest_name: string | null
          dest_type: string
          error_message: string | null
          estimated_completion_at: string | null
          fee: number | null
          id: string
          net_amount: number | null
          source_id: string | null
          source_name: string | null
          source_type: string
          status: string | null
          step_details: Json | null
          total_steps: number | null
          transaction_hash: string | null
          transfer_type: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          completed_at?: string | null
          created_at?: string | null
          currency?: string | null
          current_step?: number | null
          deposit_address?: string | null
          dest_id?: string | null
          dest_name?: string | null
          dest_type: string
          error_message?: string | null
          estimated_completion_at?: string | null
          fee?: number | null
          id?: string
          net_amount?: number | null
          source_id?: string | null
          source_name?: string | null
          source_type: string
          status?: string | null
          step_details?: Json | null
          total_steps?: number | null
          transaction_hash?: string | null
          transfer_type: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          completed_at?: string | null
          created_at?: string | null
          currency?: string | null
          current_step?: number | null
          deposit_address?: string | null
          dest_id?: string | null
          dest_name?: string | null
          dest_type?: string
          error_message?: string | null
          estimated_completion_at?: string | null
          fee?: number | null
          id?: string
          net_amount?: number | null
          source_id?: string | null
          source_name?: string | null
          source_type?: string
          status?: string | null
          step_details?: Json | null
          total_steps?: number | null
          transaction_hash?: string | null
          transfer_type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      khumo_knowledge_base: {
        Row: {
          content: string
          created_at: string
          difficulty: string
          id: string
          keywords: string[]
          order_index: number
          source: string | null
          topic: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          difficulty?: string
          id?: string
          keywords?: string[]
          order_index?: number
          source?: string | null
          topic: string
        }
        Update: {
          content?: string
          created_at?: string
          difficulty?: string
          id?: string
          keywords?: string[]
          order_index?: number
          source?: string | null
          topic?: string
        }
        Relationships: []
      }
      kyc_documents: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          bank_statement_url: string | null
          city: string | null
          date_of_birth: string | null
          document_type: string
          fica_compliant: boolean | null
          full_name: string | null
          id: string
          id_number: string | null
          image_url: string
          physical_address: string | null
          postal_code: string | null
          proof_of_residence_url: string | null
          province: string | null
          status: string | null
          submitted_at: string
          user_id: string
          verification_notes: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          bank_statement_url?: string | null
          city?: string | null
          date_of_birth?: string | null
          document_type: string
          fica_compliant?: boolean | null
          full_name?: string | null
          id?: string
          id_number?: string | null
          image_url: string
          physical_address?: string | null
          postal_code?: string | null
          proof_of_residence_url?: string | null
          province?: string | null
          status?: string | null
          submitted_at?: string
          user_id: string
          verification_notes?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          bank_statement_url?: string | null
          city?: string | null
          date_of_birth?: string | null
          document_type?: string
          fica_compliant?: boolean | null
          full_name?: string | null
          id?: string
          id_number?: string | null
          image_url?: string
          physical_address?: string | null
          postal_code?: string | null
          proof_of_residence_url?: string | null
          province?: string | null
          status?: string | null
          submitted_at?: string
          user_id?: string
          verification_notes?: string | null
        }
        Relationships: []
      }
      master_positions: {
        Row: {
          close_source: string | null
          closed_at: string | null
          current_profit: number | null
          direction: string
          first_seen_at: string
          followers_closed: number | null
          followers_failed: number | null
          id: string
          last_seen_at: string
          master_account_id: string
          master_user_id: string
          open_price: number | null
          opened_at: string | null
          origin: string
          signal_id: string | null
          status: string
          symbol: string
          ticket: string
          volume: number | null
        }
        ComputedFields: never
        Insert: {
          close_source?: string | null
          closed_at?: string | null
          current_profit?: number | null
          direction: string
          first_seen_at?: string
          followers_closed?: number | null
          followers_failed?: number | null
          id?: string
          last_seen_at?: string
          master_account_id: string
          master_user_id: string
          open_price?: number | null
          opened_at?: string | null
          origin?: string
          signal_id?: string | null
          status?: string
          symbol: string
          ticket: string
          volume?: number | null
        }
        Update: {
          close_source?: string | null
          closed_at?: string | null
          current_profit?: number | null
          direction?: string
          first_seen_at?: string
          followers_closed?: number | null
          followers_failed?: number | null
          id?: string
          last_seen_at?: string
          master_account_id?: string
          master_user_id?: string
          open_price?: number | null
          opened_at?: string | null
          origin?: string
          signal_id?: string | null
          status?: string
          symbol?: string
          ticket?: string
          volume?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "master_positions_master_account_id_fkey"
            columns: ["master_account_id"]
            isOneToOne: false
            referencedRelation: "public_master_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "master_positions_master_account_id_fkey"
            columns: ["master_account_id"]
            isOneToOne: false
            referencedRelation: "trading_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      master_sync_state: {
        Row: {
          baselined_at: string
          last_error: string | null
          last_sync_at: string | null
          master_account_id: string
        }
        ComputedFields: never
        Insert: {
          baselined_at?: string
          last_error?: string | null
          last_sync_at?: string | null
          master_account_id: string
        }
        Update: {
          baselined_at?: string
          last_error?: string | null
          last_sync_at?: string | null
          master_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "master_sync_state_master_account_id_fkey"
            columns: ["master_account_id"]
            isOneToOne: true
            referencedRelation: "public_master_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "master_sync_state_master_account_id_fkey"
            columns: ["master_account_id"]
            isOneToOne: true
            referencedRelation: "trading_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      mentor_clients: {
        Row: {
          client_user_id: string
          id: string
          mentor_id: string
          referral_slug_used: string | null
          registered_at: string | null
        }
        ComputedFields: never
        Insert: {
          client_user_id: string
          id?: string
          mentor_id: string
          referral_slug_used?: string | null
          registered_at?: string | null
        }
        Update: {
          client_user_id?: string
          id?: string
          mentor_id?: string
          referral_slug_used?: string | null
          registered_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mentor_clients_mentor_id_fkey"
            columns: ["mentor_id"]
            isOneToOne: false
            referencedRelation: "mentor_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      mentor_ledger_entries: {
        Row: {
          available_at: string
          collection_mode: string
          created_at: string
          follower_user_id: string
          gross_cents: number
          id: string
          mentor_net_cents: number
          mentor_user_id: string
          payout_id: string | null
          period_end: string
          period_start: string
          platform_fee_cents: number
          status: string
          subscription_id: string | null
        }
        ComputedFields: never
        Insert: {
          available_at?: string
          collection_mode: string
          created_at?: string
          follower_user_id: string
          gross_cents: number
          id?: string
          mentor_net_cents: number
          mentor_user_id: string
          payout_id?: string | null
          period_end: string
          period_start: string
          platform_fee_cents: number
          status?: string
          subscription_id?: string | null
        }
        Update: {
          available_at?: string
          collection_mode?: string
          created_at?: string
          follower_user_id?: string
          gross_cents?: number
          id?: string
          mentor_net_cents?: number
          mentor_user_id?: string
          payout_id?: string | null
          period_end?: string
          period_start?: string
          platform_fee_cents?: number
          status?: string
          subscription_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mentor_ledger_entries_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "mentor_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      mentor_payout_accounts: {
        Row: {
          account_holder: string
          account_number: string
          bank_name: string
          branch_code: string
          created_at: string
          id: string
          is_verified: boolean
          mentor_user_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_holder: string
          account_number: string
          bank_name: string
          branch_code: string
          created_at?: string
          id?: string
          is_verified?: boolean
          mentor_user_id: string
          updated_at?: string
        }
        Update: {
          account_holder?: string
          account_number?: string
          bank_name?: string
          branch_code?: string
          created_at?: string
          id?: string
          is_verified?: boolean
          mentor_user_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      mentor_payouts: {
        Row: {
          amount_cents: number
          created_at: string
          id: string
          mentor_user_id: string
          paid_at: string | null
          period_end: string
          period_start: string
          reference: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          created_at?: string
          id?: string
          mentor_user_id: string
          paid_at?: string | null
          period_end: string
          period_start: string
          reference?: string | null
          status?: string
        }
        Update: {
          amount_cents?: number
          created_at?: string
          id?: string
          mentor_user_id?: string
          paid_at?: string | null
          period_end?: string
          period_start?: string
          reference?: string | null
          status?: string
        }
        Relationships: []
      }
      mentor_plans: {
        Row: {
          billing_period: string
          collection_mode: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          mentor_user_id: string
          name: string
          platform_fee_cents: number
          price_cents: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_period?: string
          collection_mode?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          mentor_user_id: string
          name?: string
          platform_fee_cents?: number
          price_cents: number
          updated_at?: string
        }
        Update: {
          billing_period?: string
          collection_mode?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          mentor_user_id?: string
          name?: string
          platform_fee_cents?: number
          price_cents?: number
          updated_at?: string
        }
        Relationships: []
      }
      mentor_profiles: {
        Row: {
          access_unlocked_at: string | null
          admin_notes: string | null
          brand_name: string
          created_at: string | null
          feature_renames: Json | null
          id: string
          is_active: boolean | null
          landing_page_media_type: string | null
          landing_page_media_url: string | null
          landing_page_slug: string | null
          logo_url: string | null
          referral_slug: string
          ui_config: Json | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_unlocked_at?: string | null
          admin_notes?: string | null
          brand_name: string
          created_at?: string | null
          feature_renames?: Json | null
          id?: string
          is_active?: boolean | null
          landing_page_media_type?: string | null
          landing_page_media_url?: string | null
          landing_page_slug?: string | null
          logo_url?: string | null
          referral_slug: string
          ui_config?: Json | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          access_unlocked_at?: string | null
          admin_notes?: string | null
          brand_name?: string
          created_at?: string | null
          feature_renames?: Json | null
          id?: string
          is_active?: boolean | null
          landing_page_media_type?: string | null
          landing_page_media_url?: string | null
          landing_page_slug?: string | null
          logo_url?: string | null
          referral_slug?: string
          ui_config?: Json | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      mentor_subscriptions: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          collection_mode: string
          created_at: string
          current_period_end: string | null
          follower_user_id: string
          id: string
          mentor_user_id: string
          payment_method: string | null
          payment_reference: string | null
          plan_id: string | null
          platform_fee_cents_snapshot: number
          price_cents_snapshot: number
          proof_url: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          collection_mode: string
          created_at?: string
          current_period_end?: string | null
          follower_user_id: string
          id?: string
          mentor_user_id: string
          payment_method?: string | null
          payment_reference?: string | null
          plan_id?: string | null
          platform_fee_cents_snapshot: number
          price_cents_snapshot: number
          proof_url?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          collection_mode?: string
          created_at?: string
          current_period_end?: string | null
          follower_user_id?: string
          id?: string
          mentor_user_id?: string
          payment_method?: string | null
          payment_reference?: string | null
          plan_id?: string | null
          platform_fee_cents_snapshot?: number
          price_cents_snapshot?: number
          proof_url?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "mentor_subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "mentor_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string | null
          data: Json | null
          id: string
          message: string
          read: boolean | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          data?: Json | null
          id?: string
          message: string
          read?: boolean | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          data?: Json | null
          id?: string
          message?: string
          read?: boolean | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      octafx_promo_claims: {
        Row: {
          account_login: string | null
          admin_notes: string | null
          basic_plan_granted_at: string | null
          created_at: string
          deposit_amount_usd: number | null
          id: string
          link_variant: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_login?: string | null
          admin_notes?: string | null
          basic_plan_granted_at?: string | null
          created_at?: string
          deposit_amount_usd?: number | null
          id?: string
          link_variant: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          account_login?: string | null
          admin_notes?: string | null
          basic_plan_granted_at?: string | null
          created_at?: string
          deposit_amount_usd?: number | null
          id?: string
          link_variant?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      payment_proofs: {
        Row: {
          amount: number
          approved_at: string | null
          approved_by: string | null
          email: string
          id: string
          image_url: string
          payment_method: string
          plan: string
          reference: string | null
          status: string | null
          submitted_at: string
          telegram_forwarded_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          approved_at?: string | null
          approved_by?: string | null
          email: string
          id?: string
          image_url: string
          payment_method?: string
          plan: string
          reference?: string | null
          status?: string | null
          submitted_at?: string
          telegram_forwarded_at?: string | null
          user_id?: string | null
        }
        Update: {
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          email?: string
          id?: string
          image_url?: string
          payment_method?: string
          plan?: string
          reference?: string | null
          status?: string | null
          submitted_at?: string
          telegram_forwarded_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      pending_subscriptions: {
        Row: {
          activated_at: string | null
          activated_user_id: string | null
          amount_cents: number
          created_at: string | null
          email: string
          id: string
          paid_at: string | null
          payment_id: string | null
          plan_name: string
          status: string | null
          yoco_checkout_id: string | null
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          activated_user_id?: string | null
          amount_cents: number
          created_at?: string | null
          email: string
          id?: string
          paid_at?: string | null
          payment_id?: string | null
          plan_name: string
          status?: string | null
          yoco_checkout_id?: string | null
        }
        Update: {
          activated_at?: string | null
          activated_user_id?: string | null
          amount_cents?: number
          created_at?: string | null
          email?: string
          id?: string
          paid_at?: string | null
          payment_id?: string | null
          plan_name?: string
          status?: string | null
          yoco_checkout_id?: string | null
        }
        Relationships: []
      }
      pending_trades: {
        Row: {
          awaiting_confirmation: boolean | null
          created_at: string | null
          direction: string
          expires_at: string | null
          id: string
          lot_size: number | null
          risk_percent: number | null
          stop_loss: number | null
          symbol: string
          take_profit: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          awaiting_confirmation?: boolean | null
          created_at?: string | null
          direction: string
          expires_at?: string | null
          id?: string
          lot_size?: number | null
          risk_percent?: number | null
          stop_loss?: number | null
          symbol: string
          take_profit?: number | null
          user_id: string
        }
        Update: {
          awaiting_confirmation?: boolean | null
          created_at?: string | null
          direction?: string
          expires_at?: string | null
          id?: string
          lot_size?: number | null
          risk_percent?: number | null
          stop_loss?: number | null
          symbol?: string
          take_profit?: number | null
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          khumo_queries_reset_at: string
          khumo_queries_used: number
          phone: string | null
          referred_by: string | null
          subscription_plan: string | null
          subscription_status: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          id?: string
          khumo_queries_reset_at?: string
          khumo_queries_used?: number
          phone?: string | null
          referred_by?: string | null
          subscription_plan?: string | null
          subscription_status?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          khumo_queries_reset_at?: string
          khumo_queries_used?: number
          phone?: string | null
          referred_by?: string | null
          subscription_plan?: string | null
          subscription_status?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          categories: NonNullable<Json>
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          updated_at: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          categories?: NonNullable<Json>
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          updated_at?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          auth?: string
          categories?: NonNullable<Json>
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          updated_at?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      referral_signups: {
        Row: {
          created_at: string
          id: string
          idea_id: string | null
          ref_code: string
          ref_type: string
          referred_user_id: string
          referrer_user_id: string | null
          source: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          idea_id?: string | null
          ref_code: string
          ref_type: string
          referred_user_id: string
          referrer_user_id?: string | null
          source?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          idea_id?: string | null
          ref_code?: string
          ref_type?: string
          referred_user_id?: string
          referrer_user_id?: string | null
          source?: string | null
        }
        Relationships: []
      }
      subscription_plans: {
        Row: {
          ai_bots_enabled: boolean | null
          auto_trades_limit: number | null
          copy_accounts_limit: number | null
          created_at: string | null
          custom_risk_enabled: boolean | null
          features: Json | null
          id: string
          name: string
          price_usd: number
          price_zar: number
          priority_support: boolean | null
          trading_accounts_limit: number | null
        }
        ComputedFields: never
        Insert: {
          ai_bots_enabled?: boolean | null
          auto_trades_limit?: number | null
          copy_accounts_limit?: number | null
          created_at?: string | null
          custom_risk_enabled?: boolean | null
          features?: Json | null
          id?: string
          name: string
          price_usd: number
          price_zar: number
          priority_support?: boolean | null
          trading_accounts_limit?: number | null
        }
        Update: {
          ai_bots_enabled?: boolean | null
          auto_trades_limit?: number | null
          copy_accounts_limit?: number | null
          created_at?: string | null
          custom_risk_enabled?: boolean | null
          features?: Json | null
          id?: string
          name?: string
          price_usd?: number
          price_zar?: number
          priority_support?: boolean | null
          trading_accounts_limit?: number | null
        }
        Relationships: []
      }
      subscription_usage_events: {
        Row: {
          created_at: string | null
          cycle_end: string
          cycle_start: string
          feature_key: string
          id: string
          quantity: number
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          cycle_end: string
          cycle_start: string
          feature_key: string
          id?: string
          quantity?: number
          source?: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          cycle_end?: string
          cycle_start?: string
          feature_key?: string
          id?: string
          quantity?: number
          source?: string
          user_id?: string
        }
        Relationships: []
      }
      telegram_leads: {
        Row: {
          conversation_state: string
          created_at: string
          id: string
          last_interaction_at: string
          notes: string | null
          octafx_account_id: string | null
          plan_choice: string | null
          telegram_chat_id: number
          telegram_first_name: string | null
          telegram_username: string | null
          updated_at: string
          user_id: string | null
          verified: boolean
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          conversation_state?: string
          created_at?: string
          id?: string
          last_interaction_at?: string
          notes?: string | null
          octafx_account_id?: string | null
          plan_choice?: string | null
          telegram_chat_id: number
          telegram_first_name?: string | null
          telegram_username?: string | null
          updated_at?: string
          user_id?: string | null
          verified?: boolean
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          conversation_state?: string
          created_at?: string
          id?: string
          last_interaction_at?: string
          notes?: string | null
          octafx_account_id?: string | null
          plan_choice?: string | null
          telegram_chat_id?: number
          telegram_first_name?: string | null
          telegram_username?: string | null
          updated_at?: string
          user_id?: string | null
          verified?: boolean
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: []
      }
      trade_analysis: {
        Row: {
          ai_analysis: string | null
          created_at: string | null
          id: string
          strategy_detected: string | null
          trade_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_analysis?: string | null
          created_at?: string | null
          id?: string
          strategy_detected?: string | null
          trade_id?: string | null
          user_id: string
        }
        Update: {
          ai_analysis?: string | null
          created_at?: string | null
          id?: string
          strategy_detected?: string | null
          trade_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trade_analysis_trade_id_fkey"
            columns: ["trade_id"]
            isOneToOne: false
            referencedRelation: "trade_history"
            referencedColumns: ["id"]
          },
        ]
      }
      trade_history: {
        Row: {
          broker_symbol: string | null
          broker_ticket: string | null
          close_reason: string | null
          closed_at: string | null
          comment: string | null
          created_at: string
          direction: string
          entry_price: number | null
          executed_at: string
          execution_via: string | null
          exit_price: number | null
          id: string
          master_account_id: string | null
          master_ticket: string | null
          profit_loss: number | null
          signal_id: string | null
          status: string
          stop_loss: number | null
          symbol: string
          take_profit: number | null
          trading_account_id: string
          updated_at: string
          user_id: string
          volume: number
        }
        ComputedFields: never
        Insert: {
          broker_symbol?: string | null
          broker_ticket?: string | null
          close_reason?: string | null
          closed_at?: string | null
          comment?: string | null
          created_at?: string
          direction: string
          entry_price?: number | null
          executed_at?: string
          execution_via?: string | null
          exit_price?: number | null
          id?: string
          master_account_id?: string | null
          master_ticket?: string | null
          profit_loss?: number | null
          signal_id?: string | null
          status?: string
          stop_loss?: number | null
          symbol: string
          take_profit?: number | null
          trading_account_id: string
          updated_at?: string
          user_id: string
          volume: number
        }
        Update: {
          broker_symbol?: string | null
          broker_ticket?: string | null
          close_reason?: string | null
          closed_at?: string | null
          comment?: string | null
          created_at?: string
          direction?: string
          entry_price?: number | null
          executed_at?: string
          execution_via?: string | null
          exit_price?: number | null
          id?: string
          master_account_id?: string | null
          master_ticket?: string | null
          profit_loss?: number | null
          signal_id?: string | null
          status?: string
          stop_loss?: number | null
          symbol?: string
          take_profit?: number | null
          trading_account_id?: string
          updated_at?: string
          user_id?: string
          volume?: number
        }
        Relationships: [
          {
            foreignKeyName: "trade_history_signal_id_fkey"
            columns: ["signal_id"]
            isOneToOne: false
            referencedRelation: "trading_signals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trade_history_trading_account_id_fkey"
            columns: ["trading_account_id"]
            isOneToOne: false
            referencedRelation: "public_master_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trade_history_trading_account_id_fkey"
            columns: ["trading_account_id"]
            isOneToOne: false
            referencedRelation: "trading_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      trading_accounts: {
        Row: {
          balance: number | null
          broker_name: string | null
          connection_status: string | null
          connection_type: string
          copyfactory_strategy_id: string | null
          created_at: string
          deriv_currency: string | null
          deriv_token: string | null
          equity: number | null
          id: string
          is_master: boolean | null
          is_virtual: boolean | null
          login: string
          metaapi_account_id: string | null
          metaapi_fallback_approved: boolean
          metaapi_health_checked_at: string | null
          metaapi_health_status: string | null
          metaapi_last_error: string | null
          mt5_password: string | null
          name: string
          platform: string
          provider: string
          provider_account_id: string | null
          risk_percent: number
          server: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance?: number | null
          broker_name?: string | null
          connection_status?: string | null
          connection_type?: string
          copyfactory_strategy_id?: string | null
          created_at?: string
          deriv_currency?: string | null
          deriv_token?: string | null
          equity?: number | null
          id?: string
          is_master?: boolean | null
          is_virtual?: boolean | null
          login: string
          metaapi_account_id?: string | null
          metaapi_fallback_approved?: boolean
          metaapi_health_checked_at?: string | null
          metaapi_health_status?: string | null
          metaapi_last_error?: string | null
          mt5_password?: string | null
          name: string
          platform: string
          provider?: string
          provider_account_id?: string | null
          risk_percent?: number
          server: string
          updated_at?: string
          user_id: string
        }
        Update: {
          balance?: number | null
          broker_name?: string | null
          connection_status?: string | null
          connection_type?: string
          copyfactory_strategy_id?: string | null
          created_at?: string
          deriv_currency?: string | null
          deriv_token?: string | null
          equity?: number | null
          id?: string
          is_master?: boolean | null
          is_virtual?: boolean | null
          login?: string
          metaapi_account_id?: string | null
          metaapi_fallback_approved?: boolean
          metaapi_health_checked_at?: string | null
          metaapi_health_status?: string | null
          metaapi_last_error?: string | null
          mt5_password?: string | null
          name?: string
          platform?: string
          provider?: string
          provider_account_id?: string | null
          risk_percent?: number
          server?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      trading_signals: {
        Row: {
          auto_to_ai_bot: boolean
          auto_to_copyfactory: boolean
          comment: string | null
          created_at: string
          direction: string
          expires_at: string | null
          id: string
          lot_size: number
          mentor_id: string | null
          open_price: number | null
          order_type: string | null
          scheduled_at: string | null
          status: string | null
          stop_loss: number | null
          symbol: string
          take_profit: number | null
        }
        ComputedFields: never
        Insert: {
          auto_to_ai_bot?: boolean
          auto_to_copyfactory?: boolean
          comment?: string | null
          created_at?: string
          direction: string
          expires_at?: string | null
          id?: string
          lot_size: number
          mentor_id?: string | null
          open_price?: number | null
          order_type?: string | null
          scheduled_at?: string | null
          status?: string | null
          stop_loss?: number | null
          symbol: string
          take_profit?: number | null
        }
        Update: {
          auto_to_ai_bot?: boolean
          auto_to_copyfactory?: boolean
          comment?: string | null
          created_at?: string
          direction?: string
          expires_at?: string | null
          id?: string
          lot_size?: number
          mentor_id?: string | null
          open_price?: number | null
          order_type?: string | null
          scheduled_at?: string | null
          status?: string | null
          stop_loss?: number | null
          symbol?: string
          take_profit?: number | null
        }
        Relationships: []
      }
      training_content: {
        Row: {
          category: string | null
          content_text: string | null
          created_at: string | null
          description: string | null
          difficulty: string
          id: string
          order_index: number | null
          tags: string[] | null
          title: string
          type: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content_text?: string | null
          created_at?: string | null
          description?: string | null
          difficulty?: string
          id?: string
          order_index?: number | null
          tags?: string[] | null
          title: string
          type?: string
          url?: string | null
        }
        Update: {
          category?: string | null
          content_text?: string | null
          created_at?: string | null
          description?: string | null
          difficulty?: string
          id?: string
          order_index?: number | null
          tags?: string[] | null
          title?: string
          type?: string
          url?: string | null
        }
        Relationships: []
      }
      user_consents: {
        Row: {
          accepted_at: string
          consent_type: string
          document_version: string
          id: string
          ip_address: string | null
          metadata: Json | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          consent_type: string
          document_version?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          accepted_at?: string
          consent_type?: string
          document_version?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          email: string
          id: string
          role: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          role?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          role?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      user_settings: {
        Row: {
          appearance_theme: string | null
          created_at: string
          email_notifications: Json | null
          id: string
          language: string | null
          push_notifications: Json | null
          timezone: string | null
          updated_at: string
          user_id: string | null
          voice_preference: Json | null
        }
        ComputedFields: never
        Insert: {
          appearance_theme?: string | null
          created_at?: string
          email_notifications?: Json | null
          id?: string
          language?: string | null
          push_notifications?: Json | null
          timezone?: string | null
          updated_at?: string
          user_id?: string | null
          voice_preference?: Json | null
        }
        Update: {
          appearance_theme?: string | null
          created_at?: string
          email_notifications?: Json | null
          id?: string
          language?: string | null
          push_notifications?: Json | null
          timezone?: string | null
          updated_at?: string
          user_id?: string | null
          voice_preference?: Json | null
        }
        Relationships: []
      }
      user_subscriptions: {
        Row: {
          auto_trades_used: number | null
          created_at: string | null
          expires_at: string | null
          id: string
          last_reset_at: string | null
          plan_name: string | null
          started_at: string | null
          status: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          auto_trades_used?: number | null
          created_at?: string | null
          expires_at?: string | null
          id?: string
          last_reset_at?: string | null
          plan_name?: string | null
          started_at?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          auto_trades_used?: number | null
          created_at?: string | null
          expires_at?: string | null
          id?: string
          last_reset_at?: string | null
          plan_name?: string | null
          started_at?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_subscriptions_plan_name_fkey"
            columns: ["plan_name"]
            isOneToOne: false
            referencedRelation: "subscription_plans"
            referencedColumns: ["name"]
          },
        ]
      }
      user_training_progress: {
        Row: {
          completed: boolean | null
          completed_at: string | null
          content_id: string | null
          created_at: string | null
          id: string
          notes: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean | null
          completed_at?: string | null
          content_id?: string | null
          created_at?: string | null
          id?: string
          notes?: string | null
          user_id: string
        }
        Update: {
          completed?: boolean | null
          completed_at?: string | null
          content_id?: string | null
          created_at?: string | null
          id?: string
          notes?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_training_progress_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "training_content"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      public_master_accounts: {
        Row: {
          balance: number | null
          created_at: string | null
          display_id: string | null
          id: string | null
          is_master: boolean | null
          is_virtual: boolean | null
          name: string | null
          platform: string | null
          provider: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          balance?: number | null
          created_at?: string | null
          display_id?: string | null
          id?: string | null
          is_master?: boolean | null
          is_virtual?: boolean | null
          name?: string | null
          platform?: string | null
          provider?: string | null
          user_id?: string | null
        }
        Update: {
          balance?: number | null
          created_at?: string | null
          display_id?: string | null
          id?: string | null
          is_master?: boolean | null
          is_virtual?: boolean | null
          name?: string | null
          platform?: string | null
          provider?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      approve_mentor_subscription: {
        Args: { _subscription_id: string }
        Returns: undefined
      }
      consume_subscription_quota: {
        Args: { p_feature_key: string; p_quantity?: number; p_user_id: string }
        Returns: undefined
      }
      delete_expired_pending_trades: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      expire_mentor_subscriptions: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      expire_stale_subscriptions: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      has_role: { Args: { _role: string; _user_id: string }; Returns: boolean }
      has_subscription_access: {
        Args: { _feature: string; _user_id: string }
        Returns: boolean
      }
      mentor_access_unlocked: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      reset_monthly_limits: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      announcement_audience: "all" | "mentor_hub" | "mentor_center" | "admins"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      announcement_audience: ["all", "mentor_hub", "mentor_center", "admins"],
    },
  },
} as const
