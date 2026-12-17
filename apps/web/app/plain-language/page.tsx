export default function PlainLanguagePage() {
  return (
    <section className="plain-language-page" aria-labelledby="plain-language-title">
      <header className="plain-language-heading">
        <p className="eyebrow">Accessibility</p>
        <h1 id="plain-language-title">Plain-language explanations</h1>
        <p>AI translations and explanations are optional. The original source stays available and authoritative.</p>
      </header>

      <div className="plain-language-grid">
        <section className="plain-language-card" aria-labelledby="plain-language-source-title">
          <h2 id="plain-language-source-title">Original source</h2>
          <p className="plain-language-status">Illustrative sample — not an institutional notice</p>
          <blockquote>
            <p>This sample text shows where an institution’s original wording would appear unchanged.</p>
          </blockquote>
          <p className="plain-language-status">Source version: sample · No real source is connected</p>
        </section>

        <section className="plain-language-card" aria-labelledby="plain-language-explanation-title">
          <h2 id="plain-language-explanation-title">AI-assisted explanation</h2>
          <p className="plain-language-provider-status" role="status">
            Unavailable: no authorized AI provider is configured.
          </p>
          <p>The original source remains visible. No explanation or translation has been generated or reviewed.</p>
          <p>Any generated output must cite exact source text and pass a safety evaluation before it can be shown.</p>
          <p className="plain-language-disclosure">
            An explanation would be separate from the official wording. High-impact content requires qualified human review.
          </p>
        </section>
      </div>
    </section>
  );
}
