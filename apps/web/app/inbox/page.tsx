export default function InboxPage() {
  return (
    <section className="inbox-page" aria-labelledby="inbox-title">
      <header className="inbox-heading">
        <p className="eyebrow">Your conversations</p>
        <h1 id="inbox-title">Messages</h1>
        <p>Keep conversations with people and businesses together.</p>
      </header>
      <div className="inbox-empty" role="status">
        <span className="inbox-empty-icon" aria-hidden="true">▤</span>
        <h2>Your inbox is ready</h2>
        <p>Messages will appear here when secure sign-in and the inbox service are connected.</p>
        <a href="/">Return to the community feed</a>
      </div>
    </section>
  );
}
