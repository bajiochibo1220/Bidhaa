# BidhaaLink Social Platform Definition

## Purpose and status

The Social Feed is BidhaaLink's social-first entry point and shared discovery
surface. This document states the high-level feature contract for Document 003;
it does not claim that a feed, moderation system, ranking model, paid placement,
or provider integration is implemented or enabled.

The product boundary is described in the
[system definition](../SYSTEM_DEFINITION.md). The detailed feed specification
and its prompt sequence remain in the
[Social Feed module document](../bidhaalink/003-social-feed.md). Apply the
[confirmed cross-platform amendments](../bidhaalink/001-platform-amendments.md)
where they refine earlier source requirements.

## Feed content and cards

The Feed is a mixed, category-aware stream. A card identifies its person or
organization, presents media accessibly, shows only supported verification
status, and offers actions appropriate to that content and the viewer's
authorization.

| Publisher/content | Supported content forms |
|---|---|
| **People and community members** | Text posts, photos, video, reels (short-form video), 24-hour ephemeral stories, live content, and polls. |
| **Businesses and professionals** | Posts and, where the relevant domain supports them, products, services, jobs, events, articles, properties, scholarships, courses, attachments, produce, and equipment. |
| **Institutions and public bodies** | Public updates and actionable references to an approved profile, opportunity, project, event, service, or external handoff. Jurisdiction and publishing authority still apply. |

Cards should link to the relevant object rather than imply that all work occurs
inside the Feed: a product opens its details, a scholarship opens its
opportunity, a property opens its listing, a public project opens its record,
and an event opens its information. Availability and status are sourced from
the owning domain.

## Feed navigation and filters

The proposed discovery controls are:

- **For You:** relevant content selected with privacy-safe, explainable signals
  and meaningful user controls. Safety and user preferences outrank engagement
  or advertising revenue.
- **Following:** content from accounts the person has chosen to follow, subject
  to blocks, privacy settings, moderation, and jurisdiction rules.
- **Nearby:** location-relevant content using an authorized location scope.
  Precise personal location is not exposed by default.
- **Categories:** filters for the platform's supported categories, with clear
  empty and partial-coverage states.
- **Trending (optional):** a source-proposed view, not a required default. If
  offered, it must not reward harmful content or present popularity as proof of
  quality, trust, or eligibility.

Final labels, placement, and navigation require usability validation. The
controls are views over content, not permission to bypass the category's
visibility, consent, safety, or eligibility rules.

## Verification and professional credentials

Feed cards may show an organization's verified status and an individual's
professional credential status only when the relevant check has a recorded,
current basis. The presentation must explain the scope and source of the check
and, where available, when it was performed. Unknown, expired, pending, or
unverified status must not be presented as verified.

A professional credential is distinct from general account identity. It must
not imply endorsement, guaranteed quality, licensing beyond the check, or
authority to represent an organization. Paid promotion, payment, follower
count, and engagement cannot buy verification or a professional badge.

The source mentions multiple institutional badges but does not define their
names or criteria. Document 003 must define any badge taxonomy from approved
verification requirements; this document does not invent badge levels.

## Engagement and commerce actions

Actions are available only when supported by the content type, domain workflow,
and user's authorization.

| Action group | Actions | Contract |
|---|---|---|
| **Social engagement** | Like, comment, share, save/favourite, and follow. | Respect account privacy, blocks, consent, moderation, and rate limits. A social interaction does not establish a transaction or endorsement. |
| **Communication and information** | Let's Talk/contact, view, and read. | Route to an available, identified destination. Do not promise delivery or a response without confirmation. |
| **Commerce and opportunity** | Add to cart, book, apply, and buy a ticket. | Open the appropriate detail or workflow. Show pending, confirmed, declined, or unavailable states only when supported by the responsible system; apply eligibility and provider rules. |
| **Institutional next step** | Handoff. | Clearly identify the external destination, disclose relevant responsibility and data boundaries, and offer a return-to-context path. Opening the link is not proof that the external task completed. |
| **Safety controls** | Report, block, and manage sensitive-content or contact preferences. | Remain discoverable and usable from relevant content; route reports to the appropriate, least-privilege review process. |

