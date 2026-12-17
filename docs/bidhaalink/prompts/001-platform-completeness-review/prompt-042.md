# Supplemental prompt 042 — UNIFIED SUPPORT INBOX & TICKETING

> Original source prompt number: 142. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

text
Build the Unified Support Inbox and Ticketing System.
GOES IN: /kernel/platform-admin/support
PURPOSE: A single dashboard where support agents can view, reply to, and manage queries from all channels
(In-app, Email, WhatsApp, Social Media).
DELIVERABLES:
1. PRISMA MODELS
• SupportTicket: id, userId, channel (in_app, email, whatsapp, sms, x_twitter), subject, status (open, pending,
resolved, closed), priority (low, medium, high, urgent), assignedTo (employeeId), tier (1, 2, 3, 4), createdAt,
updatedAt, resolvedAt
• TicketMessage: id, ticketId, senderType (user, agent, system), message, attachments[], createdAt
• CannedResponse: id, title, content, category, language, createdBy
• SupportTeam: id, name (e.g., "Tier 1", "Verification", "Legal"), managerId
2. THE UNIFIED INBOX UI (Agent View)
• **Left Sidebar:** List of all tickets (filtered by assigned, unassigned, priority).
• **Center:** The conversation thread (shows the user's name, channel icon).
• **Right Sidebar (Context):**
• User details (Account age, Time-Bank balance, Verification status).
• Quick actions ([View Profile], [Reset Password], [Top Up Time-Bank]).
• Ticket properties (Change priority, change tier, assign to another team).
3. OMNI-CHANNEL INTEGRATION

• **In-App:** Built-in chat.
• **Email:** Integrate with SendGrid/Postmark. Email replies thread into the ticket.
• **WhatsApp/SMS:** Integrate via Twilio/Meta API. Agents reply from the dashboard.
• **Social Media:** Integrate X (Twitter) and Facebook DMs. If a user tweets "@PlatformHelp my app is broken," it
creates a ticket automatically.
4. CANNED RESPONSES & MACROS
• Agents can insert a saved response with a slash command (e.g., typing `/topup` inserts: "To top up your Time-Bank,
go to Profile -> Visibility -> Top Up.").
• Macros: One-click actions (e.g., `/refund` refunds the money, closes the ticket, and sends a message).
5. SLA TIMERS & AUTOMATION
• Every ticket has a countdown timer based on its Tier.
• If an SLA is breached (e.g., 15 mins for Tier 1), the system automatically notifies the Team Lead and escalates the
priority.
6. TESTS
• Unit: Ticket creation from all channels.
• Integration: Replying to a WhatsApp message from the dashboard sends it to the user's phone.
• E2E: Full lifecycle of a ticket from Open -> Assigned -> Replied -> Resolved.
CONFIRMATION:
Report files, UI, integrations, tests, KPIs.


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.
