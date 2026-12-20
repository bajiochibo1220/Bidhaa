# Social Feed Prompt 007 Verification

## Scope

Verified the Feed Core data model, feed views, cursor pagination, and ranking-related records.

## Evidence

- Combined core cursor/view test: 1/1 passed.
- Prisma includes `Post`, `PostEngagement`, `PostComment`, `PostSave`,
  `PostShare`, `PostView`, and `FeedRanking`.
- For You, Following, Nearby, and Trending views are normalized.
- Cursor encoding/decoding is validated.
- `SocialFeedPostView` migration is applied and `/api/feed/posts/:id/view` records signed-in view events.
- Demo seed command `npm run db:seed:social-feed` creates 30 isDemo posts across 20 categories.
- Browser rendered 10 seeded posts and desktop/mobile overflow checks completed.
