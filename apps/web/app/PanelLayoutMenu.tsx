'use client';

import { useEffect, useRef } from 'react';
import FeedIcon from './FeedIcon';

export default function PanelLayoutMenu({
  side,
  vertical,
  onWidthStep,
  onHeightStep,
  onSideChange,
  onVerticalChange,
}: {
  readonly side: 'left' | 'right';
  readonly vertical: 'top' | 'bottom';
  readonly onWidthStep: (direction: -1 | 1) => void;
  readonly onHeightStep: (direction: -1 | 1) => void;
  readonly onSideChange: (side: 'left' | 'right') => void;
  readonly onVerticalChange: (vertical: 'top' | 'bottom') => void;
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const details = detailsRef.current;
    if (!details) return;
    const closeOutside = (event: globalThis.PointerEvent) => {
      if (!details.contains(event.target as Node)) details.open = false;
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && details.open) details.open = false;
    };
    document.addEventListener('pointerdown', closeOutside);
    details.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      details.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  const close = () => { if (detailsRef.current) detailsRef.current.open = false; };

  return (
    <details className="panel-layout-menu" ref={detailsRef}>
      <summary aria-label="Resize or move panel">Layout</summary>
      <div className="panel-layout-popover" role="group" aria-label="Panel size and position">
        <header><strong>Panel layout</strong><button type="button" aria-label="Close panel layout" onClick={close}><FeedIcon name="close"/></button></header>
        <div><span>Width</span><button type="button" aria-label="Make panel narrower" onClick={() => { onWidthStep(-1); close(); }}>Narrower</button><button type="button" aria-label="Make panel wider" onClick={() => { onWidthStep(1); close(); }}>Wider</button></div>
        <div><span>Height</span><button type="button" aria-label="Make panel shorter" onClick={() => { onHeightStep(-1); close(); }}>Shorter</button><button type="button" aria-label="Make panel taller" onClick={() => { onHeightStep(1); close(); }}>Taller</button></div>
        <div><span>Side</span><button type="button" aria-label={`Move panel to ${side === 'left' ? 'right' : 'left'} side`} onClick={() => { onSideChange(side === 'left' ? 'right' : 'left'); close(); }}>{side === 'left' ? 'Move right' : 'Move left'}</button></div>
        <div><span>Vertical</span><button type="button" aria-label={`Move panel to ${vertical === 'top' ? 'bottom' : 'top'} edge`} onClick={() => { onVerticalChange(vertical === 'top' ? 'bottom' : 'top'); close(); }}>{vertical === 'top' ? 'Move down' : 'Move up'}</button></div>
      </div>
    </details>
  );
}
