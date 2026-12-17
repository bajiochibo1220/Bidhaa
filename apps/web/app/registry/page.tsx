'use client';

import { useState, type FormEvent } from 'react';
import { useCategories, useProvisioning, useRoleTypes, useSubTypes } from '../useCategoryRegistry';

export default function CategoryRegistryPage() {
  const registry = useCategories();
  const [selectedCategory, setSelectedCategory] = useState('health');
  const [businessName, setBusinessName] = useState('');
  const [actionStatus, setActionStatus] = useState('');
  const subTypes = useSubTypes(selectedCategory);
  const roleTypes = useRoleTypes(selectedCategory);
  const provisioning = useProvisioning();
  const selected = registry.categories.find((category) => category.slug === selectedCategory);

  const submitProvisioning = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setActionStatus('');
    try {
      await provisioning.provision({ name: businessName.trim(), category: selectedCategory });
      setActionStatus('Provisioning completed.');
    } catch (cause) {
      setActionStatus(cause instanceof Error ? cause.message : 'Provisioning could not be completed.');
    }
  };

  return (
    <section className="registry-page" aria-labelledby="registry-title">
      <header className="page-heading">
        <div>
          <p className="eyebrow">Shared Kernel</p>
          <h1 id="registry-title">Category Registry</h1>
        </div>
        <span className="status-chip">20 categories</span>
      </header>

      <p className="source-disclosure">
        Registry data is seeded locally. Server-side admin authentication is not configured, so business and sub-admin
        provisioning remains disabled.
      </p>

      {registry.loading && <p role="status">Loading categories…</p>}
      {registry.error && <p role="alert">{registry.error}</p>}

      <div className="registry-layout">
        <nav className="registry-category-list" aria-label="Platform categories">
          {registry.categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-current={selectedCategory === category.slug ? 'true' : undefined}
              onClick={() => setSelectedCategory(category.slug)}
            >
              <span>{category.name}</span>
              <small>{category.hasSubTypes ? 'Sub-types available' : 'No sub-types'}</small>
            </button>
          ))}
        </nav>

        <div className="registry-detail">
          <section aria-labelledby="registry-category-title">
            <h2 id="registry-category-title">{selected?.name ?? 'Category details'}</h2>
            <p>{selected?.hasSubTypes ? 'This category requires a supported sub-type selection.' : 'This category has no sub-types.'}</p>
            {subTypes.loading && <p role="status">Loading sub-types…</p>}
            {subTypes.error && <p role="alert">{subTypes.error}</p>}
            {selected?.hasSubTypes && !subTypes.loading && (
              <ul aria-label={`${selected.name} sub-types`}>
                {subTypes.subTypes.map((subType) => <li key={subType.id}>{subType.name}</li>)}
              </ul>
            )}
          </section>

          <section aria-labelledby="registry-role-types-title">
            <h2 id="registry-role-types-title">Role types</h2>
            {roleTypes.loading && <p role="status">Loading role types…</p>}
            {roleTypes.error && <p role="alert">{roleTypes.error}</p>}
            {!roleTypes.loading && !roleTypes.error && (
              <ul>
                {roleTypes.roleTypes.map((roleType) => (
                  <li key={roleType.id}>
                    {roleType.name}
                    {roleType.isProtected && <span> · Protected</span>}
                    <small> Dashboard layout: {roleType.dashboardLayoutId}</small>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <form className="registry-provision-form" onSubmit={(event) => void submitProvisioning(event)}>
            <h2>Provision business</h2>
            <label htmlFor="registry-business-name">Business or institution name</label>
            <input
              id="registry-business-name"
              required
              value={businessName}
              onChange={(event) => setBusinessName(event.target.value)}
            />
            <button type="submit" disabled={provisioning.loading || !businessName.trim()}>
              {provisioning.loading ? 'Checking authorization…' : 'Provision'}
            </button>
            {actionStatus && <p role={provisioning.error ? 'alert' : 'status'}>{actionStatus}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
