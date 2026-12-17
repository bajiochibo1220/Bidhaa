ALTER TABLE "RoleType" ADD COLUMN "subTypeId" TEXT;
DROP INDEX "RoleType_categoryId_slug_key";
ALTER TABLE "RoleType"
    ADD CONSTRAINT "RoleType_subTypeId_fkey"
    FOREIGN KEY ("subTypeId") REFERENCES "SubType"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;
CREATE UNIQUE INDEX "RoleType_categoryId_subTypeId_slug_key"
    ON "RoleType"("categoryId", "subTypeId", "slug");
CREATE INDEX "RoleType_categoryId_subTypeId_status_idx"
    ON "RoleType"("categoryId", "subTypeId", "status");

INSERT INTO "SubType" ("id", "categoryId", "name", "slug") VALUES
    ('education-training:primary', 'education-training', 'Primary', 'primary'),
    ('education-training:junior-secondary', 'education-training', 'Junior Secondary', 'junior-secondary'),
    ('education-training:senior-secondary', 'education-training', 'Senior Secondary', 'senior-secondary'),
    ('education-training:tvet', 'education-training', 'TVET', 'tvet'),
    ('education-training:polytechnic', 'education-training', 'Polytechnic', 'polytechnic'),
    ('education-training:vocational', 'education-training', 'Vocational', 'vocational'),
    ('education-training:college', 'education-training', 'College', 'college'),
    ('education-training:university', 'education-training', 'University', 'university'),
    ('education-training:postgraduate', 'education-training', 'Postgraduate', 'postgraduate'),
    ('education-training:online-bootcamp', 'education-training', 'Online/Bootcamp', 'online-bootcamp'),
    ('education-training:lifelong-learning', 'education-training', 'Lifelong Learning', 'lifelong-learning'),
    ('education-training:special-needs', 'education-training', 'Special Needs', 'special-needs'),
    ('education-training:international', 'education-training', 'International', 'international'),
    ('fintech-financial-services:bank', 'fintech-financial-services', 'Bank', 'bank'),
    ('fintech-financial-services:microfinance', 'fintech-financial-services', 'Microfinance', 'microfinance'),
    ('fintech-financial-services:sacco', 'fintech-financial-services', 'SACCO', 'sacco'),
    ('fintech-financial-services:insurance', 'fintech-financial-services', 'Insurance', 'insurance'),
    ('fintech-financial-services:investment', 'fintech-financial-services', 'Investment', 'investment'),
    ('fintech-financial-services:money-transfer', 'fintech-financial-services', 'Money Transfer', 'money-transfer'),
    ('fintech-financial-services:payment-gateway', 'fintech-financial-services', 'Payment Gateway', 'payment-gateway'),
    ('fintech-financial-services:digital-wallet', 'fintech-financial-services', 'Digital Wallet', 'digital-wallet'),
    ('fintech-financial-services:lending', 'fintech-financial-services', 'Lending', 'lending'),
    ('fintech-financial-services:forex', 'fintech-financial-services', 'Forex', 'forex'),
    ('fintech-financial-services:stock-broker', 'fintech-financial-services', 'Stock Broker', 'stock-broker'),
    ('fintech-financial-services:pension-fund', 'fintech-financial-services', 'Pension Fund', 'pension-fund');

INSERT INTO "RoleType" (
    "id", "categoryId", "subTypeId", "name", "slug", "dashboardLayoutId",
    "permissions", "defaultForms", "defaultTemplates", "defaultKpis", "isProtected"
)
SELECT
    'role:' || c."slug" || '-' || regexp_replace(lower(role_name), '[^a-z0-9]+', '-', 'g'),
    c."id",
    NULL,
    role_name,
    c."slug" || '-' || regexp_replace(lower(role_name), '[^a-z0-9]+', '-', 'g'),
    'dashboard:' || c."slug" || '-' || regexp_replace(lower(role_name), '[^a-z0-9]+', '-', 'g'),
    jsonb_build_object('read', true, 'manage', role_name = 'Super Admin'),
    ARRAY['profile']::TEXT[],
    ARRAY['welcome']::TEXT[],
    ARRAY['activity']::TEXT[],
    role_name = 'Super Admin'
FROM "Category" c
CROSS JOIN unnest(ARRAY['Super Admin', 'Category Admin', 'Staff']::TEXT[]) AS roles(role_name)
WHERE c."slug" NOT IN ('health', 'education-training', 'fintech-financial-services');

INSERT INTO "RoleType" (
    "id", "categoryId", "subTypeId", "name", "slug", "dashboardLayoutId",
    "permissions", "defaultForms", "defaultTemplates", "defaultKpis", "isProtected"
)
SELECT
    'role:health-' || regexp_replace(lower(role_name), '[^a-z0-9]+', '-', 'g'),
    'health',
    NULL,
    role_name,
    'health-' || regexp_replace(lower(role_name), '[^a-z0-9]+', '-', 'g'),
    'dashboard:health-' || regexp_replace(lower(role_name), '[^a-z0-9]+', '-', 'g'),
    jsonb_build_object('read', true, 'manage', role_name = 'Super Admin'),
    ARRAY['profile']::TEXT[],
    ARRAY['welcome']::TEXT[],
    ARRAY['activity']::TEXT[],
    role_name = 'Super Admin'
FROM unnest(ARRAY[
    'Super Admin', 'Department Admin', 'Provider', 'Nurse', 'Staff', 'Receptionist',
    'Lab Technician', 'Pharmacist', 'Security'
]::TEXT[]) AS roles(role_name);

