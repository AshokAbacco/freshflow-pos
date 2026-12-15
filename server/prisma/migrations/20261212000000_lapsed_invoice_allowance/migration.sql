-- The last allowance of bills after a grace period runs out.
--
-- `lapsed_invoice_count` counts bills taken across the whole store once grace has ended.
-- `lapsed_invoice_anchor` records which lapse that count belongs to: the current_period_end
-- (or trial_ends_at) that ran out. A count whose anchor no longer matches the current lapse
-- is treated as zero, so renewing a subscription needs no reset and a store that lapses a
-- second time starts its allowance again on its own.
--
-- Both columns are additive with defaults, so existing rows need no backfill: every store
-- already trading reads as nought bills used, which is the correct starting point.

ALTER TABLE "subscriptions"
  ADD COLUMN IF NOT EXISTS "lapsed_invoice_count" INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS "lapsed_invoice_anchor" TIMESTAMP(3);