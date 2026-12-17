# BidhaaLink Category Taxonomy and Shared Administration

## Purpose and status

This is the canonical 20-category map for the platform definition. It assigns
each category to its future implementation document and records the intended
public information, core workflows, verification considerations, and
institutional or provider handoff boundary. It is a planning taxonomy, not a
claim that any category, credential check, provider, integration, or workflow
is live or authorized.

The scope follows the
[full platform definition](../bidhaalink/001-platform-definition.md). All
categories consume shared Kernel contracts where needed; domain data and
specialist rules remain with their owning module.

## Canonical 20 categories

| # | Canonical category | User-facing purpose | Future owner | Category data and workflows | Verification and handoff expectations |
|---:|---|---|---|---|---|
| 1 | **Health** | Help people discover health providers and understand available services. | [004 — Health](../bidhaalink/004-health.md) | Public facility and provider profiles, departments, specialties, locations, service descriptions, and contact or appointment routes. | Verify facility and practitioner credentials only through appropriate checks and state their scope. Patient, lab, prescription, insurance, and treatment records remain with the provider; private services use official handoffs unless a separately authorized integration exists. |
| 2 | **Education & Training** | Help learners compare institutions, programs, courses, and opportunities. | [005 — Education and Training](../bidhaalink/005-education-training.md) | Institution and program profiles, entry requirements, fees where provided, deadlines, courses, scholarships, and application routes. | Validate institution, accreditation, and program claims where badges or eligibility depend on them. Enrollment, grades, examinations, transcripts, and student accounts remain with the institution; applications and portals may be external handoffs. |
| 3 | **Agriculture & Farming** | Connect farmers, cooperatives, suppliers, and buyers with agricultural information and offerings. | [006 — Agriculture](../bidhaalink/006-agriculture.md) | Farm and cooperative profiles, produce and input listings, equipment, availability, location, inquiries, and supported matches or quotes. | Validate seller identity and any claimed certification or quality evidence before displaying it as verified. Weather, market intelligence, soil, payment, and logistics services remain external unless an approved integration is documented. |
| 4 | **Hospitality & Accommodation** | Help people discover and compare accommodation and hospitality services. | [008 — Hospitality](../bidhaalink/008-hospitality.md) | Property/operator profiles, rooms or facilities, amenities, location, stated prices, availability, reviews, and booking or inquiry routes. | Verify operator identity and applicable license or listing claims before representing them as checked. An external property-management or reservation system retains its bookings and guest records unless an authorized integration is established. |
| 5 | **Travel & Leisure** | Help people discover trips, tours, transport, and leisure experiences. | [009 — Travel and Leisure](../bidhaalink/009-travel-leisure.md) | Providers, itineraries, routes, schedules, experiences, stated prices, availability, and inquiry or booking options. | Check operator identity and relevant permit, safety, or service claims where required. Tickets, travel documents, reservations, and carrier records remain with the responsible provider or official system unless explicitly integrated. |
| 6 | **Real Estate & Property** | Help people discover property, rentals, and real-estate services. | [007 — Real Estate](../bidhaalink/007-real-estate.md) | Property and agent profiles, location, type, stated price, features, availability/status, and viewing or inquiry workflows. | Validate listing authority and material ownership or agency claims to the extent represented. Title searches, legal conveyance, deposits, leases, and official land records remain with the responsible parties and official systems unless authorized otherwise. |
| 7 | **Events & Entertainment** | Help people find events, venues, performers, and related services. | [010 — Events and Entertainment](../bidhaalink/010-events-entertainment.md) | Event details, organizer, date/time, venue, accessibility information, capacity or availability, and ticket or contact routes. | Verify organizer and venue claims and applicable event permissions where represented. External ticketing, venue operations, and payment records remain with their providers unless an approved workflow is used. |
| 8 | **FinTech & Financial Services** | Help people discover and compare financial providers and publicly described services. | [011 — FinTech and Financial Services](../bidhaalink/011-fintech-financial-services.md) | Public provider profiles, product descriptions, stated rates/fees, eligibility information, requirements, and official application or contact routes. | Confirm provider authorization and product claims before presenting them as verified. Bank accounts, balances, applications, credit decisions, insurance claims, and transactions remain with the licensed provider; never request provider credentials or imply account access. |
| 9 | **Automotive & Transport** | Help people find vehicles, transport providers, logistics, and related services. | [012 — Automotive and Transport](../bidhaalink/012-automotive-transport.md) | Vehicle or service listings, specifications, stated condition/price, availability, provider/service areas, and inquiry, rental, repair, or transport routes. | Validate seller/provider identity and relevant vehicle, driver, or permit claims where applicable. Registration/title transfer, insurance, carrier systems, and private fleet records remain with the responsible provider or authority unless authorized. |
| 10 | **Beauty & Personal Care** | Help people discover beauty products and personal-care services. | [013 — Retail Admin](../bidhaalink/013-retail-admin.md) for products; [014 — Service Admin](../bidhaalink/014-service-admin.md) for salons and services | Product catalogues, ingredients and seller details; separately, salon/provider profiles, service menus, prices, availability, and appointments. | Verify sellers and material product claims as appropriate; verify professional credentials or licenses where relevant to the service. Product checkout may be provider-owned; appointments and client records use an external salon system when the salon retains them. Do not imply medical efficacy. |
| 11 | **Clothing & Footwear** | Help people browse and compare clothing and footwear from retailers. | [013 — Retail Admin](../bidhaalink/013-retail-admin.md) | Product descriptions, sizes, variants, stated materials, prices, stock/availability, seller, and order or return routes. | Verify seller identity and substantiated brand/material claims where represented. Inventory, fulfillment, returns, and payment may remain in the merchant's system; no retailer integration is implied. |
| 12 | **Food & Dining** | Help people find grocery products and food-service businesses. | [013 — Retail Admin](../bidhaalink/013-retail-admin.md) for grocery retail; [014 — Service Admin](../bidhaalink/014-service-admin.md) for restaurants and dining services | Grocery items, ingredients, prices, and availability; separately, restaurant menus, allergens where supplied, hours, locations, reservations, and food orders. | Verify business identity and applicable food-safety or product claims where represented. Distinguish ingredient/allergen data from medical advice. Delivery, reservations, payment, and food-preparation operations remain with their provider unless specifically supported and authorized. |
| 13 | **Furniture & Home Decor** | Help people discover furniture and home-decor products. | [013 — Retail Admin](../bidhaalink/013-retail-admin.md) | Product type, dimensions, materials, stated price, stock/availability, delivery details, and seller contact. | Verify seller identity and substantiated product claims where represented. Delivery, installation, warranty, and payment remain with the seller or provider unless an approved workflow is configured. |
| 14 | **Home Appliances & Kitchenware** | Help people compare appliances and kitchen products. | [013 — Retail Admin](../bidhaalink/013-retail-admin.md) | Product specifications, compatibility details, stated price, stock, warranty information, and purchase or support routes. | Verify seller and manufacturer/warranty claims before labelling them verified. Warranty fulfillment, installation, repairs, and manufacturer support remain with the responsible provider unless authorized. |
| 15 | **Hardware & Construction** | Help people source hardware and construction goods and find construction services. | [013 — Retail Admin](../bidhaalink/013-retail-admin.md) for retail; [014 — Service Admin](../bidhaalink/014-service-admin.md) for contractor services | Retail: materials, tools, specifications, prices, stock, and delivery. Services: contractor profiles, work types, estimates, service areas, schedules, and project inquiries. | Verify seller/product claims and contractor credentials, insurance, or permits where applicable. Building approvals and official inspections remain with authorities; project contracts, payment, and fulfillment remain with the parties unless explicitly authorized. |
| 16 | **Technology & Electronics** | Help people discover and compare technology products and related services. | [013 — Retail Admin](../bidhaalink/013-retail-admin.md) | Product specifications, compatibility, stated condition/price, stock, warranty, seller, and purchase or repair routes. | Verify seller, authenticity, refurbished condition, and warranty claims where represented. Manufacturer support, device accounts, repairs, and payment remain with their providers unless an approved integration exists. |
| 17 | **Sports & Fitness** | Help people discover sports and fitness products, facilities, and services. | [013 — Retail Admin](../bidhaalink/013-retail-admin.md) for equipment; [014 — Service Admin](../bidhaalink/014-service-admin.md) for gyms and services | Equipment descriptions, specs, prices, and availability; separately, gym/provider profiles, schedules, memberships, and service bookings. | Verify seller/product claims and trainer or facility credentials where relevant. Memberships, health information, facility access, and equipment warranties remain with the responsible provider unless an authorized workflow is defined. |
| 18 | **Home Improvement & Services** | Help people find providers for maintenance, installation, and home-improvement work. | [014 — Service Admin](../bidhaalink/014-service-admin.md) | Provider profiles, trades, service areas, portfolios, stated rates, availability, inquiries, estimates, and bookings. | Verify provider identity and relevant trade qualifications, insurance, or permits where applicable. Permits, contracts, payments, and completion evidence remain with the parties or authorities; do not represent a listing as a guarantee of work quality. |
| 19 | **Professional Services** | Help people find professionals and understand their services and qualifications. | [014 — Service Admin](../bidhaalink/014-service-admin.md) | Professional profiles, service areas, specialties, stated qualifications, availability, contact routes, and consultation or booking workflows. | Verify regulated credentials and jurisdictional authority where applicable. Confidential client records and professional case files remain with the professional or their organization; legal, financial, and other regulated advice is not implied by discovery. |
| 20 | **Media, Marketing & Creative** | Help people discover creative, media, and marketing providers. | [014 — Service Admin](../bidhaalink/014-service-admin.md) | Provider and portfolio profiles, services, examples, stated rates, availability, inquiries, briefs, and proposals. | Confirm that a publisher has authority to display portfolio material and verify claimed credentials where relevant. Intellectual-property rights, client briefs, contracts, deliverables, and payment remain with the parties unless a separately authorized workflow is established. |

