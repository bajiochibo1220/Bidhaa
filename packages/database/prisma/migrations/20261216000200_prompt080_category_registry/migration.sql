CREATE TYPE "RegistryRecordStatus" AS ENUM ('active', 'inactive');

CREATE TABLE "Category" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "icon" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "hasSubTypes" BOOLEAN NOT NULL DEFAULT false,
    "status" "RegistryRecordStatus" NOT NULL DEFAULT 'active',
    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Category_slug_key" ON "Category"("slug");
CREATE UNIQUE INDEX "Category_order_key" ON "Category"("order");
CREATE INDEX "Category_status_order_idx" ON "Category"("status", "order");

INSERT INTO "Category" ("id", "name", "slug", "icon", "order", "hasSubTypes") VALUES
    ('health', 'Health', 'health', 'heart-pulse', 1, false),
    ('education-training', 'Education & Training', 'education-training', 'graduation-cap', 2, true),
    ('agriculture', 'Agriculture & Farming', 'agriculture', 'wheat', 3, false),
    ('beauty-personal-care', 'Beauty & Personal Care', 'beauty-personal-care', 'sparkles', 4, false),
    ('hospitality', 'Hospitality & Accommodation', 'hospitality', 'bed-double', 5, false),
    ('travel-leisure', 'Travel & Leisure', 'travel-leisure', 'plane', 6, false),
    ('clothing-footwear', 'Clothing & Footwear', 'clothing-footwear', 'shirt', 7, false),
    ('food-dining', 'Food & Dining', 'food-dining', 'utensils', 8, false),
    ('real-estate', 'Real Estate & Property', 'real-estate', 'building', 9, false),
    ('furniture-home-decor', 'Furniture & Home Decor', 'furniture-home-decor', 'armchair', 10, false),
    ('home-appliances-kitchenware', 'Home Appliances & Kitchenware', 'home-appliances-kitchenware', 'blender', 11, false),
    ('home-improvement-services', 'Home Improvement & Services', 'home-improvement-services', 'hammer', 12, false),
    ('hardware-construction', 'Hardware & Construction', 'hardware-construction', 'construction', 13, false),
    ('technology-electronics', 'Technology & Electronics', 'technology-electronics', 'laptop', 14, false),
    ('sports-fitness', 'Sports & Fitness', 'sports-fitness', 'dumbbell', 15, false),
    ('professional-services', 'Professional Services', 'professional-services', 'briefcase-business', 16, false),
    ('events-entertainment', 'Events & Entertainment', 'events-entertainment', 'ticket', 17, false),
    ('fintech-financial-services', 'FinTech & Financial Services', 'fintech-financial-services', 'landmark', 18, true),
    ('automotive-transport', 'Automotive & Transport', 'automotive-transport', 'car-front', 19, false),
    ('media-marketing-creative', 'Media, Marketing & Creative', 'media-marketing-creative', 'megaphone', 20, false);

CREATE TABLE "SubType" (
    "id" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "provisioningConfig" JSONB NOT NULL DEFAULT '{}',
    "status" "RegistryRecordStatus" NOT NULL DEFAULT 'active',
    CONSTRAINT "SubType_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "SubType_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "SubType_categoryId_slug_key" ON "SubType"("categoryId", "slug");
CREATE INDEX "SubType_categoryId_status_idx" ON "SubType"("categoryId", "status");

CREATE TABLE "RoleType" (
    "id" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "dashboardLayoutId" TEXT NOT NULL,
    "permissions" JSONB NOT NULL DEFAULT '{}',
    "defaultForms" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "defaultTemplates" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "defaultKpis" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "isProtected" BOOLEAN NOT NULL DEFAULT false,
    "status" "RegistryRecordStatus" NOT NULL DEFAULT 'active',
    CONSTRAINT "RoleType_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "RoleType_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "RoleType_categoryId_slug_key" ON "RoleType"("categoryId", "slug");
CREATE INDEX "RoleType_categoryId_status_idx" ON "RoleType"("categoryId", "status");

CREATE TABLE "ProvisioningConfig" (
    "id" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,
    "subTypeId" TEXT,
    "adminComponents" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "defaultAdminHierarchy" JSONB NOT NULL DEFAULT '{}',
    "cascadeEnabled" BOOLEAN NOT NULL DEFAULT false,
    "studentAdminAllowed" BOOLEAN NOT NULL DEFAULT false,
    "financePrivate" BOOLEAN NOT NULL DEFAULT true,
    CONSTRAINT "ProvisioningConfig_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "ProvisioningConfig_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ProvisioningConfig_subTypeId_fkey" FOREIGN KEY ("subTypeId") REFERENCES "SubType"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "ProvisioningConfig_categoryId_subTypeId_key" ON "ProvisioningConfig"("categoryId", "subTypeId");
CREATE INDEX "ProvisioningConfig_categoryId_idx" ON "ProvisioningConfig"("categoryId");

CREATE TABLE "ProtectedArea" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "categoryId" TEXT,
    CONSTRAINT "ProtectedArea_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "ProtectedArea_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "ProtectedArea_categoryId_name_key" ON "ProtectedArea"("categoryId", "name");
CREATE INDEX "ProtectedArea_name_idx" ON "ProtectedArea"("name");
