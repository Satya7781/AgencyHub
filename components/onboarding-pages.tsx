'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth-context';

// ─── Shared components ──────────────────────────────────────────────────────

function WizardStep({ number, label, active, done }: { number: number; label: string; active: boolean; done: boolean }) {
  return (
    <div className={`wizard-step ${active ? 'active' : ''} ${done ? 'done' : ''}`}>
      <div className="wizard-step-icon">
        {done ? (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
        ) : (
          <span>{number}</span>
        )}
      </div>
      <span className="wizard-step-label">{label}</span>
    </div>
  );
}

// ─── Client Onboarding ──────────────────────────────────────────────────────

export function ClientOnboardingPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    companyName: '',
    companySize: '',
    primaryNeed: '',
    budget: '',
    timeline: '',
  });

  const steps = ['About You', 'Your Needs', 'Budget & Timeline'];

  const primaryNeeds = [
    { id: 'web', label: 'Web Development', icon: '💻' },
    { id: 'brand', label: 'Branding & Design', icon: '🎨' },
    { id: 'marketing', label: 'Performance Marketing', icon: '📈' },
    { id: 'ai', label: 'AI & Automation', icon: '🤖' },
    { id: 'mobile', label: 'Mobile App', icon: '📱' },
    { id: 'seo', label: 'SEO & Content', icon: '🔍' },
  ];

  const handleFinish = () => {
    router.push('/client');
  };

  return (
    <div className="onboarding-wrapper">
      <div className="onboarding-card">
        <div className="onboarding-header">
          <div className="brand-mark">AgencyHub</div>
          <h1>Welcome, {user?.name?.split(' ')[0] || 'there'}! 👋</h1>
          <p>Let&apos;s personalise your experience so you find the right agency quickly.</p>
        </div>

        <div className="wizard-steps">
          {steps.map((s, i) => (
            <WizardStep key={i} number={i + 1} label={s} active={step === i} done={step > i} />
          ))}
        </div>

        <div className="wizard-body">
          {step === 0 && (
            <div className="wizard-panel">
              <h2>Tell us about your company</h2>
              <div className="form-group">
                <label>Company / Organisation name</label>
                <input
                  type="text"
                  placeholder="Acme Corp"
                  value={data.companyName}
                  onChange={e => setData({ ...data, companyName: e.target.value })}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Team size</label>
                <div className="radio-grid">
                  {['1–10', '11–50', '51–200', '200+'].map(size => (
                    <label key={size} className={`radio-card ${data.companySize === size ? 'selected' : ''}`}>
                      <input type="radio" name="size" value={size} checked={data.companySize === size} onChange={e => setData({ ...data, companySize: e.target.value })} />
                      {size} employees
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="wizard-panel">
              <h2>What do you primarily need help with?</h2>
              <div className="needs-grid">
                {primaryNeeds.map(n => (
                  <button
                    key={n.id}
                    className={`need-card ${data.primaryNeed === n.id ? 'selected' : ''}`}
                    onClick={() => setData({ ...data, primaryNeed: n.id })}
                  >
                    <span className="need-icon">{n.icon}</span>
                    <span>{n.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="wizard-panel">
              <h2>Budget & timeline</h2>
              <div className="form-group">
                <label>Typical project budget</label>
                <div className="radio-grid">
                  {['< $5K', '$5K–$25K', '$25K–$100K', '$100K+'].map(b => (
                    <label key={b} className={`radio-card ${data.budget === b ? 'selected' : ''}`}>
                      <input type="radio" name="budget" value={b} checked={data.budget === b} onChange={e => setData({ ...data, budget: e.target.value })} />
                      {b}
                    </label>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label>How urgently do you need to start?</label>
                <div className="radio-grid">
                  {['Immediately', 'Within 1 month', '1–3 months', 'Just exploring'].map(t => (
                    <label key={t} className={`radio-card ${data.timeline === t ? 'selected' : ''}`}>
                      <input type="radio" name="timeline" value={t} checked={data.timeline === t} onChange={e => setData({ ...data, timeline: e.target.value })} />
                      {t}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="wizard-footer">
          {step > 0 && (
            <button className="btn-ghost" onClick={() => setStep(step - 1)}>← Back</button>
          )}
          <div style={{ flex: 1 }} />
          {step < steps.length - 1 ? (
            <button className="btn-primary" onClick={() => setStep(step + 1)}>Continue →</button>
          ) : (
            <button className="btn-primary" onClick={handleFinish}>Enter Dashboard 🚀</button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Agency KYB Onboarding ───────────────────────────────────────────────────

export function AgencyOnboardingPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [data, setData] = useState({
    agencyName: '',
    website: '',
    founded: '',
    teamSize: '',
    headquartersCity: '',
    country: '',
    specialisations: [] as string[],
    linkedIn: '',
    regNumber: '',
    taxId: '',
    docUploaded: false,
  });

  const steps = ['Business Info', 'Team & Location', 'Specialisations', 'Verification Docs', 'Review'];

  const specialisationOptions = [
    '💻 Web Development', '📱 Mobile Apps', '🎨 Brand Design', '📈 Performance Marketing',
    '🤖 AI & Automation', '🔍 SEO & Content', '☁️ Cloud & DevOps', '🔒 Security',
    '📊 Data Analytics', '🛒 E-Commerce', '🎬 Video & Motion', '🗣️ PR & Comms',
  ];

  const toggleSpec = (s: string) => {
    setData(prev => ({
      ...prev,
      specialisations: prev.specialisations.includes(s)
        ? prev.specialisations.filter(x => x !== s)
        : [...prev.specialisations, s],
    }));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1500));
    setSubmitting(false);
    router.push('/agency/verification');
  };

  return (
    <div className="onboarding-wrapper">
      <div className="onboarding-card kyb">
        <div className="onboarding-header">
          <div className="brand-mark">AgencyHub</div>
          <div className="kyb-badge">🔐 Know Your Business (KYB)</div>
          <h1>Set up your agency profile</h1>
          <p>Complete verification to start receiving orders. This takes about 5 minutes.</p>
        </div>

        <div className="wizard-steps scrollable">
          {steps.map((s, i) => (
            <WizardStep key={i} number={i + 1} label={s} active={step === i} done={step > i} />
          ))}
        </div>

        <div className="wizard-body">
          {step === 0 && (
            <div className="wizard-panel">
              <h2>Business information</h2>
              <div className="form-row">
                <div className="form-group">
                  <label>Agency / Company name *</label>
                  <input type="text" className="form-input" placeholder="Stellar Digital Ltd." value={data.agencyName} onChange={e => setData({ ...data, agencyName: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Website</label>
                  <input type="url" className="form-input" placeholder="https://stellar.agency" value={data.website} onChange={e => setData({ ...data, website: e.target.value })} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Year founded *</label>
                  <input type="number" className="form-input" placeholder="2018" min={1900} max={2026} value={data.founded} onChange={e => setData({ ...data, founded: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>LinkedIn URL</label>
                  <input type="url" className="form-input" placeholder="https://linkedin.com/company/..." value={data.linkedIn} onChange={e => setData({ ...data, linkedIn: e.target.value })} />
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="wizard-panel">
              <h2>Team & location</h2>
              <div className="form-group">
                <label>Full-time team size</label>
                <div className="radio-grid">
                  {['1–5', '6–15', '16–50', '51–150', '150+'].map(s => (
                    <label key={s} className={`radio-card ${data.teamSize === s ? 'selected' : ''}`}>
                      <input type="radio" name="teamSize" value={s} checked={data.teamSize === s} onChange={e => setData({ ...data, teamSize: e.target.value })} />
                      {s} people
                    </label>
                  ))}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Headquarters city *</label>
                  <input type="text" className="form-input" placeholder="New York" value={data.headquartersCity} onChange={e => setData({ ...data, headquartersCity: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Country *</label>
                  <input type="text" className="form-input" placeholder="United States" value={data.country} onChange={e => setData({ ...data, country: e.target.value })} />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="wizard-panel">
              <h2>Your specialisations</h2>
              <p className="hint">Select all areas where your agency delivers professional work.</p>
              <div className="spec-grid">
                {specialisationOptions.map(s => (
                  <button
                    key={s}
                    className={`spec-chip ${data.specialisations.includes(s) ? 'selected' : ''}`}
                    onClick={() => toggleSpec(s)}
                  >
                    {s}
                    {data.specialisations.includes(s) && <span className="chip-check">✓</span>}
                  </button>
                ))}
              </div>
              {data.specialisations.length > 0 && (
                <p className="hint mt-2">✅ {data.specialisations.length} selected</p>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="wizard-panel">
              <h2>Verification documents</h2>
              <p className="hint">We verify every agency to protect clients. Documents are reviewed by our team within 24–48 hours.</p>
              <div className="form-row">
                <div className="form-group">
                  <label>Business Registration Number *</label>
                  <input type="text" className="form-input" placeholder="e.g. 12345678" value={data.regNumber} onChange={e => setData({ ...data, regNumber: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Tax ID / VAT Number</label>
                  <input type="text" className="form-input" placeholder="e.g. GB123456789" value={data.taxId} onChange={e => setData({ ...data, taxId: e.target.value })} />
                </div>
              </div>
              <div className="upload-zone" onClick={() => setData({ ...data, docUploaded: true })}>
                {data.docUploaded ? (
                  <div className="upload-success">
                    <span>✅</span>
                    <strong>Certificate of Incorporation uploaded</strong>
                    <small>registration_doc.pdf · 1.2 MB</small>
                  </div>
                ) : (
                  <>
                    <span className="upload-icon">📄</span>
                    <strong>Upload Certificate of Incorporation</strong>
                    <small>PDF, JPG or PNG · max 10 MB</small>
                    <button className="btn-outline-sm">Browse files</button>
                  </>
                )}
              </div>
              <div className="info-box">
                🔒 Documents are encrypted and only accessible to our compliance team.
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="wizard-panel">
              <h2>Review & submit</h2>
              <div className="review-grid">
                <div className="review-item">
                  <label>Agency</label>
                  <span>{data.agencyName || '—'}</span>
                </div>
                <div className="review-item">
                  <label>Website</label>
                  <span>{data.website || '—'}</span>
                </div>
                <div className="review-item">
                  <label>Founded</label>
                  <span>{data.founded || '—'}</span>
                </div>
                <div className="review-item">
                  <label>Team size</label>
                  <span>{data.teamSize || '—'}</span>
                </div>
                <div className="review-item">
                  <label>HQ</label>
                  <span>{[data.headquartersCity, data.country].filter(Boolean).join(', ') || '—'}</span>
                </div>
                <div className="review-item">
                  <label>Specialisations</label>
                  <span>{data.specialisations.length > 0 ? data.specialisations.join(', ') : '—'}</span>
                </div>
                <div className="review-item">
                  <label>Reg. Number</label>
                  <span>{data.regNumber || '—'}</span>
                </div>
                <div className="review-item">
                  <label>Doc uploaded</label>
                  <span>{data.docUploaded ? '✅ Yes' : '❌ No'}</span>
                </div>
              </div>
              <div className="info-box">
                ⏳ After submission your application will be reviewed within <strong>24–48 hours</strong>. You&apos;ll receive an email notification when approved.
              </div>
            </div>
          )}
        </div>

        <div className="wizard-footer">
          {step > 0 && (
            <button className="btn-ghost" onClick={() => setStep(step - 1)}>← Back</button>
          )}
          <div style={{ flex: 1 }} />
          {step < steps.length - 1 ? (
            <button className="btn-primary" onClick={() => setStep(step + 1)}>Continue →</button>
          ) : (
            <button className="btn-primary" onClick={handleSubmit} disabled={submitting}>
              {submitting ? 'Submitting…' : 'Submit for Verification 🚀'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
