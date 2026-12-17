# Supplemental prompt 046 — HIGH-PERFORMANCE SOCIAL FEED ENGINE

> Original source prompt number: 146. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

text
Build the High-Performance Social Feed Engine.
GOES IN: /kernel/social-feed/performance
PURPOSE: Make the social feed load instantly and scroll smoothly, mimicking TikTok and Instagram.
DELIVERABLES:
1. SKELETON LOADING UI
• Create SkeletonPostCard component.
• Displays a shimmering grey box for the avatar, text lines, and image area while data fetches.
2. OPTIMISTIC UI (Instant Reactions)
• When a user taps "Like", the heart fills red and the number increments instantly (0ms delay).
• If the server fails, roll back the UI state and show a toast ("Failed to like").
3. PRE-FETCHING & INFINITE SCROLL
• Use Intersection Observer to detect when the user is 2 posts away from the bottom.
• Fetch the next 10 posts in the background.
• For videos: Load and buffer the *next* video while the current one is playing.
• Use TanStack Query for caching.
4. MEDIA OPTIMIZATION
• **Images:** Use Next.js Image component with blurDataURL. Serve WebP/AVIF formats.
• **Videos:** Use HLS streaming. Do not download the whole video at once.
• **CDN:** Push all media to Cloudflare R2 or AWS CloudFront. Use on-the-fly resizing based on device screen width.
5. PULL-TO-REFRESH
• When the user swipes down at the top of the feed, trigger a refresh with a smooth spinner.

6. TESTS
• Lighthouse Performance Score must be 90+ on mobile.
• E2E: Scroll through 50 posts and verify no layout shift (CLS = 0).
• E2E: Tap Like and verify instant UI update.
CONFIRMATION:
Report files, tests, Lighthouse scores.


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.
