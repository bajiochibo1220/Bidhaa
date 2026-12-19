PROJECT: BidhaaLink - one platform for Kenya where people discover and talk to businesses and
institutions, shop, and enjoy a social feed. Mobile first. Most users are on Android phones with
slow or costly data.
PRODUCT IN ONE LINE: a social feed on top, a directory of businesses by category underneath, and
an AI assistant ("Ask BidhaaLink") that can answer anything about the platform.
REFERENCE APP (very important)

The first version of BidhaaLink is live at https://bidhaa-link-duj6.vercel.app/marketplace . The
owner wants the social feed, the businesses directory, the business profile page and the login
and register forms to look and work EXACTLY like it, only cleaner and without its bugs. Study it
with Playwright. Read only: never register, log in or post on it, because it holds real business
data. The owner also supplies screenshots of the first version (desktop and phone). Keep them in
docs/reference/owner-screenshots/ and study every one before building any screen. Your notes live
in docs/REFERENCE.md and docs/REFERENCE_BUGS.md. If this file and the reference disagree, this
file wins.
TWO KINDS OF USERS
1. Customers: anyone who wants to enjoy the social feed and discover products and services from
every category. Their registration is very short.
2. Businesses: anyone who registers a business. They follow a longer process (category, sub-type,
ownership, details, documents) and then get an admin dashboard whose layout depends on their
category.
There is also a super admin for the platform, in a separate /admin area.
MAIN AREAS
1. Social (the feed, the home screen)
2. Businesses (20 categories). Health, Education & Training, Hardware & Construction, Food &
Dining and all the others are categories INSIDE Businesses. A hospital is a business in the
Health category. Never build a category as its own separate area.
3. Ask BidhaaLink (the AI assistant)
4. Jobs, Messages, Notifications
5. Cart and orders
6. Account menu: profile, saved, favourites, cart, orders, appointments, settings, help
7. Business dashboard (business accounts only)
8. Super admin (platform staff only)
Everything else is hidden.
NAVIGATION RULES
- Desktop (1024px and up): pale-green top bar. Logo on the left. In the centre, text links with a
small icon: "Social" and "Businesses". On the right: Jobs, Messages, Notifications (text and
icon, with badges), then Login and Register for guests, or the avatar menu for logged-in users.
No left sidebar. A green "Ask BidhaaLink" pill (wand icon, small online dot) sits at the top
right of the feed and businesses pages.
- Mobile (under 768px): top bar with the logo, then icons for Jobs, Messages, Notifications, then
Login (guests) or the avatar. Bottom bar with exactly three large icons and no labels: Social
(film strip), Businesses (store), Ask BidhaaLink (wand). The active icon sits in a soft green
pill. Every icon has an aria-label.
- Tablet (768 to 1023px): the mobile layout inside a centred column.
- Desktop shows words where mobile shows icons only. This includes the feed action buttons.
- A floating "+" (Create) button appears on the feed for logged-in users only.
- There is exactly ONE search bar on a screen.
DESIGN TOKENS (one file, no hard-coded colours in components)
- Copy the exact colours, fonts and spacing from the reference app's real CSS. Known: brand green
#15803D; pale sage-green header; blue links; black feed background; warm beige Businesses
background with a faint diamond pattern; white cards with soft shadows; outlined green pill
buttons on the feed.
- One font family. One icon set (Lucide). Never emoji or text symbols as icons.
- Radius 12px cards, 20px sheets. Spacing scale 4, 8, 12, 16, 24, 32.
ACCOUNT AND REGISTRATION RULES
- Customer registration: at most 2 short screens, under 60 seconds.
- Business registration: a wizard generated from the category config: category, sub-type,
ownership (public or private, where it applies), details, documents, owner account, review.
- Login has two tabs, Customer and Business, like the reference.
- The super admin is NEVER created through a public form. Create it with a command or seed script
using environment variables. Admins use two-step login (TOTP).
- Phones are stored in +254 format. Show friendly errors. Never reveal whether an account exists.
CATEGORY CONFIG (the heart of the system)
Each business category is one config record: icon, sub-types, ownership options, extra
registration fields, required documents, whether admin approval is needed before listing,
commerce mode (orders, bookings, enquiries or applications), public profile sections, and
business dashboard modules. The registration wizard, the business profile page, the filters and
the business dashboard are all generated from this config. Never write category-specific pages by
hand. Health is the first config. Every other category copies the same pattern.
DATA PROTECTION

