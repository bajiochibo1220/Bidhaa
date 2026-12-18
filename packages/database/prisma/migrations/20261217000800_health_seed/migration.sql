INSERT INTO "HealthFacility" (
  "id", "name", "type", "publicPrivate", "verified", "vision", "mission", "about",
  "locationId", "languages", "insuranceAccepted", "priceVisibility", "status", "updatedAt"
) VALUES
  ('demo-health-clinic-1', 'Demo Community Clinic', 'clinic', 'public', false, 'Accessible local care', 'Public health visibility demo', 'Source-bounded demonstration facility.', 'kenya-nairobi', ARRAY['English','Swahili'], ARRAY['demo-insurance'], 'public', 'active', CURRENT_TIMESTAMP),
  ('demo-health-clinic-2', 'Demo Dental Clinic', 'dental', 'private', false, 'Clear dental care', 'Demonstration dental profile', 'Source-bounded demonstration facility.', 'kenya-mombasa', ARRAY['English','Swahili'], ARRAY[]::TEXT[], 'public', 'active', CURRENT_TIMESTAMP),
  ('demo-health-hospital-1', 'Demo General Hospital', 'hospital', 'public', false, 'Institutional care handoff', 'Large-facility public visibility demo', 'Source-bounded demonstration hospital.', 'nigeria-lagos', ARRAY['English'], ARRAY['demo-insurer-a'], 'partial', 'active', CURRENT_TIMESTAMP),
  ('demo-health-lab-1', 'Demo Diagnostic Laboratory', 'labs', 'private', false, 'Clear diagnostic information', 'Demonstration laboratory profile', 'Source-bounded demonstration laboratory.', 'tanzania-dar-es-salaam', ARRAY['English','Swahili'], ARRAY[]::TEXT[], 'public', 'active', CURRENT_TIMESTAMP),
  ('demo-health-pharmacy-1', 'Demo Community Pharmacy', 'pharmacy', 'public', false, 'Accessible pharmacy information', 'Demonstration pharmacy profile', 'Source-bounded demonstration pharmacy.', 'kenya-kisumu', ARRAY['English','Swahili'], ARRAY['demo-insurer-b'], 'public', 'active', CURRENT_TIMESTAMP);

INSERT INTO "HealthDepartment" ("id","facilityId","name","type","description","status","createdAt")
SELECT
  'demo-health-department-' || n::TEXT,
  'demo-health-clinic-' || CASE WHEN n <= 4 THEN '1' ELSE CASE WHEN n <= 8 THEN '2' ELSE '1' END END,
  CASE WHEN n % 10 = 1 THEN 'Cardiology'
       WHEN n % 10 = 2 THEN 'Oncology'
       WHEN n % 10 = 3 THEN 'Dental'
       WHEN n % 10 = 4 THEN 'Emergency'
       WHEN n % 10 = 5 THEN 'Laboratory'
       WHEN n % 10 = 6 THEN 'Maternity'
       WHEN n % 10 = 7 THEN 'Mental Health'
       WHEN n % 10 = 8 THEN 'Rehabilitation'
       WHEN n % 10 = 9 THEN 'Radiology'
       ELSE 'General Services' END,
  'standard',
  'Source-bounded demonstration department.',
  'active',
  CURRENT_TIMESTAMP
FROM generate_series(1,20) AS n;

INSERT INTO "HealthService" (
  "id","facilityId","name","description","duration","price","currency","priceVisibility",
  "preparation","whatToExpect","requirements","status","createdAt"
)
SELECT
  'demo-health-service-' || n::TEXT,
  'demo-health-clinic-' || CASE WHEN n % 5 = 1 THEN '1' WHEN n % 5 = 2 THEN '2' ELSE '1' END,
  'Demonstration Health Service ' || n::TEXT,
  'Source-bounded service record; not a real clinical offer.',
  30 + (n % 60),
  CASE WHEN n % 4 = 0 THEN NULL ELSE 1000 + (n * 100) END,
  'KES',
  CASE WHEN n % 4 = 0 THEN 'private' ELSE 'public' END,
  'Follow the provider instructions for preparation.',
  'The provider will explain the process and answer questions.',
  ARRAY[]::TEXT[],
  'active',
  CURRENT_TIMESTAMP
FROM generate_series(1,50) AS n;

INSERT INTO "HealthProvider" (
  "id","facilityId","name","title","credentials","specialty","languages","bio","status","createdAt"
)
SELECT
  'demo-health-provider-' || n::TEXT,
  'demo-health-clinic-1',
  'Demo Provider ' || n::TEXT,
  'Dr.',
  ARRAY['demo-credential'],
  CASE WHEN n % 5 = 0 THEN 'Cardiology'
       WHEN n % 5 = 1 THEN 'General Practice'
       WHEN n % 5 = 2 THEN 'Dental'
       WHEN n % 5 = 3 THEN 'Laboratory'
       ELSE 'Mental Health' END,
  ARRAY['English'],
  'Source-bounded demonstration provider profile.',
  'active',
  CURRENT_TIMESTAMP
FROM generate_series(1,100) AS n;

INSERT INTO "HealthRequirementTemplate" (
  "id","name","description","categoryLinks","priority","quantity","timing","keywords","synonyms","brands","status","createdAt"
)
SELECT
  'demo-health-requirement-' || n::TEXT,
  'Demonstration Requirement ' || n::TEXT,
  'Source-bounded matching requirement template.',
  CASE WHEN n % 3 = 0 THEN ARRAY['Pharmacy','Technology & Electronics']
       WHEN n % 3 = 1 THEN ARRAY['Medical Equipment','Health']
       ELSE ARRAY['Automotive & Transport','Health'] END,
  'recommended',
  1,
  'before',
  ARRAY['health','demo'],
  ARRAY[]::TEXT[],
  ARRAY[]::TEXT[],
  'published',
  CURRENT_TIMESTAMP
FROM generate_series(1,200) AS n;
