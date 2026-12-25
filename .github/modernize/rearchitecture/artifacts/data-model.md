# BidhaaLink Data Model

- **Primary schema:** `packages/database/prisma/schema.prisma`
- **Identity:** `PlatformAccount` owns profile and consent fields, with `PlatformPassword`, `AuthSession`, and `AccountVerificationChallenge` as authentication records.
- **Organizations and applications:** `BusinessApplication`, `BusinessVerificationDocument`, `ProvisionedBusinessRecord`, and staff membership records separate organization ownership from personal identity.
- **Category registry:** `Category`, `SubType`, `RoleType`, `ProvisioningConfig`, `ProtectedArea`, `BusinessCategoryConfigRecord`, and `CategoryRegistration` implement the ordered 20-category configuration and provisioning model.
- **Social:** `SocialFeedPost`, `SocialFeedEngagement`, `SocialComment`, `SocialFollow`, `SocialFeedSave`, `SocialReaction`, and related moderation/filter models provide feed, engagement, and social preferences.
- **Directory:** `DirectoryEntityRecord`, `DirectoryBestOfList`, `DirectoryBestOfEntry`, `EntityLocation`, `EntityLandmark`, and `DirectoryAnalyticsEvent` support public discovery and location-aware records.
- **Health:** `HealthFacility`, `HealthDepartment`, `HealthProvider`, `HealthService`, `HealthAppointmentRequest`, `HealthReferralRequest`, `HealthStaffMembership`, and facility asset/operations models preserve verified Health workflows with minimum personal fields and encryption boundaries.
- **Governance:** `AuditLog`, safety/moderation models, `DataRetentionPolicyRecord`, `DataRightsRequestRecord`, consent and break-glass records, and privacy settings implement trust, audit, and data-governance controls.
- **Commercial:** wallet, payment, subscription, quote, cart, and time-bank models support provider-gated or partially implemented commerce workflows.
- **Key relationships:** Platform accounts own passwords/sessions, business applications, and staff memberships; categories own sub-types and provisioning records; health facilities own departments/providers/services/operations and scope staff and appointments; directory entities can own best-of entries and location records.
- **Schema inventory:** the Prisma schema contains 118 model declarations.

