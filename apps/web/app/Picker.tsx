'use client';

import { useEffect, useRef } from 'react';

export interface PickerOption {
  readonly value: string;
  readonly label: string;
}

export default function Picker({ label, value, options, onChange, triggerLabel, showPopoverHeading = true }: {
  readonly label: string;
  readonly value: string;
  readonly options: readonly PickerOption[];
  readonly onChange: (value: string) => void;
  readonly triggerLabel?: string;
  readonly showPopoverHeading?: boolean;
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const selected = options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    const details = detailsRef.current;
    if (!details) return;
    const closeOutside = (event: PointerEvent) => {
      if (!details.contains(event.target as Node)) details.open = false;
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !details.open) return;
      details.open = false;
      details.querySelector('summary')?.focus();
    };
    document.addEventListener('pointerdown', closeOutside);
    details.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      details.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  return (
    <details className="shared-picker" ref={detailsRef}>
      <summary aria-label={`${label}: ${selected?.label ?? ''}`} aria-haspopup="listbox">
        <span>{triggerLabel ?? selected?.label ?? 'Choose'}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>
      </summary>
      <div className="shared-picker-options">
        {showPopoverHeading && <header><strong>{label}</strong><button type="button" aria-label={`Close ${label} options`} onClick={() => { if (detailsRef.current) detailsRef.current.open = false; }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></header>}
        <div className="shared-picker-option-list" role="listbox" aria-label={label}>{options.map((option) => (
          <button type="button" role="option" aria-selected={value === option.value} key={option.value} onClick={() => {
            onChange(option.value);
            if (detailsRef.current) detailsRef.current.open = false;
          }}>
            <span>{option.label}</span>
            {value === option.value && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>}
          </button>
        ))}</div>
      </div>
    </details>
  );
}
