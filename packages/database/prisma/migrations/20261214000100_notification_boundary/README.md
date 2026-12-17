# Prompt 031 - Notification Boundary

Creates the Prompt 031 notification persistence boundary:

- `Notification` with category-specific type validation, priority, icon, metadata, read state, and timestamps
- `NotificationPreference` with channel, enabled state, quiet hours, and daily/weekly digest mode
- `NotificationDelivery` with queued/sent/delivered/failed/opened status tracking and provider timestamps

This migration is data-only. External FCM/APNs, SMS, email, WhatsApp, and voice providers remain unconfigured and no live-provider integration is enabled.
