CREATE TYPE "SocialCardType" AS ENUM (
  'user_post',
  'product',
  'service',
  'job',
  'event',
  'property',
  'article',
  'scholarship',
  'course',
  'produce',
  'equipment',
  'reel',
  'live',
  'story'
);

ALTER TABLE "SocialFeedPost"
  ADD COLUMN "cardType" "SocialCardType" NOT NULL DEFAULT 'user_post';
