-- Prompt 042 emergency activation evidence and consent boundary.
ALTER TABLE "EmergencyEvent"
  ADD COLUMN "sosConsentGranted" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN "deliveryEvidence" JSONB NOT NULL DEFAULT '[]'::jsonb;
