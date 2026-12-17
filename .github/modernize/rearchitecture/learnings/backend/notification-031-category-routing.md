# Notification 031 Category Routing

Prompt 031 category subtypes stay in the Shared Kernel notification type boundary while category remains a separate persisted field.

## What Happened
Prompt 031 added runtime subtype/category validation, priority/channel validation, quiet-hours deferral, digest mode validation, and delivery transition guards to the existing NotificationStore.

## Takeaway
Use category for the 11 notification groups and accept both legacy category types and exact subtype values only when the subtype belongs to the category. Critical notifications bypass quiet hours; medium/low notifications require opt-in. Voice delivery is limited to critical notifications.

## History
- 2026-12-14 (BidhaaLink/prompt031): established category-subtype and routing boundaries.
