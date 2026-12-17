# BidhaaLink Users, Personas, and Account Types

## Purpose and status

This document defines the intended user and organization model for BidhaaLink.
It is a product and authorization boundary, not evidence that every account
type, verification process, permission, or workflow is already implemented or
enabled. Access is deny-by-default where identity, authority, consent, or
eligibility cannot be established.

The model follows the [system definition](../SYSTEM_DEFINITION.md), the
[full platform requirements](../bidhaalink/001-platform-definition.md), and
the [Shared Kernel identity and account model](../bidhaalink/002-shared-kernel.md).

## Account and organization concepts

- **Person identity:** one human's BidhaaLink identity and sign-in. A person may
  have multiple permitted roles without creating duplicate personal accounts.
- **Role:** a contextual description of what a person may do. A role is not a
  separate login and does not, by itself, grant access to every related record.
- **Organization:** a business, institution, public agency, nonprofit, or other
  entity with its own public profile, records, and authorized representatives.
- **Membership:** a separately granted relationship between a person and an
  organization. A membership identifies its organization and granted scope;
  it does not merge the person's account with the organization.
- **Permission:** an explicit, limited authorization for an action on a
  resource. Authorization must consider the person, active role, organization,
  resource, jurisdiction where relevant, consent, and current restrictions.
- **Organization mode:** the set of BidhaaLink capabilities explicitly enabled
  for that organization. It is not inferred solely from its size, category,
  staff title, or verification badge.

The same person may be a student, buyer, professional, business owner, creator,
or organization staff member. Switching context changes the role and scope
under which a request is evaluated; it must not expose records belonging to
another person, organization, or domain.

## Persona matrix

| Persona | Goals | Permitted scope (when authorized) | Main journey and boundary |
|---|---|---|---|
| **Individual and community member** — consumer, student, job seeker, patient, farmer, buyer, seller, creator, organizer, or resident | Find and understand relevant services, information, and opportunities; save items; make appropriate connections. | Browse public information; manage their own profile, preferences, content, and favourites; use domain actions only when their role, consent, and eligibility allow them. | Discover in Feed or Directory → review and compare Profiles → save, contact, apply, book, buy, or follow an approved Handoff. A person's role does not grant access to another person's private account or sensitive records. |
| **Professional or independent provider** — freelancer, practitioner, agent, or service provider | Present their own work and reach suitable clients or opportunities. | Manage their own public professional profile and offerings; respond to inquiries routed to them; present credentials only with accurate status and scope. | Create or maintain a profile → complete any required checks → receive a relevant inquiry → respond or proceed through an available booking or service workflow. They do not gain access to another provider's clients, an employer's records, or institutional records by claiming a profession. |
| **Small-business owner or organization administrator** | Make the organization discoverable and, where supported, run practical business workflows. | Manage the organization's public profile and explicitly enabled offerings; administer its own organization memberships; use only the organization's enabled BidhaaLink operations and records. | Establish or claim an organization → complete required ownership or verification steps → configure its profile and permitted workflows → delegate scoped work → manage the resulting organization records. Ownership does not confer access to unrelated organizations or every member's personal account. |
| **Small-business operator (full-operation mode)** — a small shop, salon, restaurant, farm, or other eligible provider | Handle customer-facing work without needing a separate enterprise system. | Use enabled BidhaaLink workflows such as inquiries, bookings, orders, customer records, inventory, and analytics for that organization. Sensitive, financial, or regulated functions require separate authorization and controls. | Configure an offering → receive a booking or order → perform the assigned organization task → update its status and records. “Full-operation” means the explicitly enabled BidhaaLink workflows, not unlimited access or permission to operate regulated services. |
| **Large business or institution (visibility-only mode)** — enterprise, university, hospital, bank, airline, hotel, NGO, or other institution retaining its internal systems | Publish useful public information and provide a safe route to the institution's own services. | Manage approved public profiles, offerings, public updates, and official handoff routes through authorized representatives. Private institutional systems and records remain outside BidhaaLink unless a separately authorized integration is established. | Maintain public information → a person discovers and reviews it → follow an official Handoff for private applications or services. The institution is not required to migrate; BidhaaLink must not collect its credentials or imply access to its internal records. |
| **Public agency and authorized public representative** | Publish accurate public information and help residents find the appropriate public service or record. | An authorized representative may manage approved public content within the agency and jurisdictional scope explicitly assigned to them. Participation, publishing, or resident-feedback permissions require their own eligibility and authorization checks. | Verify representative authority → publish information with its correct public scope → residents discover it or continue through an official service route. A staff title, public profile, or platform account does not establish government authority or confer unrestricted access to resident data. |
| **Organization staff member** — employee or delegate of a business, institution, nonprofit, or public agency | Complete assigned work for the organization without sharing an owner's login. | Access only the organization's records, branches, functions, and data fields covered by an active delegated membership. Customer or applicant data is available only as necessary for an assigned, enabled task. | Accept an authorized membership → act within its displayed scope → complete assigned work → have the action recorded. Membership in one organization grants no access to another organization's tenant, private systems, or the staff member's personal account. |
| **BidhaaLink staff member** — support, moderation, verification, trust and safety, fraud, compliance, operations, or administrator | Resolve an assigned platform case or maintain an authorized platform function safely and audibly. | Use a narrowly scoped internal role and only the information needed for the assigned duty. Sensitive evidence requires a separate purpose-specific grant; privileged roles require stronger authentication and auditable actions. | Receive or claim an authorized case → inspect only necessary information → take or escalate an allowed action → record the decision and its basis. No job title or “super admin” label creates a universal right to browse user, organization, identity, health, financial, or safety records. |

### Persona and role interpretation

