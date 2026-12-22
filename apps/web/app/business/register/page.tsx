'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { type BusinessCategoryConfig, BUSINESS_CATEGORY_CONFIGS, getBusinessCategoryConfig } from '../../../../../packages/shared-kernel/src/business-category-config/index.ts';
import { DEFAULT_CATEGORIES } from '../../../../../packages/shared-kernel/src/category-registry/index.ts';
import Picker, { type PickerOption } from '../../Picker';

const categoryOrder = [...DEFAULT_CATEGORIES].sort((a, b) => a.order - b.order);
const categories: readonly PickerOption[] = categoryOrder.map(({ slug, name }) => ({ value: slug, label: name }));
type RegistrationCategory = { readonly slug: string; readonly name: string; readonly order: number; readonly config: BusinessCategoryConfig };

type BusinessDetails = { businessName: string; uniqueTag: string; publicPhone: string; whatsapp: string; email: string; county: string; town: string; address: string; description: string; tagline: string; mission: string; vision: string; [key: string]: string };
type Application = { readonly id: string; readonly status: string; readonly category: string; readonly subType: string | null; readonly ownership: string | null; readonly answers: Record<string, string>; readonly documentRefs: readonly string[] };

const blankDetails: BusinessDetails = { businessName: '', uniqueTag: '', publicPhone: '', whatsapp: '', email: '', county: '', town: '', address: '', description: '', tagline: '', mission: '', vision: '' };

