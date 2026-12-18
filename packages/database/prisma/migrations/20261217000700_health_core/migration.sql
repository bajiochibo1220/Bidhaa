CREATE TABLE "HealthFacility" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "type" TEXT NOT NULL,
  "publicPrivate" TEXT NOT NULL,
  "verified" BOOLEAN NOT NULL DEFAULT false,
  "vision" TEXT,
  "mission" TEXT,
  "about" TEXT,
  "history" TEXT,
  "locationId" TEXT,
  "contactPhone" TEXT,
  "contactEmail" TEXT,
  "contactWhatsApp" TEXT,
  "website" TEXT,
  "hours" JSONB,
  "languages" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "insuranceAccepted" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "logoUrl" TEXT,
  "coverUrl" TEXT,
  "gallery" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "priceVisibility" TEXT NOT NULL DEFAULT 'public',
  "status" TEXT NOT NULL DEFAULT 'active',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "HealthFacility_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "HealthDepartment" (
  "id" TEXT NOT NULL,
  "facilityId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "type" TEXT NOT NULL,
  "description" TEXT,
  "headProviderId" TEXT,
  "location" TEXT,
  "contact" TEXT,
  "hours" JSONB,
  "status" TEXT NOT NULL DEFAULT 'active',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "HealthDepartment_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "HealthDepartment_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "HealthFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "HealthProvider" (
  "id" TEXT NOT NULL,
  "facilityId" TEXT NOT NULL,
  "departmentId" TEXT,
  "userId" TEXT,
  "name" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "credentials" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "specialty" TEXT NOT NULL,
  "subSpecialty" TEXT,
  "qualifications" TEXT,
  "experienceYears" INTEGER,
  "languages" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "gender" TEXT,
  "insuranceAccepted" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "priceRange" TEXT,
  "bio" TEXT,
  "photoUrl" TEXT,
  "videoUrl" TEXT,
  "rating" DOUBLE PRECISION DEFAULT 0,
  "reviewsCount" INTEGER NOT NULL DEFAULT 0,
  "status" TEXT NOT NULL DEFAULT 'active',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "HealthProvider_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "HealthProvider_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "HealthFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "HealthProvider_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "HealthDepartment"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE "HealthService" (
  "id" TEXT NOT NULL,
  "facilityId" TEXT NOT NULL,
  "departmentId" TEXT,
  "name" TEXT NOT NULL,
  "description" TEXT,
  "duration" INTEGER,
  "price" INTEGER,
  "currency" TEXT NOT NULL DEFAULT 'KES',
  "priceVisibility" TEXT NOT NULL DEFAULT 'public',
  "preparation" TEXT,
  "whatToExpect" TEXT,
  "risks" TEXT,
  "benefits" TEXT,
  "alternatives" TEXT,
  "requirements" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "recovery" TEXT,
  "videoUrl" TEXT,
  "images" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "videos" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "relatedServices" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "similarServices" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "status" TEXT NOT NULL DEFAULT 'active',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "HealthService_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "HealthService_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "HealthFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "HealthService_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "HealthDepartment"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE "HealthTechnology" (
  "id" TEXT NOT NULL,
  "facilityId" TEXT NOT NULL,
  "departmentId" TEXT,
  "name" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "description" TEXT,
  "conditionsTreated" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "howItWorks" TEXT,
  "benefits" TEXT,
  "risks" TEXT,
  "preparation" TEXT,
  "duration" INTEGER,
  "recovery" TEXT,
  "images" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "videos" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "requirements" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "status" TEXT NOT NULL DEFAULT 'active',
  CONSTRAINT "HealthTechnology_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "HealthTechnology_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "HealthFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "HealthTechnology_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "HealthDepartment"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE "HealthHandoffLink" (
  "id" TEXT NOT NULL,
  "facilityId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "description" TEXT,
  "icon" TEXT,
  "url" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "disclaimerRequired" BOOLEAN NOT NULL DEFAULT true,
  "openedInNewTab" BOOLEAN NOT NULL DEFAULT true,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "order" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "HealthHandoffLink_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "HealthHandoffLink_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "HealthFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "HealthWarning" (
  "id" TEXT NOT NULL,
  "facilityId" TEXT,
  "type" TEXT NOT NULL,
  "severity" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "area" TEXT,
  "publishedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "expiresAt" TIMESTAMP(3),
  "status" TEXT NOT NULL DEFAULT 'active',
  CONSTRAINT "HealthWarning_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "HealthWarning_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "HealthFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "HealthCamp" (
  "id" TEXT NOT NULL,
  "facilityId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "date" TIMESTAMP(3) NOT NULL,
  "endDate" TIMESTAMP(3),
  "locationId" TEXT,
  "servicesOffered" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "free" BOOLEAN NOT NULL DEFAULT true,
  "registrationRequired" BOOLEAN NOT NULL DEFAULT false,
  "registrationUrl" TEXT,
  "status" TEXT NOT NULL DEFAULT 'upcoming',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "HealthCamp_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "HealthCamp_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "HealthFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "HealthReview" (
  "id" TEXT NOT NULL,
  "facilityId" TEXT,
  "providerId" TEXT,
  "serviceId" TEXT,
  "userId" TEXT NOT NULL,
  "rating" INTEGER NOT NULL,
  "title" TEXT,
  "text" TEXT NOT NULL,
  "photos" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "response" TEXT,
  "responseAt" TIMESTAMP(3),
  "verified" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "HealthReview_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "HealthReview_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "HealthFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "HealthJob" (
  "id" TEXT NOT NULL,
  "facilityId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "type" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "requirements" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "responsibilities" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "benefits" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "location" TEXT,
  "salaryRange" TEXT,
  "deadline" TIMESTAMP(3),
  "applyMethod" TEXT,
  "contactEmail" TEXT,
  "status" TEXT NOT NULL DEFAULT 'active',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "HealthJob_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "HealthJob_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "HealthFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "HealthRequirementTemplate" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "description" TEXT,
  "categoryLinks" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "priority" TEXT NOT NULL DEFAULT 'recommended',
  "quantity" INTEGER NOT NULL DEFAULT 1,
  "timing" TEXT NOT NULL,
  "keywords" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "synonyms" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "brands" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "specs" JSONB,
  "imageUrl" TEXT,
  "createdBy" TEXT,
  "facilityId" TEXT,
  "status" TEXT NOT NULL DEFAULT 'published',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "HealthRequirementTemplate_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "HealthFacility_type_idx" ON "HealthFacility"("type");
CREATE INDEX "HealthFacility_locationId_idx" ON "HealthFacility"("locationId");
CREATE INDEX "HealthFacility_verified_idx" ON "HealthFacility"("verified");
CREATE INDEX "HealthDepartment_facilityId_idx" ON "HealthDepartment"("facilityId");
CREATE INDEX "HealthDepartment_type_idx" ON "HealthDepartment"("type");
