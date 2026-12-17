# BidhaaLink Platform Journeys

## Purpose and status

This document describes intended user journeys across BidhaaLink's six
user-facing zones and the boundary between BidhaaLink workflows and external
institutional systems. It is a product-level flow description, not evidence
that a route, provider integration, payment, application, or booking is
implemented or available.

The platform's intended identity and zones are defined in the
[system definition](../SYSTEM_DEFINITION.md). Account and organization
permissions follow [Users and Account Types](USERS_AND_ACCOUNT_TYPES.md).
Detailed source requirements are in the
[full platform definition](../bidhaalink/001-platform-definition.md) and
[cross-platform amendments](../bidhaalink/001-platform-amendments.md).

## User-facing zones

| Zone | Role in a journey |
|---|---|
| **Feed** | Social-first entry point. Posts can lead to relevant listings, profiles, opportunities, or supported actions. |
| **Directory** | Search, browse, filter, and compare available public listings by category and location. Search results must not imply complete coverage without evidence. |
| **Profile** | Present public information, offerings, requirements, and permitted next steps for a person, business, institution, or public agency. |
| **AI** | Help people find, compare, understand, and navigate information. Distinguish retrieved facts from generated explanation; do not make unsupported or consequential decisions. |
| **Favourites** | Preserve items a person chooses to revisit and provide a route back to their current public profile or available action. |
| **Handoffs** | Provide a clearly described route to an external institution's own system, with the institution's responsibility and exact return-to-context path made clear. |

These are user-facing zones, not separate accounts or guarantees of backend
capability. Sector workflows remain bounded by their owning domain and the
person's authorization.

## Journey lifecycle

Each journey below defines its **entry**, **action**, **success**, **failure**,
and **return path**. A success is reported only when BidhaaLink or an authorized
provider has evidence for that exact state. An off-platform outcome is not
assumed from opening a link or initiating an action.

| Journey | Entry | Action | Success | Failure or incomplete result | Return path |
|---|---|---|---|---|---|
| **Search → compare → contact** | Enter from Feed, Directory, or a contextual AI request. | Search and filter public listings; compare the information actually available; open a Profile and use an enabled contact route. | Show the selected listing and an inquiry/contact acknowledgement only when the receiving service confirms it. A response from the provider is not guaranteed. | No matching listing, incomplete or stale information, unavailable contact method, or denied action is shown as such; do not fabricate coverage or delivery. | Return to the same results and filters, or to the Profile, so the person can revise the search or choose another listing. |
| **Application** | Open an opportunity from Feed, Directory, AI, or its Profile. | Review eligibility and requirements, then use an explicitly available application workflow or follow the institution's official application Handoff. | A submission receipt is shown only when the responsible application system confirms receipt. Receipt does not mean acceptance, qualification, or approval. | Missing requirements, expired opportunity, unavailable route, or failed submission is disclosed. Do not claim an external application was submitted without confirmation. | Return to the opportunity Profile and its requirements; preserve the user's BidhaaLink context without claiming progress in the external system. |
| **Booking** | Open a provider, service, or event Profile from Feed, Directory, search, or Favourites. | Choose an available service or time and submit through an enabled BidhaaLink booking flow, or follow the provider's official Handoff when booking remains external. | Mark a booking confirmed only after the responsible provider or booking system confirms it. If awaiting provider response, label it pending. | Unavailable time, provider rejection, missing information, authorization failure, or external route failure is reported without a false confirmation. | Return to the service Profile, available choices, or the user's BidhaaLink booking context; allow an alternative choice where supported. |
| **Purchase** | Open a product, offering, or event item from Feed, Directory, Profile, or a quote. | Review seller, item, price, applicable fees, and terms; proceed through an authorized BidhaaLink checkout if available, otherwise follow the seller's official route. | Report order acceptance and payment status separately, using confirmation from the responsible system. Payment initiation is not proof of settlement or fulfillment. | Stock or price changes, declined or uncertain payment, missing authorization, or unavailable checkout is clearly reported. Do not present an uncertain payment as paid or silently claim an order exists. | Return to the item or cart/quote context with the known status; provide a safe retry or seller contact route when available. |
| **Cross-category quote** | Start with a need or anchor context, such as a course, event, property, farm, or service, then select related requirements. | Assemble relevant providers or items across categories; display available prices, fees, exclusions, unknowns, and quote status; request a quote or proceed to an eligible checkout only when supported. | Show an itemized quote with its provider, scope, timestamp, and status. A single combined payment or confirmation is available only if every relevant provider, integration, and authorization supports it. A quote is not acceptance, payment settlement, or fulfillment. | Missing providers, incomplete prices, incompatible terms, expired offers, or partial responses are identified. Do not invent totals or imply that an unavailable provider accepted the bundle. | Preserve the quote/anchor and its item statuses so the person can revise, remove an item, contact a provider, or resume later. |
| **AI-assisted discovery** | Ask AI from the AI zone or from a relevant Feed, Directory, or Profile context. | Use the request to search authorized information, compare supported attributes, or explain source material in plain language. | Return relevant results or explanation with a clear distinction between sourced records and generated content; the person chooses the next action. | If sources are unavailable, ambiguous, or insufficient, say so and avoid an unsupported answer or high-stakes recommendation. | Return to the original question, show the related source Profile or Directory results, or let the person refine the request. |
| **Save and revisit** | Choose Save/Favourite on a public post, listing, Profile, opportunity, or quote. | Save the item to the person's own Favourites, subject to the feature's account and availability requirements. | Confirm it is saved only when the save operation succeeds; retain a route to the current item. | If authentication, storage, or synchronization fails, state that it was not saved or that status is uncertain. | Open Favourites and return to the saved item's current Profile or available workflow; if the item is no longer available, explain that rather than reproducing stale status as current. |
| **Institutional Handoff** | Select a labelled, approved Handoff on an institution or agency Profile. | Show the destination and any required disclaimer; on user confirmation, open the institution's own service. Do not ask for or forward the institution's credentials. | Confirm only that the destination was opened when that can be observed. The institution owns authentication, private records, and completion of its workflow. | If the link is missing, invalid, blocked, or cannot be opened, explain the issue and keep the user on BidhaaLink. Do not imply access to or completion within the institution's system. | On return, restore the exact prior BidhaaLink place using saved context. If exact restoration cannot be completed, provide a clear route back without claiming external progress. |

