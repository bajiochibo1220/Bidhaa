# BidhaaLink reference specification

## Evidence and limitations

The supplied PDF identifies `https://bidhaa-link-duj6.vercel.app/marketplace` as the reference and requires read-only inspection. The live public marketplace is now accessible with Playwright in this workspace. It was reviewed at 390x844 and 1366x768 without registration, sign-in or posting. Proof captures are stored in `docs/proof/step-1/`. A live video request was observed but aborted by the browser, and one live navigation attempt was interrupted; these do not invalidate the static layout findings.

## Verified live marketplace observations

- The public first screen is a full-height social/commerce feed, not a separate Community home page.
- The desktop shell uses a compact pale-green header and a black feed canvas. Guest controls are Login and Register; the live route also exposes a Super Admin sign-in link.
- The phone shell keeps the brand at the left, guest controls at the right, and a three-button icon bar for Social, Businesses and Ask BidhaaLink.
- Search and refresh are placed in the feed controls. The live page has one primary marketplace search at a time.
- Posts are media-first: the seller row sits above the media, commerce actions are adjacent to the seller, and product title, price, Similar and description sit in a dark bottom panel.
- The live feed contains product and service posts. Supported actions include Let's talk, Add to cart, More and Similar.
- At 390px the document measured 390px wide with no horizontal overflow.
- The live CSS and content still contain reference bugs: unformatted `Ksh 2500.00` prices, emoji/text-symbol imagery, `??`-style or emoji icon fallback risk, zero-count Similar labels, and media loading behavior that can abort video requests.

The PDF describes eleven screenshots. Six JPEG files were accessible in the workspace and are preserved in `docs/reference/owner-screenshots/01.jpg`–`06.jpg`. Five screenshots are not available as local files. The screenshots that were directly supplied in the chat also include desktop views; use those visible references during review, but do not fabricate local proof files for them.

## Product purpose and navigation

BidhaaLink is a Kenya-focused marketplace whose first screen is a social feed. People discover and contact local businesses, browse products and services, and use the BidhaaLink assistant. Businesses are categories inside one Businesses area; Health is the first category, not a parallel product area.

### Desktop, 1024px and wider

- Pale sage header: BidhaaLink mark at left; Social and Businesses links in the center; Jobs, Messages, Notifications, then Login/Register or the account menu at right.
- No left sidebar or drawer.
- The feed and Businesses pages provide a clear Ask BidhaaLink button.
- Feed canvas is black. Feed media is centered, with the seller and commerce actions at left and social actions beside the media.
- Business discovery uses a warm beige background with a subtle diamond pattern, category sections and horizontal carousels.
- Business profile has a navy hero, readable cover text, mission/vision cards, category-configured sections, and product/service collections.

### Tablet, 768px to 1023px

- Use the mobile navigation model in a centered content column.
- Keep the main media, search and account controls within the viewport; never introduce horizontal page scrolling.

### Phone, under 768px

- Compact top bar with the logo, Jobs, Messages, Notifications, and Login or account avatar.
- Exactly three icon-only bottom actions: Social, Businesses, Ask BidhaaLink. Each icon needs an accessible name.
- Feed search and view/filter controls stay compact under the header.
- A feed post fills the available viewport and snaps one post at a time. Seller details sit over a dark gradient at the top; product details sit over a dark gradient near the bottom; social actions form an icon rail.
- Businesses remain vertically grouped by category, with swipeable cards. The assistant and other contextual panels use a mobile sheet.
- Product grids can use two columns. Media fills its frame using a blurred duplicate background when aspect ratios differ.
- Business profile stacks the hero and content, with a fixed Home / business contact / Cart bar that does not cover content or assistant controls.

## Screenshots supplied by the owner

These six files were directly accessible and saved without modification:

