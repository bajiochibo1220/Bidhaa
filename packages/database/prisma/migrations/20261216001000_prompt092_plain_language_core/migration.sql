ALTER TYPE "PlainLanguageRecordStatus" ADD VALUE 'safety_blocked';

CREATE TYPE "PlainLanguageTransformKind" AS ENUM ('explanation', 'translation');

ALTER TABLE "PlainLanguageExplanationRecord"
    ADD COLUMN "kind" "PlainLanguageTransformKind" NOT NULL DEFAULT 'explanation',
    ADD COLUMN "sourceLanguage" TEXT,
    ADD COLUMN "targetLanguage" TEXT,
    ADD COLUMN "outputText" TEXT,
    ADD COLUMN "citations" JSONB NOT NULL DEFAULT '[]'::jsonb,
    ADD COLUMN "safetyEvaluation" JSONB NOT NULL DEFAULT '{}'::jsonb;