export default function BusinessRegistrationPage() {
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState('health');
  const [subType, setSubType] = useState(getBusinessCategoryConfig('health')?.subTypes[0] ?? '');
  const [ownership, setOwnership] = useState(getBusinessCategoryConfig('health')?.ownershipOptions[0] ?? '');
  const [details, setDetails] = useState<BusinessDetails>(blankDetails);
  const [extras, setExtras] = useState<Record<string, string>>({});
  const [documentRefs, setDocumentRefs] = useState<Record<string, string>>({});
  const [applicationId, setApplicationId] = useState('');
  const [signedIn, setSignedIn] = useState(false);
  const [success, setSuccess] = useState<Application | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [registrationCategories, setRegistrationCategories] = useState<readonly RegistrationCategory[]>(() => categoryOrder.map((item) => ({ ...item, config: BUSINESS_CATEGORY_CONFIGS.find((config) => config.categoryId === item.slug)! })));
  const config = useMemo(() => registrationCategories.find((item) => item.slug === category)?.config ?? getBusinessCategoryConfig(category)!, [category, registrationCategories]);
  const runtimeCategoryOptions: readonly PickerOption[] = registrationCategories.map(({ slug, name }) => ({ value: slug, label: name }));
  const subtypeOptions: readonly PickerOption[] = config.subTypes.map((name) => ({ value: name, label: name }));
  const ownershipOptions: readonly PickerOption[] = config.ownershipOptions.map((name) => ({ value: name, label: name }));

  useEffect(() => {
    if (subType && !config.subTypes.includes(subType)) setSubType(config.subTypes[0] ?? '');
    if (ownership && !config.ownershipOptions.includes(ownership)) setOwnership(config.ownershipOptions[0] ?? '');
  }, [config, ownership, subType]);

  useEffect(() => {
    let active = true;
    fetch('/api/business-applications', { cache: 'no-store' }).then(async (response) => {
      if (response.status === 401) { if (active) setSignedIn(false); return null; }
      const data = await response.json() as { applications?: Application[] };
      if (response.ok && active) {
        setSignedIn(true);
        const draft = data.applications?.find((application) => ['draft', 'more_information'].includes(application.status));
        if (draft) {
          setApplicationId(draft.id); setCategory(draft.category); setSubType(draft.subType ?? ''); setOwnership(draft.ownership ?? '');
          setDetails({ ...blankDetails, ...draft.answers }); setDocumentRefs(Object.fromEntries(draft.documentRefs.map((reference, index) => [`document-${index}`, reference])));
        }
      }
    }).catch(() => { if (active) setMessage('Your saved application could not be loaded.'); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/registry/categories', { cache: 'no-store' }).then(async (response) => {
      const payload = await response.json() as { categories?: { slug?: string; name?: string; order?: number; config?: BusinessCategoryConfig }[] };
      if (response.ok && Array.isArray(payload.categories)) {
        const loaded = payload.categories.filter((item): item is { slug: string; name: string; order: number; config: BusinessCategoryConfig } => typeof item.slug === 'string' && typeof item.name === 'string' && typeof item.order === 'number' && item.config !== undefined && typeof item.config === 'object').map((item) => ({ slug: item.slug, name: item.name, order: item.order, config: item.config }));
        if (active && loaded.length === categoryOrder.length) setRegistrationCategories(loaded);
      }
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  function updateDetail(key: string, value: string) {
    setDetails((current) => ({ ...current, [key]: value, ...(key === 'businessName' && !current.uniqueTag ? { uniqueTag: value.toLowerCase().trim().replace(/[^a-z0-9]+/gu, '-').replace(/^-|-$/gu, '') } : {}) }));
  }

  async function persist(submit = false): Promise<boolean> {
    setBusy(true); setMessage('');
    try {
      const answers = { ...details, ...Object.fromEntries(config.extraRegistrationFields.map((field) => [field, extras[field] ?? ''])) };
      const response = await fetch('/api/business-applications', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: applicationId || undefined, category, subType: subType || undefined, ownership: ownership || undefined, answers, documentRefs: Object.values(documentRefs), submit }) });
      const data = await response.json() as { application?: Application; error?: string };
      if (response.status === 401) { window.location.assign(`/login?next=${encodeURIComponent('/business/register')}`); return false; }
      if (!response.ok || !data.application) throw new Error(data.error ?? 'Your application could not be saved.');
      setApplicationId(data.application.id);
      if (submit) setSuccess(data.application);
      else setMessage('Draft saved. You can come back to it later.');
      return true;
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Your application could not be saved.'); return false; }
    finally { setBusy(false); }
  }

  async function uploadDocument(label: string, file: File | undefined) {
    if (!file) return;
    setBusy(true); setMessage('');
    try {
      const signedResponse = await fetch('/api/business-applications/documents/sign', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ contentType: file.type, size: file.size }) });
      const signed = await signedResponse.json() as { uploadUrl?: string; apiKey?: string; signature?: string; resourceType?: string; publicId?: string; parameters?: Record<string, string>; error?: string };
      if (!signedResponse.ok || !signed.uploadUrl || !signed.parameters || !signed.resourceType || !signed.publicId) throw new Error(signed.error ?? 'Private document storage is unavailable.');
      const form = new FormData(); form.set('file', file); form.set('api_key', signed.apiKey!); form.set('signature', signed.signature!);
      for (const [key, value] of Object.entries(signed.parameters)) form.set(key, value);
      const uploadResponse = await fetch(signed.uploadUrl, { method: 'POST', body: form });
      const upload = await uploadResponse.json() as { public_id?: string; error?: { message?: string } };
      if (!uploadResponse.ok || upload.public_id !== signed.publicId) throw new Error(upload.error?.message ?? 'This file could not be uploaded securely.');
      const confirmResponse = await fetch('/api/business-applications/documents/confirm', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ publicId: upload.public_id, resourceType: signed.resourceType }) });
      const confirmed = await confirmResponse.json() as { documentRef?: string; error?: string };
      if (!confirmResponse.ok || !confirmed.documentRef) throw new Error(confirmed.error ?? 'This file could not be verified.');
      setDocumentRefs((current) => ({ ...current, [label]: confirmed.documentRef! }));
      setMessage(`${label} uploaded securely.`);
    } catch (error) { setMessage(error instanceof Error ? error.message : 'This file could not be uploaded.'); }
    finally { setBusy(false); }
  }

  if (!signedIn) return <section className="business-wizard"><span className="auth-eyebrow">Businesses</span><h1>Register your business</h1><p>Business applications are saved to an owner account. Create your short customer account first, then continue to the category-specific application.</p><div className="business-registration-options"><a className="auth-primary" href="/register/customer?next=%2Fbusiness%2Fregister">Create an owner account</a><a href="/login?next=%2Fbusiness%2Fregister">Already have an account? Sign in</a></div></section>;
  if (success) return <section className="business-wizard"><span className="auth-eyebrow">Application received</span><h1>Business registered</h1><p>{success.status === 'pending_review' ? 'Your details are saved and awaiting verification.' : 'Your business profile is now available to customers as an unverified listing.'}</p><p><strong>{success.answers.businessName}</strong> · {success.category}</p><a className="auth-primary" href="/dashboard">Go to your business dashboard</a></section>;

  const steps = ['Category', 'Type', 'Details', 'Documents', 'Review'];
  async function next(event: FormEvent<HTMLFormElement>) { event.preventDefault(); if (await persist(false)) setStep((current) => Math.min(4, current + 1)); }
  return <section className="business-wizard" aria-labelledby="business-wizard-title"><a className="auth-back" href="/businesses">← Back to businesses</a><span className="auth-eyebrow">Business registration · Step {step + 1} of {steps.length}</span><h1 id="business-wizard-title">Set up your business</h1><nav className="wizard-progress" aria-label="Registration progress">{steps.map((label, index) => <span key={label} aria-current={index === step ? 'step' : undefined}>{index + 1}. {label}</span>)}</nav>
    <form className="business-wizard-form" onSubmit={(event) => void next(event)}>
      {step === 0 && <label>Business category<Picker label="Business category" value={category} options={runtimeCategoryOptions.length ? runtimeCategoryOptions : categories} onChange={(value) => { const next = registrationCategories.find((item) => item.slug === value)?.config ?? getBusinessCategoryConfig(value)!; setCategory(value); setSubType(next.subTypes[0] ?? ''); setOwnership(next.ownershipOptions[0] ?? ''); }} /><small>{config.commerceMode.replaceAll('_', ' ')}</small></label>}
      {step === 1 && <div className="wizard-fields">{config.subTypes.length > 0 && <label>Business type<Picker label="Business type" value={subType || config.subTypes[0]!} options={subtypeOptions} onChange={setSubType}/></label>}{config.ownershipOptions.length > 0 && <label>Ownership<Picker label="Ownership" value={ownership || config.ownershipOptions[0]!} options={ownershipOptions} onChange={setOwnership}/></label>}</div>}
      {step === 2 && <div className="wizard-fields"><label>Business name<input required value={details.businessName} onChange={(event) => updateDetail('businessName', event.target.value)} maxLength={120}/></label><label>Search tag<input required value={details.uniqueTag} onChange={(event) => updateDetail('uniqueTag', event.target.value)} maxLength={80}/></label><label>Public phone<input required inputMode="tel" placeholder="0712 345 678" value={details.publicPhone} onChange={(event) => updateDetail('publicPhone', event.target.value)}/></label><label>Business email<input required type="email" value={details.email} onChange={(event) => updateDetail('email', event.target.value)}/></label><label>WhatsApp <span className="auth-optional">optional</span><input inputMode="tel" value={details.whatsapp} onChange={(event) => updateDetail('whatsapp', event.target.value)}/></label><label>County<input required value={details.county} onChange={(event) => updateDetail('county', event.target.value)}/></label><label>Town<input required value={details.town} onChange={(event) => updateDetail('town', event.target.value)}/></label><label>Address<input value={details.address} onChange={(event) => updateDetail('address', event.target.value)}/></label><label>Short description<textarea maxLength={1200} value={details.description} onChange={(event) => updateDetail('description', event.target.value)}/></label><label>Tagline <span className="auth-optional">optional</span><input value={details.tagline} onChange={(event) => updateDetail('tagline', event.target.value)}/></label>{category === 'health' && <><label>Mission<textarea maxLength={600} value={details.mission} onChange={(event) => updateDetail('mission', event.target.value)}/></label><label>Vision<textarea maxLength={600} value={details.vision} onChange={(event) => updateDetail('vision', event.target.value)}/></label></>}{config.extraRegistrationFields.map((field) => <label key={field}>{field}<input value={extras[field] ?? ''} onChange={(event) => setExtras((current) => ({ ...current, [field]: event.target.value }))}/></label>)}</div>}
      {step === 3 && <div className="wizard-fields"><p>Upload the documents needed for verification. Files are restricted to PDF or image formats and stored as private assets.</p>{config.requiredDocuments.length === 0 ? <p>This category does not require documents before listing.</p> : config.requiredDocuments.map((document) => <label key={document}>{document}<input type="file" accept="application/pdf,image/jpeg,image/png,image/webp" onChange={(event) => void uploadDocument(document, event.target.files?.[0])}/>{documentRefs[document] && <small>Uploaded and verified</small>}</label>)}</div>}
      {step === 4 && <div className="wizard-review"><h2>Review your application</h2><p><strong>{details.businessName || 'Business name'}</strong></p><p>{registrationCategories.find((item) => item.slug === category)?.name ?? categoryOrder.find((item) => item.slug === category)?.name} · {subType || 'Type not selected'} · {ownership || 'Ownership not selected'}</p><p>{details.publicPhone} · {details.email}</p><p>{details.town}{details.county ? `, ${details.county}` : ''}</p><p>{Object.values(documentRefs).filter(Boolean).length} verification document(s) attached.</p><p>{config.requiresApproval ? 'This business will appear publicly after the verification team approves its documents.' : 'This category can appear immediately with an unverified listing status.'}</p></div>}
      {message && <p role="status" className="auth-message">{message}</p>}
      <footer className="wizard-actions"><button className="wizard-secondary" type="button" onClick={() => void persist(false)} disabled={busy}>Save draft</button>{step > 0 && <button className="wizard-secondary" type="button" onClick={() => setStep((current) => Math.max(0, current - 1))}>Back</button>}{step < steps.length - 1 ? <button className="auth-primary" disabled={busy}>Next</button> : <button className="auth-primary" type="button" disabled={busy} onClick={() => void persist(true)}>{busy ? 'Submitting…' : 'Create business account'}</button>}</footer>
    </form>
  </section>;
}