Ordinary feed browsing, posting, and communication are intended to remain free
within reasonable abuse-prevention controls. Any future charge for an action
such as applying is a proposal that requires explicit product, inclusion, and
legal review; it is not established by this definition.

## Paid promotion and economic rules

Paid promotion is separate from organic distribution and trust status:

- Mark each paid or sponsored placement prominently and consistently as
  **Sponsored** or **Promoted** wherever it appears.
- Do not sell organic ranking, verification, professional credentials,
  reviews, eligibility outcomes, or moderation decisions.
- Payment does not bypass safety screening, category rules, user preferences,
  location/jurisdiction constraints, or content eligibility.
- Keep promoted content distinguishable from ordinary recommendations and
  explain why it was shown where feasible; give users meaningful controls.
- Use approved pricing and permission-controlled, auditable configuration.
  Suggested Time-Bank periods or prices are not approved merely because they
  appear in source material.
- Do not imply that paid visibility guarantees reach, engagement, conversion,
  sales, or provider performance.

## Calm, safe, and moderated experience

The Feed should support useful discovery without optimizing for compulsive use.
Do not use deceptive urgency, dark patterns, or engagement-only ranking.
Continuous loading, if used, must preserve user control and not hide important
navigation, safety tools, or context. Avoid automatic unmuted playback and
other unexpected media behavior.

Trust and Safety controls apply to content reached through the Feed as well as
content reached through search or a Profile. The intended moderation model
includes:

- screening text, images, video frames, links, spam, and suspicious behavior
  before publication where required by policy;
- publishing content that is permitted, holding uncertain cases for
  appropriate review, restricting or blocking prohibited content, and promptly
  escalating severe cases;
- human review and a suitable appeal route for uncertain or high-impact
  decisions; do not rely on one automated classifier;
- reporting, blocking, contact controls, sensitive-content preferences,
  privacy controls, and clear enforcement notices; and
- age-appropriate experiences, privacy by default, safer recommendations, and
  limits on unsolicited adult contact and targeted advertising for children.

Moderation must account for context and use specialist handling for severe
content. Staff access is purpose-limited and audited; safety evidence is not
made available to unrelated moderation or support roles.

## Accessibility, low bandwidth, and performance

The Feed must work across responsive web layouts and varied devices, bandwidth,
languages, abilities, and levels of digital experience. The high-level
expectations are:

- support keyboard navigation, screen readers, captions, suitable text
  alternatives, readable contrast, and clear focus and interaction states;
- use plain language and localized presentation while preserving original
  source content where translation or AI explanation is shown;
- offer a usable text-first path on low-bandwidth connections; load media
  responsively and avoid requiring video or large assets to use core discovery
  and safety actions;
- use loading placeholders and prefetching only where they improve perceived
  responsiveness without hiding errors, consuming excessive data, or
  introducing stale or unauthorized content; and
- make optimistic interactions reversible: reconcile them with the server and
  show an explicit error or rollback if the operation fails.

The source requires responsive media, skeleton loading, prefetching, and
correct, accessible optimistic interactions, but provides no numeric feed
performance target. **Performance baseline for this prompt: not measured.**
Document 003 must establish representative device/network measurements and
agree measurable service targets before claiming performance results; this
definition does not invent thresholds.

## High-level acceptance contract for Document 003

Document 003 should verify, with focused tests and evidence, that:

1. Each supported card type routes to its correct content or workflow and
   presents the available identity, verification, and media state accurately.
2. Feed controls and category/location filters respect privacy, visibility,
   safety, and jurisdiction policy, including partial or empty results.
3. Every engagement or commerce action has a clear authorization check and
   truthful success, pending, failure, and unavailable state.
4. Paid placements are labelled and cannot buy verification, reviews,
   organic ranking, or an exemption from moderation and eligibility rules.
5. Reporting, blocking, sensitive-content controls, human review, appeals, and
   child-safety protections are appropriately integrated.
6. Keyboard, screen-reader, caption, plain-language, and low-bandwidth paths
   remain usable; performance claims use measured baselines and agreed targets.

No live provider, paid-placement product, verification program, regulated
service, or performance SLO is asserted by this high-level definition.