| File | Screen and observations |
|---|---|
| [01.jpg](reference/owner-screenshots/01.jpg) | Phone business profile scrolled to Mission and Vision, product search and All/Images/Videos tabs. The screenshot exposes a broken `??` icon, two-column products, black media bars, and overlap between the Ask button and bottom navigation. |
| [02.jpg](reference/owner-screenshots/02.jpg) | Phone product grid. Product cards show heart, Preview, name, unformatted price, More, quantity and Add to Cart / Let's Talk. Some image frames have black bars. |
| [03.jpg](reference/owner-screenshots/03.jpg) | Phone Businesses directory with search, category sections, business count chips, a business card and three icon-only bottom navigation actions. |
| [04.jpg](reference/owner-screenshots/04.jpg) | Phone Ask BidhaaLink assistant open as a nearly full-height sheet over the feed. The assistant has a green heading, welcome text, input and Send button. |
| [05.jpg](reference/owner-screenshots/05.jpg) | Phone social product post with search/refresh, seller row, large product media, title, Ksh price, Similar count and description. It lacks the full action rail and uses symbol icons. |
| [06.jpg](reference/owner-screenshots/06.jpg) | Phone business profile hero with dark navy panels, shop identity, image with text overlay, counts and Shop Now. The overlay text is hard to read, the search tag has `??` and an unrelated number, and the desktop/mobile profile in the other supplied examples exhibits clipping and horizontal overflow. |

The PDF additionally describes these reference screens, which must be compared against the five unavailable local screenshots or the live site when access is available:

1. Desktop social feed: pale-green header, black canvas, search and refresh controls, Ask button, seller row, centered media, product information and footer policy links.
2. Desktop feed with assistant panel open.
3. Desktop Businesses page with beige patterned background and category carousels.
4. Desktop business profile hero, Mission/Vision and product controls.
5. Desktop product grid.
6. Phone profile Mission/Vision and product controls.
7. Phone product grid.
8. Phone Businesses page with three-icon navigation.
9. Phone assistant sheet.
10. Phone social product post.
11. Phone business profile hero and bottom navigation.

## Feed content and behavior

- Supported visual post families: product, service, job, event, article and plain post.
- Product cards expose Let's talk, Add to cart, price and Similar. Services expose Let's talk and Book; jobs Apply; events date and RSVP; articles Read.
- Feed views: For you, Following, Nearby and Trending. Filters include category, content type, author/source and product price.
- Search spans posts, products, businesses and people; business tags should open their profile.
- Comments, Filters, Share and Similar use contextual panels/sheets. Chat with a business preserves the selected item.
- On phones, native scroll momentum and one-post snapping are preferred. On desktop, a wheel or keyboard gesture advances exactly one post. Videos play muted only while visible; far-away media is released.
- Empty, loading and error states are necessary; the feed should not render debugging copy or fake live-success messages.

## Business discovery and profile

- Businesses contains twenty category configs, Health first. A category section has a distinct icon, business count and configured filters, followed by business cards in an accessible carousel.
- Business cards show cover, logo, status, verification, name, town, short tagline and useful nonzero counts. Tapping a card opens its profile.
- Profile hero shows logo, business name, town, clean unique search tag, verified/status indicators, nonzero counts and a category-configured primary action. Cover text must be readable.
- Follow, contact, call, WhatsApp, directions, share and favourite actions appear only where supported by data/configuration.
- Mission and Vision precede category-configured content. Health includes facilities, departments, providers, services, referral, insurance/payment, emergency, hours, contact, posts, jobs, reviews and gallery.
- Commerce-mode product grids provide search and All/Images/Videos tabs, image preview, KSh-formatted price, More, quantity, Add to Cart and Let's Talk.

## Sign-in and registration requirements

The PDF specifies, but the supplied screenshots do not show, the forms. Login has Customer and Business tabs, phone/email/username, password reveal, keep-signed-in options, forgot-password and registration links. Customer registration is short, phone is normalized to +254, and phone verification is deferred until a sensitive action. Business registration is a resumable category-config-driven wizard with sub-type, ownership, details, documents, owner account and review. Public routes must never create a super admin.

## What we copy / what we fix / what we add

| Copy from the reference | Fix from the reference | Add from the product specification |
|---|---|---|
| Pale sage navigation, blue links, black feed stage, warm beige Businesses surface, navy business hero, large photography, direct commerce actions. | Broken icon glyphs, unformatted prices, tags joined to IDs, black media bars, unreadable overlays, clipped chips, sideways scrolling, zero-count clutter and overlapping fixed actions. | Accessible semantic icons, responsive navigation, category-config-driven pages, loading/empty/error states, guest-safe actions, motion preferences and measured performance. |
