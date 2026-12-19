'use client';

import { useEffect, useMemo, useState } from 'react';
import { type BusinessCategoryConfig, BUSINESS_CATEGORY_CONFIGS, getBusinessCategoryConfig } from '../../../../packages/shared-kernel/src/business-category-config/index.ts';
import { DEFAULT_CATEGORIES } from '../../../../packages/shared-kernel/src/category-registry/index.ts';
import Picker from '../Picker';

type Application = { readonly id: string; readonly category: string; readonly subType: string | null; readonly ownership: string | null; readonly answers: Record<string, string>; readonly status: string; readonly documentRefs: readonly string[]; readonly updatedAt: string };

export default function BusinessDashboardPage() {
  const [applications, setApplications] = useState<readonly Application[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [module, setModule] = useState('Overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [categoryRegistry, setCategoryRegistry] = useState(() => DEFAULT_CATEGORIES.map((item) => ({ ...item, config: BUSINESS_CATEGORY_CONFIGS.find((config) => config.categoryId === item.slug)! })));

  useEffect(() => {
    let active = true;
    fetch('/api/business-applications', { cache: 'no-store' }).then(async (response) => {
      if (response.status === 401) { window.location.assign('/login?next=%2Fdashboard'); return null; }
      const result = await response.json() as { applications?: Application[]; error?: string };
      if (!response.ok) throw new Error(result.error ?? 'Your business workspaces could not be loaded.');
      return result.applications ?? [];
    }).then((result) => { if (active && result) { setApplications(result); setSelectedId(result[0]?.id ?? ''); } }).catch((cause) => { if (active) setError(cause instanceof Error ? cause.message : 'Your business workspaces could not be loaded.'); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/registry/categories', { cache: 'no-store' }).then(async (response) => {
      const payload = await response.json() as { categories?: { slug?: string; name?: string; order?: number; config?: BusinessCategoryConfig }[] };
      const items = payload.categories?.filter((item): item is { slug: string; name: string; order: number; config: BusinessCategoryConfig } => typeof item.slug === 'string' && typeof item.name === 'string' && typeof item.order === 'number' && Boolean(item.config && typeof item.config === 'object'));
      if (response.ok && active && items?.length === DEFAULT_CATEGORIES.length) setCategoryRegistry(items.map((item) => ({ ...item, id: item.slug, icon: categoryRegistry.find((original) => original.slug === item.slug)?.icon ?? 'building', hasSubTypes: item.config.subTypes.length > 0, status: 'active' as const })));
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  const application = applications.find((item) => item.id === selectedId);
  const config = useMemo(() => application ? categoryRegistry.find((item) => item.slug === application.category)?.config ?? getBusinessCategoryConfig(application.category) : undefined, [application, categoryRegistry]);
  const categoryName = application ? categoryRegistry.find((item) => item.slug === application.category)?.name ?? application.category : 'Business';

  if (loading) return <section className="business-dashboard-state" role="status">Loading your workspace…</section>;
  if (error) return <section className="business-dashboard-state" role="alert">{error}</section>;
  if (!application || !config) return <section className="business-dashboard-state"><h1>Start your business workspace</h1><p>Register a business to set up its profile and manage its activity.</p><a className="auth-primary" href="/business/register">Register a business</a></section>;

  const completed = [application.answers.businessName, application.answers.publicPhone, application.answers.email, application.answers.town].filter(Boolean).length;
  const percent = Math.round((completed / 4) * 100);
  return <section className="business-dashboard" aria-labelledby="dashboard-title">
    <header className="dashboard-heading"><div><span className="auth-eyebrow">Business workspace</span><h1 id="dashboard-title">{application.answers.businessName}</h1><p>{categoryName}{application.subType ? ` · ${application.subType}` : ''} · {application.answers.town}</p></div><label className="dashboard-business-picker">Business<Picker label="Business workspace" value={selectedId} options={applications.map((item) => ({ value: item.id, label: item.answers.businessName || categoryName || 'Business' }))} onChange={(value) => { setSelectedId(value); setModule('Overview'); }}/></label></header>
    <div className={`dashboard-verification ${application.status === 'approved' ? 'is-approved' : ''}`}><strong>{application.status === 'approved' ? 'Business profile active' : application.status === 'more_information' ? 'More information requested' : application.status === 'pending_review' ? 'Verification in progress' : 'Draft application'}</strong><span>{application.status === 'pending_review' ? 'Your business is hidden from public search while the required documents are reviewed.' : application.status === 'approved' && config.requiresApproval ? 'Your business has passed its verification review.' : application.status === 'approved' ? 'Your profile is listed as an unverified business.' : 'Complete your application to continue.'}</span></div>
    <div className="dashboard-setup"><div><strong>Profile setup</strong><span>{percent}%</span></div><div className="dashboard-progress"><span style={{ width: `${percent}%` }}/></div><p>{completed} of 4 business contact details are complete.</p></div>
    <div className="dashboard-workspace"><nav className="dashboard-modules" aria-label="Business modules">{config.dashboardModules.map((item) => <button type="button" key={item} aria-current={module === item ? 'page' : undefined} onClick={() => setModule(item)}>{item}</button>)}</nav>
    <section className="dashboard-module-panel"><header><span className="auth-eyebrow">{categoryName}</span><h2>{module}</h2></header>{module === 'Overview' ? <div className="dashboard-overview"><h3>Next steps</h3><ol><li>Review your public business name and contact details.</li><li>Keep your verification documents current.</li><li>Share your public profile when it is ready.</li></ol>{application.status === 'approved' && <a href={`/businesses/${application.category}/${encodeURIComponent(application.id)}`}>View public profile</a>}</div> : module === 'Profile' ? <dl className="dashboard-profile-fields">{[['Business name', application.answers.businessName], ['Search tag', application.answers.uniqueTag], ['Phone', application.answers.publicPhone], ['Email', application.answers.email], ['Town', application.answers.town], ['County', application.answers.county], ['Description', application.answers.description]].filter((entry) => Boolean(entry[1])).map(([label, value]) => <div key={String(label)}><dt>{label}</dt><dd>{value}</dd></div>)}</dl> : <div className="dashboard-module-state"><h3>{module}</h3><p>This module is available for your {categoryName.toLowerCase()} workspace. Access depends on your verification status and assigned team permissions.</p>{module === 'Posts' && <a href="/create">Create a post</a>}{module === 'Verification' && <span>{application.documentRefs.length} document(s) attached · {application.status.replaceAll('_', ' ')}</span>}</div>}</section></div>
  </section>;
}