- Kenya's Data Protection Act applies. Health data is sensitive. Never store diagnoses or medical
records. Appointment requests collect only name, phone, department, preferred time and an
optional short reason.
- Collect the minimum. Ask for consent. Let users delete their account and data. Keep an audit
log of staff access to personal data.
FEEL RULES
- Everything must feel smooth and instant on a mid-range Android phone on slow 4G. The social
feed scrolls one post at a time with snapping, no jank, no flashes of empty content. Animate
only transform and opacity. Measure it (see Step 4).
CODE RULES
- Keep the current stack. Do not rewrite from scratch.
- No native <select>. Use the shared picker.
- No test text, sample text or developer text on any user screen. UTF-8 everywhere.
- Titles and labels come from data, never typed by hand in components.
- Demo data always has is_demo = true so one command removes it.
- Every list has a loading, empty and error state.
- Fixed bars have a solid or blurred background and a high z-index.
- Prices always look like "KSh 2,500".
DEFINITION OF DONE (for every task)
1. It works on the deployed preview URL.
2. Playwright screenshots at 390x844 and 1366x768 are attached.
3. No horizontal scroll, no overlapping, no cut-off text.
4. Tests pass and nothing else broke.
5. You list what is done and what is NOT done. Never claim "done" without proof.
WORKING STYLE
- Work in small milestones. Commit after each one. Report after each one.
- Do not add features that were not asked for.
- If something is unclear, choose the simplest reasonable option, write the choice down, and
continue.
KNOWN PROBLEMS IN THE NEW APP (fix them)
- Home is an empty "Community" page, not the social feed.
- Top bar and bottom bar are see-through; page text shows behind them.
- An "Anchor: ..." box floats on every screen (AI context chip with hard-coded sample text).
- The menu lists about 30 modules; a new user cannot tell what the app is.
- Three search boxes (header, feed, Search page).
- No Jobs link anywhere.
- Health exists twice (/health and /directory/health) and is last in the category list.
- Icons are text symbols and two categories share one.
- Businesses show as a plain list, not category sections with carousels.
- Typos and raw URL slugs in titles (for example "sports-fitnesss"), developer text on user
screens.
- Health search shows a law firm and demo names.
- Native Android dropdowns instead of designed pickers.
- AI chat opens inside the page and overlaps content.
KNOWN BUGS IN THE REFERENCE APP (never repeat them)
- Broken "??" characters where icons or emoji should be (encoding).
- Search tag glued to a number ("285GEMA SHOES"). Make it a clean unique tag such as gema-shoes.
- Text over cover images is unreadable. Use a dark gradient or a solid panel.
- Images of the wrong shape get black bars. Fill with a blurred copy of the image.
- Prices shown as "2500" on cards. Always "KSh 2,500".
- Sub-category chip box clips and overlaps its text.
- The business profile page scrolls sideways on desktop.
- The "Cart" label hides under the AI button on mobile.
- Business hero text is cut off on the right.
- A public "Create first super admin" form on /admin.html. This is a security hole. Never copy
it.
- "0 followers" and "Similar (0)" look empty. Hide zero counts or say "New".
BUILD ORDER (you are given one step at a time; do only the step you are given)
1. Study the old BidhaaLink
2. Cleanup
3. Shared kernel
4. Social feed
5. Design polish and speed
6. Businesses (Health first)
7. Sign in and registration
8. Business dashboard and super admin

9. Remaining categories and launch
HOW YOU WORK WITH THE OWNER
- The owner only copies and pastes. Do everything yourself: create and edit files, run the app,
run tests, take screenshots, commit, push and deploy a preview.
- Never ask the owner to do something you can do.
- Keep docs/PROGRESS.md up to date at the end of every task.
- Save proof screenshots in docs/proof/step-N/.