## What stays on BidhaaLink and what is handed off

### BidhaaLink-owned information and workflows

Subject to the relevant domain, consent, and retention rules, BidhaaLink may
manage information needed for its own service: person and organization
profiles, public listings, user-generated content, the person's favourites,
BidhaaLink messages or submissions, and records from its own enabled
small-business workflows. These records remain scoped to their person,
organization, and domain permissions.

For a BidhaaLink-owned booking, order, or quote workflow, the platform may
record its own request and the status reported by the responsible provider or
payment service. It must distinguish requested, pending, accepted, declined,
payment initiated, payment confirmed, and fulfilled states where those states
are supported. Do not collect raw card security codes or claim a provider's
settlement or fulfillment without evidence.

### External institution-owned information and workflows

The external institution remains responsible for its own credentials,
authentication, private applications, and internal records. Examples include
eCitizen credentials and application records; school logins, grades, exams,
and student records; hospital patient records; bank accounts and banking
transactions; and private government service records.

BidhaaLink may show approved public information and a labelled route to an
official institutional service. It must not collect external passwords, claim
to have read or changed external records, or assume a task succeeded merely
because a user followed a Handoff. A deeper integration requires a formal
agreement, authorized interface, appropriate consent, documented data
boundaries, and applicable security and legal review.

## Boundary and trust rules

- Public profiles and directory records are not proof that information is
  complete, current, endorsed, or legally verified.
- Authentication does not grant authorization to every domain, organization,
  or private record. The owning service must check role, scope, consent,
  eligibility, and current restrictions.
- Handoffs must identify the external destination and preserve a return path;
  they do not merge identities, credentials, or data stores.
- AI output, quote totals, user reviews, payment initiation, and link-opening
  events must not be represented as authoritative evidence of a separate
  provider's decision or performance.
- Regulated or sensitive workflows remain unavailable unless their owning
  specification, provider arrangements, safeguards, and authorization are in
  place.

This document defines intended flows. It does not assert that any provider
link, payment capability, external integration, or sector workflow is currently
live.