INSERT INTO "RoleType" (
    "id", "categoryId", "subTypeId", "name", "slug", "dashboardLayoutId",
    "permissions", "defaultForms", "defaultTemplates", "defaultKpis", "isProtected"
)
SELECT
    'role:education-training-' || subtype."slug" || '-' || regexp_replace(lower(role_name), '[^a-z0-9]+', '-', 'g'),
    'education-training',
    subtype."id",
    role_name,
    'education-training-' || subtype."slug" || '-' || regexp_replace(lower(role_name), '[^a-z0-9]+', '-', 'g'),
    'dashboard:education-training-' || subtype."slug" || '-' || regexp_replace(lower(role_name), '[^a-z0-9]+', '-', 'g'),
    jsonb_build_object('read', true, 'manage', role_name = 'Super Admin'),
    ARRAY['profile']::TEXT[],
    ARRAY['welcome']::TEXT[],
    ARRAY['activity']::TEXT[],
    role_name = 'Super Admin'
FROM "SubType" subtype
CROSS JOIN unnest(ARRAY[
    'Super Admin', 'DVC', 'Dean', 'Chair', 'Programme Admin', 'Course Admin', 'Unit Admin',
    'HOD', 'Class Teacher', 'Form President', 'Sports Master', 'Club Patron', 'Religious Patron'
]::TEXT[]) AS roles(role_name)
WHERE subtype."categoryId" = 'education-training'
UNION ALL
SELECT
    'role:education-training-university-student-leader',
    'education-training',
    'education-training:university',
    'Student Leader',
    'education-training-university-student-leader',
    'dashboard:education-training-university-student-leader',
    jsonb_build_object('read', true, 'manage', false),
    ARRAY['profile']::TEXT[],
    ARRAY['welcome']::TEXT[],
    ARRAY['activity']::TEXT[],
    false;

INSERT INTO "RoleType" (
    "id", "categoryId", "subTypeId", "name", "slug", "dashboardLayoutId",
    "permissions", "defaultForms", "defaultTemplates", "defaultKpis", "isProtected"
) VALUES (
    'role:education-training-university-student-admin',
    'education-training',
    'education-training:university',
    'Student Admin',
    'education-training-university-student-admin',
    'dashboard:education-training-university-student-admin',
    jsonb_build_object('read', true, 'manage', false),
    ARRAY['profile']::TEXT[],
    ARRAY['welcome']::TEXT[],
    ARRAY['activity']::TEXT[],
    false
);

INSERT INTO "RoleType" (
    "id", "categoryId", "subTypeId", "name", "slug", "dashboardLayoutId",
    "permissions", "defaultForms", "defaultTemplates", "defaultKpis", "isProtected"
)
SELECT
    'role:fintech-financial-services-' || subtype."slug" || '-' || regexp_replace(lower(role_name), '[^a-z0-9]+', '-', 'g'),
    'fintech-financial-services',
    subtype."id",
    role_name,
    'fintech-financial-services-' || subtype."slug" || '-' || regexp_replace(lower(role_name), '[^a-z0-9]+', '-', 'g'),
    'dashboard:fintech-financial-services-' || subtype."slug" || '-' || regexp_replace(lower(role_name), '[^a-z0-9]+', '-', 'g'),
    jsonb_build_object('read', true, 'manage', role_name = 'Super Admin'),
    ARRAY['profile']::TEXT[],
    ARRAY['welcome']::TEXT[],
    ARRAY['activity']::TEXT[],
    role_name = 'Super Admin'
FROM "SubType" subtype
CROSS JOIN unnest(ARRAY['Super Admin', 'Category Admin', 'Provider Staff']::TEXT[]) AS roles(role_name)
WHERE subtype."categoryId" = 'fintech-financial-services';

INSERT INTO "ProvisioningConfig" (
    "id", "categoryId", "subTypeId", "adminComponents", "defaultAdminHierarchy",
    "cascadeEnabled", "studentAdminAllowed", "financePrivate"
)
SELECT
    'provisioning:' || c."slug",
    c."id",
    NULL,
    ARRAY['overview', 'profile', 'offerings', 'staff']::TEXT[],
    '{"levels":["super-admin","category-admin","staff"]}'::JSONB,
    true,
    false,
    true
FROM "Category" c;

INSERT INTO "ProvisioningConfig" (
    "id", "categoryId", "subTypeId", "adminComponents", "defaultAdminHierarchy",
    "cascadeEnabled", "studentAdminAllowed", "financePrivate"
)
SELECT
    'provisioning:' || subtype."id",
    subtype."categoryId",
    subtype."id",
    ARRAY['overview', 'profile', 'offerings', 'staff']::TEXT[],
    '{"levels":["super-admin","category-admin","staff"]}'::JSONB,
    true,
    subtype."slug" = 'university',
    true
FROM "SubType" subtype;

INSERT INTO "ProtectedArea" ("id", "name", "categoryId") VALUES
    ('protected:finance', 'Finance', NULL),
    ('protected:payroll', 'Payroll', NULL),
    ('protected:legal', 'Legal', NULL),
    ('protected:cyber-security', 'Cyber Security', NULL),
    ('protected:hr-disciplinaries', 'HR Disciplinaries', NULL),
    ('protected:salary-reviews', 'Salary Reviews', NULL),
    ('protected:strategic-plans', 'Strategic Plans', NULL),
    ('protected:board-confidential', 'Board Confidential', NULL);
