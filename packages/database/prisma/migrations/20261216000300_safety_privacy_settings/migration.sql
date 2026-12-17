CREATE TABLE "SafetyPrivacySettings" (
    "subjectRef" TEXT NOT NULL,
    "profileVisibility" TEXT NOT NULL DEFAULT 'private',
    "locationSharing" TEXT NOT NULL DEFAULT 'off',
    "sensitiveContent" TEXT NOT NULL DEFAULT 'hide',
    "serviceNotifications" BOOLEAN NOT NULL DEFAULT true,
    "marketingPromotions" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SafetyPrivacySettings_pkey" PRIMARY KEY ("subjectRef"),
    CONSTRAINT "SafetyPrivacySettings_profileVisibility_check" CHECK ("profileVisibility" IN ('private', 'connections', 'public')),
    CONSTRAINT "SafetyPrivacySettings_locationSharing_check" CHECK ("locationSharing" IN ('off', 'approximate', 'precise')),
    CONSTRAINT "SafetyPrivacySettings_sensitiveContent_check" CHECK ("sensitiveContent" IN ('hide', 'warn', 'show'))
);
