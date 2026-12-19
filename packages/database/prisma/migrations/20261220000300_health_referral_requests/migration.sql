ALTER TABLE "HealthAppointmentRequest"
  ADD COLUMN "requestType" TEXT NOT NULL DEFAULT 'appointment',
  ADD COLUMN "referralSource" TEXT;

CREATE INDEX "HealthAppointmentRequest_facilityId_requestType_status_idx"
  ON "HealthAppointmentRequest"("facilityId", "requestType", "status");
