'use client';

import { useEffect, useState } from 'react';
import { ICON_REGISTRY, WORD_NAV_ITEMS } from '../../../../packages/ui/src/icons/index';

const themes = ['light', 'dark', 'auto'] as const;

type Theme = (typeof themes)[number];

export default function DesignSystemPage() {
  const [theme, setTheme] = useState<Theme>('light');
  const [rtl, setRtl] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem('bidhaalink-theme');
    if (saved === 'dark' || saved === 'auto' || saved === 'light') setTheme(saved);
  }, []);

  useEffect(() => {
    window.localStorage.setItem('bidhaalink-theme', theme);
    const resolved = theme === 'auto'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : theme;
    document.documentElement.dataset.theme = resolved;
  }, [theme]);

  return (
    <section className="design-system-page" dir={rtl ? 'rtl' : 'ltr'} aria-labelledby="design-title">
      <header className="design-heading">
        <div><p className="eyebrow">Shared Kernel</p><h1 id="design-title">Design System</h1></div>
        <div className="theme-controls" role="group" aria-label="Theme and direction">
          {themes.map((option) => <button type="button" key={option} aria-pressed={theme === option} onClick={() => setTheme(option)}>{option}</button>)}
          <button type="button" aria-pressed={rtl} onClick={() => setRtl((value) => !value)}>{rtl ? 'LTR' : 'RTL'}</button>
        </div>
      </header>

      <p className="provider-note" role="note">Local design-system showcase. No external font or visual-provider configuration is required.</p>

      <section className="design-section" aria-labelledby="colors-title">
        <h2 id="colors-title">Colors</h2>
        <div className="swatch-grid">
          {[
            ['Primary', '#0A6EBD'], ['Secondary', '#0F766E'], ['Success', '#16A34A'],
            ['Warning', '#F59E0B'], ['Danger', '#DC2626'], ['Surface', '#FFFFFF'],
          ].map(([name, value]) => <div className="swatch" key={name}><span style={{ background: value }} /><strong>{name}</strong><small>{value}</small></div>)}
        </div>
      </section>

      <section className="design-section" aria-labelledby="type-title">
        <h2 id="type-title">Typography</h2>
        <p className="type-h1">H1 Heading 1 · 56px</p>
        <p className="type-h2">H2 Heading 2 · 40px</p>
        <p className="type-body">Body · 16px · Inter, system UI, Noto Sans</p>
      </section>

      <section className="design-section" aria-labelledby="components-title">
        <h2 id="components-title">Components</h2>
        <div className="component-showcase">
          <div><h3>Buttons</h3><div className="button-row"><button type="button">Primary</button><button type="button" className="secondary">Secondary</button><button type="button" className="outline">Outline</button><button type="button" className="danger">Danger</button><button type="button" className="emergency">Emergency</button></div></div>
          <div><h3>Inputs</h3><label>Text<input defaultValue="BidhaaLink" /></label><label>Textarea<textarea defaultValue="Accessible text" /></label><label>Select<select><option>Primary option</option></select></label></div>
          <div><h3>Selection</h3><label><input type="checkbox" defaultChecked /> Checkbox</label><label><input type="radio" name="radio" defaultChecked /> Radio</label><label className="switch-label"><input type="checkbox" defaultChecked /> Switch</label><input type="range" aria-label="Slider" /></div>
          <div><h3>Feedback</h3><span className="badge">Default</span><span className="badge success">Success</span><span className="badge warning">Warning</span><span className="badge danger">Danger</span><div className="alert" role="status">Alert with a screen-reader label.</div><div className="progress-demo"><span /></div></div>
          <div><h3>Cards</h3><article className="showcase-card default">Default card</article><article className="showcase-card elevated">Elevated card</article></div>
          <div><h3>Navigation</h3><nav className="showcase-tabs" aria-label="Showcase tabs"><button type="button" aria-selected="true">Tabs</button><button type="button">Accordion</button><button type="button">Breadcrumb</button></nav><p><span className="chip">Chip</span> <span className="divider" /> <span>Divider</span></p></div>
          <div><h3>Overlay</h3><button type="button" aria-haspopup="dialog">Dialog</button><button type="button" aria-haspopup="menu">Sheet / Drawer / Popover / Tooltip</button></div>
          <div><h3>States</h3><div className="skeleton" /> <div className="spinner" aria-label="Loading" role="status" /><p className="empty-state">Empty state</p><p className="error-state" role="alert">Error state</p></div>
        </div>
      </section>

      <section className="design-section icon-showcase-section" aria-labelledby="icons-title">
        <h2 id="icons-title">Icons</h2>
        <p className="provider-note" role="note">Source-bounded icon registry. No Lucide package or external icon provider is configured.</p>
        {(['social', 'communication', 'commerce', 'status', 'navigation', 'favourites'] as const).map((category) => (
          <div className="icon-category" key={category}>
            <h3>{category.charAt(0).toUpperCase() + category.slice(1)}</h3>
            <div className="icon-grid">
              {ICON_REGISTRY.filter((entry) => entry.category === category).map((entry) => (
                <div className={`icon-demo icon-${entry.category}`} key={entry.key}>
                  <span className="icon-glyph" aria-hidden="true" title={entry.componentName}>{entry.label.charAt(0)}</span>
                  <span className="icon-label">{entry.label}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="word-nav-showcase" aria-labelledby="word-nav-title">
          <h3 id="word-nav-title">Words (no icons)</h3>
          <nav aria-label="Word-only navigation">
            {WORD_NAV_ITEMS.map((label) => <button type="button" className="word-nav-item" key={label}>{label}</button>)}
          </nav>
        </div>
        <div className="icon-viewport-demo">
          <div><h3>Phone</h3><p><span>24px social</span><span>28px commerce</span><span>24px + 10px label</span></p></div>
          <div><h3>Desktop</h3><p><span>20px sidebar / cards</span><span>18px toolbar + tooltip</span></p></div>
        </div>
      </section>

      <section className="design-section" aria-labelledby="spacing-title">
        <h2 id="spacing-title">Spacing</h2>
        <div className="spacing-row"><span style={{ width: 4 }} /><span style={{ width: 8 }} /><span style={{ width: 16 }} /><span style={{ width: 24 }} /><span style={{ width: 32 }} /><span style={{ width: 48 }} /><span style={{ width: 64 }} /></div>
      </section>

      <section className="design-section" aria-labelledby="kpi-title">
        <h2 id="kpi-title">Acceptance KPIs</h2>
        <dl className="kpi-grid"><div><dt>Lighthouse accessibility</dt><dd>≥ 95 target</dd></div><div><dt>Contrast AA</dt><dd>100% target</dd></div><div><dt>Component reuse</dt><dd>100% target</dd></div><div><dt>Dark mode toggle</dt><dd>≤ 100ms target</dd></div></dl>
        <p>Live Lighthouse, contrast, reuse, and toggle telemetry is unresolved until automated audits run.</p>
      </section>

      <section className="design-section" aria-labelledby="motion-title">
        <h2 id="motion-title">Motion</h2>
        <p>fadeIn · slideUp · slideDown · slideLeft · slideRight · scaleIn · stagger · hover · tap · pageTransition</p>
      </section>
    </section>
  );
}