The verification entries above describe evidence to assess when a claim or
workflow requires it. They do not assert that a verification source is
available, that a provider is verified, or that a license has been approved.
For categories that offer both platform-owned and external workflows, the
specific workflow and data owner must be shown to the user.

## Shared administration and overlap

The source defines nine specialist category administrations, eight
retail-aligned categories, and a seven-category Service Admin mapping. These
are **20 unique categories**, not 24: four categories intentionally use both
shared administrations for different kinds of work.

| Shared administration | Categories and scope | Future owner |
|---|---|---|
| **Nine specialist administrations** | Health; Education & Training; Agriculture & Farming; Hospitality & Accommodation; Travel & Leisure; Real Estate & Property; Events & Entertainment; FinTech & Financial Services; Automotive & Transport. | Their respective Documents 004–012, as linked in the taxonomy above. |
| **Retail Admin (eight categories)** | Beauty & Personal Care (products); Clothing & Footwear; Food & Dining (grocery); Furniture & Home Decor; Home Appliances & Kitchenware; Hardware & Construction (retail); Technology & Electronics; Sports & Fitness (equipment). | [013 — Retail Admin](../bidhaalink/013-retail-admin.md) |
| **Service Admin (seven categories)** | Beauty & Personal Care (salons); Food & Dining (restaurants); Home Improvement & Services; Hardware & Construction (contractors); Sports & Fitness (gyms); Professional Services; Media, Marketing & Creative. | [014 — Service Admin](../bidhaalink/014-service-admin.md) |