The examples above describe contexts, not separate identity silos. For
example, being a patient does not make a hospital's patient records part of a
BidhaaLink profile, and being a student does not provide access to a school's
student information system. Professional credentials, organization authority,
residency, and eligibility must be established through their relevant processes;
they must not be inferred from a self-selected role label.

## Organization operating modes

Modes describe the organization's relationship with BidhaaLink. They do not
alter the one-person-one-account rule or override category-specific controls.

### Visibility-only

Use this mode when an organization retains its own internal service systems.
Authorized organization members may maintain approved public information,
offerings, and handoff routes. BidhaaLink provides discovery and a bridge to the
organization's official service; it does not become that institution's
hospital-management, student-information, banking, government-case, HR, payroll,
ERP, or point-of-sale system.

External credentials and private records stay with the external system. A
deeper integration requires an authorized interface, appropriate agreement and
consent, documented data boundaries, and applicable security and legal review.

### Full-operation (bounded)

Use this mode for an organization that is explicitly approved to use
BidhaaLink-owned workflows, particularly a small business that needs them.
Enabled capabilities may include profile and offering management, inquiries,
bookings, orders, customer records, inventory, or analytics. Each capability
must be enabled and permissioned separately; a mode name is not blanket
authorization.

Records created for one organization remain scoped to that organization.
Payment handling, custody of funds, sensitive records, and regulated services
are not enabled by this mode alone and require their own authorization,
safeguards, and provider arrangements. An organization that has its own systems
does not gain access to them through BidhaaLink.

## Multi-role people and delegated staff membership

1. Authenticate the person once; evaluate each request against the active role,
   resource, organization membership, consent, jurisdiction, and current
   restrictions. Authentication alone is not authorization.
2. Keep organization ownership and staff membership separate from the human
   identity. Do not create shared staff passwords or treat an organization as
   the personal account of its owner.
3. Grant membership for a specific organization and a defined set of
   responsibilities. Where applicable, constrain it further by branch,
   department, category, record type, and action.
4. Allow an authorized organization administrator to delegate only authority
   they are permitted to grant. Membership must be reviewable and revocable;
   consequential changes and access must be auditable.
5. Apply least privilege and separation of duties. A staff member's access to
   organization work does not automatically include personal messages,
   identity documents, unrelated customer data, payout credentials, or another
   staff member's account.
6. Re-check permission when acting on sensitive or consequential resources.
   Missing, stale, unverifiable, expired, suspended, or revoked authorization
   must not silently fall back to broader access.

The exact identity-proofing process, membership approval workflow, grant
durations, and any jurisdiction-specific role definitions remain decisions for
their owning specifications and authorized operators.

## Typical journeys

### Individual discovery and action

1. A person discovers a public listing or post in Feed, Directory, or AI-assisted
   search.
2. They review the public Profile and compare or save relevant information.
3. They choose an available action: contact, follow, apply, book, buy, or
   continue through a clearly identified Handoff.
4. Before a private or sensitive action, the owning domain checks the person's
   identity, role, consent, and eligibility. If authorization is missing, the
   action is denied or routed to the responsible external service.

### Professional or business operation

1. A person creates or claims an organization without creating a second human
   identity.
2. The organization completes applicable ownership, verification, or
   credential checks before making claims that depend on them.
3. Its administrator publishes approved information and enables only the
   organization's permitted workflows.
4. Staff receive scoped memberships. They process only the assigned
   organization inquiries, bookings, orders, or records and cannot cross into
   another tenant.

### Institutional or public-service handoff

1. An authorized representative maintains public information and an official
   route to the institution's service.
2. A person reviews that information on BidhaaLink and follows the identified
   Handoff when the task requires the institution's private system.
3. The external institution authenticates the person and owns its private
   workflow and records. BidhaaLink does not collect external passwords or
   claim the task succeeded unless it has authorized, verifiable evidence.

### Platform support or safety case

1. A staff member receives a case within their assigned function.
2. They inspect only the evidence needed for that case and take an allowed,
   recorded action or escalate it to the authorized specialist.
3. Access to sensitive identity, health, financial, child-safety, or other
   restricted evidence is separately controlled; an unrelated support role
   does not inherit it.

## Prohibited cross-account and cross-organization access

- A person must not read or change another person's private profile fields,
  messages, favourites, identity evidence, or domain records without an
  explicit, valid sharing or authorization basis.
- A user's personal account must not be treated as an organization's account.
  An organization administrator may manage assigned organization resources but
  may not impersonate a member or access their unrelated personal account.
- A staff membership for Organization A must not authorize access to
  Organization B, even when both organizations share an owner, brand, category,
  or service provider.
- A role in one sector must not grant access to another sector's private
  records. Shared sign-in is not shared data access; each domain owns its
  authorization and data-access policy.
- Visibility-only access must not expose private institutional records or
  internal systems. An approved handoff does not authorize credential
  collection, record copying, or an implied integration.
- Public-agency affiliation must not bypass jurisdiction, role, publication,
  or resident-eligibility checks.
- BidhaaLink staff must not have universal access by default. Support,
  moderation, verification, fraud, and administration are separate scopes;
  sensitive evidence is not exposed merely because a staff member works for
  BidhaaLink.
- No account mode, role label, verification badge, or successful authentication
  may be used as evidence of licensing, legal authority, professional
  qualification, or permission to perform an otherwise restricted service.

## Source alignment

The source definition identifies consumers, students, job seekers, patients,
farmers, buyers, sellers, freelancers, professionals, creators, organizers,
service providers, businesses, enterprises, universities, hospitals, banks,
NGOs, public institutions, and authorized platform staff. This document maps
those contexts into the matrix above while keeping human identity,
organization membership, and authorization distinct. Detailed identity and
authorization contracts remain in the [Shared Kernel specification](../bidhaalink/002-shared-kernel.md).
