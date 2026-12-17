'use client';

import { useState, type ReactNode } from 'react';

export interface HandoffLinkProps {
  readonly title: string;
  readonly description: string;
  readonly icon?: string;
  readonly href: string;
  readonly institutionName: string;
  readonly disclaimerRequired?: boolean;
  readonly children?: ReactNode;
}

export function HandoffDisclaimerModal({ institutionName, platformName = 'BidhaaLink', onAccept, onCancel }: {
  readonly institutionName: string;
  readonly platformName?: string;
  readonly onAccept: () => void;
  readonly onCancel: () => void;
}) {
  const [accepted, setAccepted] = useState(false);
  return (
    <div className="handoff-modal-backdrop" role="presentation">
      <section className="handoff-modal" role="dialog" aria-modal="true" aria-labelledby="handoff-disclaimer-title">
        <h2 id="handoff-disclaimer-title">Leave {platformName}?</h2>
        <p>You are being redirected to {institutionName}&apos;s own system. {platformName} does not manage, store, or process your data on that system. Your data is subject to {institutionName}&apos;s privacy policy and terms. You will now leave {platformName}.</p>
        <label className="handoff-consent"><input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} /> I understand and accept.</label>
        <div className="handoff-modal-actions">
          <button type="button" onClick={onCancel}>Cancel</button>
          <button type="button" onClick={onAccept} disabled={!accepted}>Accept and continue</button>
        </div>
      </section>
    </div>
  );
}

export function HandoffLink({ title, description, icon, href, institutionName, disclaimerRequired = false }: HandoffLinkProps) {
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const activate = () => {
    if (disclaimerRequired) setDisclaimerOpen(true);
    else window.open(href, '_blank', 'noopener,noreferrer');
  };
  return (
    <>
      <button className="handoff-link" type="button" onClick={activate}>
        <span aria-hidden="true">{icon ?? '↗'}</span>
        <span><strong>{title}</strong><small>{description}</small></span>
      </button>
      {disclaimerOpen && (
        <HandoffDisclaimerModal
          institutionName={institutionName}
          onCancel={() => setDisclaimerOpen(false)}
          onAccept={() => {
            setDisclaimerOpen(false);
            window.open(href, '_blank', 'noopener,noreferrer');
          }}
        />
      )}
    </>
  );
}

export function HandoffGroup({ title, children }: { readonly title: string; readonly children: ReactNode }) {
  return <section className="handoff-group"><h2>{title}</h2><div>{children}</div></section>;
}

export function HandoffCard(props: HandoffLinkProps) {
  return <article className="handoff-card"><HandoffLink {...props} /></article>;
}
