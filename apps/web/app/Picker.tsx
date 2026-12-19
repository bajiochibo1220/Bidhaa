'use client';

import { useRef } from 'react';

export interface PickerOption {
  readonly value: string;
  readonly label: string;
}

export default function Picker({ label, value, options, onChange }: {
  readonly label: string;
  readonly value: string;
  readonly options: readonly PickerOption[];
  readonly onChange: (value: string) => void;
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const selected = options.find((option) => option.value === value) ?? options[0];

  return (
    <details className="shared-picker" ref={detailsRef}>
      <summary aria-label={`${label}: ${selected?.label ?? ''}`} aria-haspopup="listbox">
        <span>{selected?.label ?? 'Choose'}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>
      </summary>
      <div className="shared-picker-options" role="listbox" aria-label={label}>
        {options.map((option) => (
          <button type="button" role="option" aria-selected={value === option.value} key={option.value} onClick={() => {
            onChange(option.value);
            if (detailsRef.current) detailsRef.current.open = false;
          }}>
            <span>{option.label}</span>
            {value === option.value && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>}
          </button>
        ))}
      </div>
    </details>
  );
}