The intentional overlaps are **Beauty & Personal Care**, **Food & Dining**,
**Hardware & Construction**, and **Sports & Fitness**. Their retail product
work belongs to Retail Admin; their service, appointment, restaurant,
contractor, or gym workflows belong to Service Admin. A shared admin does not
erase a category's distinct verification, data, or legal requirements.

## Ownership and implementation rules

1. The future owner named for each category is responsible for its domain
   schema, workflows, permissions, and category-specific policy. Retail and
   Service Admin provide reusable administration for their mapped categories,
   not a reason to duplicate the category's source of truth.
2. Categories use shared Kernel contracts for identity, permissions, consent,
   audit, search, media, notifications, scheduling, and handoffs as required;
   they do not create competing shared services.
3. Keep the service/product split explicit in overlapping categories. A salon
   appointment is not a retail inventory item; a restaurant booking is not a
   grocery listing; a contractor project is not a hardware SKU.
4. Public discovery may expose approved information, but private records,
   external credentials, regulated decisions, and provider-owned systems remain
   with their responsible domain or institution unless a documented,
   authorized integration changes that boundary.
5. Unknown coverage, unverified claims, missing prices, and unavailable
   integrations must be stated rather than inferred or presented as complete.

This taxonomy guides Documents 004–014. Detailed field definitions, workflows,
verification evidence, and handoff contracts must be finalized and tested in
those owning documents before implementation or launch.
