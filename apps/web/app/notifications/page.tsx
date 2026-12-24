export default function NotificationsPage() {
  return (
    <section className="notifications-page" aria-labelledby="notifications-title">
      <header className="notifications-heading">
        <div>
          <p className="eyebrow">Your account activity</p>
          <h1 id="notifications-title">Notifications</h1>
        </div>
      </header>
      <section className="notifications-empty" aria-labelledby="notifications-empty-title" role="status">
        <span className="notifications-empty-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
          </svg>
        </span>
        <h2 id="notifications-empty-title">Your notifications will appear here</h2>
        <p>You’ll see updates about your posts and account here.</p>
      </section>
    </section>
  );
}
