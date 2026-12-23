import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SCHEMES } from '../data/schemes';
import { SchemeCard } from '../components/SchemeCard';
import { ProgressBar } from '../components/ProgressBar';

const INDIAN_STATES = [
  'Gujarat',
  'Maharashtra',
  'Rajasthan',
  'Madhya Pradesh',
  'Uttar Pradesh',
  'Karnataka',
  'Tamil Nadu',
  'Delhi NCR',
  'West Bengal',
  'Other State / UT',
];

export function EligibilityPage() {
  const { t, profile } = useApp();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    age: 28,
    gender: 'male',
    occupation: 'farmer',
    income: 250000,
    category: 'general',
    bpl: false,
    girlChild: true,
    ownHome: false,
    state: profile.state || 'Gujarat',
  });

  const update = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const results = useMemo(() => {
    if (!submitted) return [];

    return SCHEMES.map((scheme) => {
      let score = 50;
      const reasons = [];

      // State match
      if (scheme.states.includes('all')) {
        score += 10;
      } else if (scheme.states.includes(form.state)) {
        score += 18;
        reasons.push(`${form.state} Resident`);
      } else {
        score -= 35;
      }

      // Income check
      if (form.income <= scheme.maxIncome) {
        score += 16;
        reasons.push('Income Eligible');
      } else {
        score -= 22;
      }

      // Occupation & target group alignment
      if (form.occupation === 'farmer' && scheme.targetGroups.includes('farmer')) {
        score += 20;
        reasons.push('Farmer Priority');
      }
      if (form.occupation === 'student' && scheme.targetGroups.includes('student')) {
        score += 22;
        reasons.push('Student Fit');
      }
      if (form.occupation === 'business' && scheme.targetGroups.includes('entrepreneur')) {
        score += 22;
        reasons.push('MSME Match');
      }
      if ((form.gender === 'female' || form.occupation === 'homemaker') && scheme.targetGroups.includes('women')) {
        score += 14;
        reasons.push('Women Priority');
      }
      if (form.girlChild && (scheme.id === 'vahli-dikri' || scheme.id === 'sukanya-samriddhi')) {
        score += 24;
        reasons.push('Girl Child Benefit');
      }
      if (form.bpl && (scheme.id === 'pm-jay' || scheme.id === 'pm-ujjwala' || scheme.id === 'pm-awas')) {
        score += 18;
        reasons.push('BPL / Priority Card');
      }
      if (!form.ownHome && scheme.id === 'pm-awas') {
        score += 16;
        reasons.push('No Pucca House');
      }
      if (form.ownHome && scheme.id === 'pm-surya-ghar') {
        score += 16;
        reasons.push('Rooftop Eligible');
      }

      return {
        scheme,
        score: Math.max(25, Math.min(99, score)),
        reasons: Array.from(new Set(reasons)).slice(0, 3),
      };
    }).sort((a, b) => b.score - a.score);
  }, [submitted, form]);

  const highMatches = results.filter((r) => r.score >= 78);
  const potentialMatches = results.filter((r) => r.score >= 52 && r.score < 78);
  const conditionalMatches = results.filter((r) => r.score < 52);

  const handleRestart = () => {
    setSubmitted(false);
    setStep(0);
  };

  return (
    <div className="stack-lg">
      <div className="page-intro">
        <div>
          <h2>{t.eligibility.title}</h2>
          <p>{t.eligibility.subtitle}</p>
        </div>
        {submitted && (
          <button className="btn btn-outline btn-sm" onClick={handleRestart}>
            <RotateCcw size={15} />
            <span>{t.eligibility.restartBtn}</span>
          </button>
        )}
      </div>

      {!submitted ? (
        <div className="card stack-lg">
          {/* Stepper */}
          <div>
            <div className="stepper">
              {t.eligibility.steps.map((label, idx) => (
                <div
                  key={label}
                  className={`step-item ${idx === step ? 'active' : idx < step ? 'done' : ''}`}
                >
                  <div className="step-num">
                    {idx < step ? <CheckCircle2 size={16} /> : idx + 1}
                  </div>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <ProgressBar value={((step + 1) / 4) * 100} tone="saffron" height={7} />
          </div>

          {/* Step 0: Basic Profile */}
          {step === 0 && (
            <div className="stack-md">
              <div className="input-group" style={{ maxWidth: 320 }}>
                <label className="input-label">
                  {t.eligibility.ageLabel}: <strong style={{ color: 'var(--saffron-600)' }}>{form.age}</strong>
                </label>
                <input
                  type="range"
                  min={10}
                  max={80}
                  value={form.age}
                  onChange={(e) => update('age', Number(e.target.value))}
                  style={{ accentColor: 'var(--saffron-500)' }}
                />
              </div>

              <div className="input-group">
                <label className="input-label">{t.eligibility.genderLabel}</label>
                <div className="option-grid" style={{ maxWidth: 520 }}>
                  {Object.entries(t.eligibility.genders).map(([k, v]) => (
                    <button
                      type="button"
                      key={k}
                      className={`option-tile ${form.gender === k ? 'selected' : ''}`}
                      onClick={() => update('gender', k)}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Work & Income */}
          {step === 1 && (
            <div className="stack-md">
              <div className="input-group">
                <label className="input-label">{t.eligibility.occLabel}</label>
                <div className="option-grid">
                  {Object.entries(t.eligibility.occupations).map(([k, v]) => (
                    <button
                      type="button"
                      key={k}
                      className={`option-tile ${form.occupation === k ? 'selected' : ''}`}
                      onClick={() => update('occupation', k)}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">{t.eligibility.incomeLabel}</label>
                <div className="option-grid">
                  {t.eligibility.incomeOptions.map((opt) => (
                    <button
                      type="button"
                      key={opt.value}
                      className={`option-tile ${form.income === opt.value ? 'selected' : ''}`}
                      onClick={() => update('income', opt.value)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Category & Household */}
          {step === 2 && (
            <div className="stack-md">
              <div className="input-group">
                <label className="input-label">{t.eligibility.categoryLabel}</label>
                <div className="option-grid" style={{ maxWidth: 680 }}>
                  {Object.entries(t.eligibility.categories).map(([k, v]) => (
                    <button
                      type="button"
                      key={k}
                      className={`option-tile ${form.category === k ? 'selected' : ''}`}
                      onClick={() => update('category', k)}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid-3">
                {[
                  { key: 'bpl', label: t.eligibility.bplLabel },
                  { key: 'girlChild', label: t.eligibility.girlChildLabel },
                  { key: 'ownHome', label: t.eligibility.ownHomeLabel },
                ].map((q) => (
                  <div
                    key={q.key}
                    className="card"
                    style={{ padding: 16, background: 'var(--bg-surface-alt)' }}
                  >
                    <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: 12 }}>
                      {q.label}
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        type="button"
                        className={`btn btn-sm ${form[q.key] ? 'btn-green' : 'btn-outline'}`}
                        style={{ flex: 1 }}
                        onClick={() => update(q.key, true)}
                      >
                        {t.eligibility.yes}
                      </button>
                      <button
                        type="button"
                        className={`btn btn-sm ${!form[q.key] ? 'btn-primary' : 'btn-outline'}`}
                        style={{ flex: 1 }}
                        onClick={() => update(q.key, false)}
                      >
                        {t.eligibility.no}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: State & Confirm */}
          {step === 3 && (
            <div className="stack-md">
              <div className="input-group" style={{ maxWidth: 360 }}>
                <label className="input-label">{t.eligibility.stateLabel}</label>
                <select
                  className="select"
                  value={form.state}
                  onChange={(e) => update('state', e.target.value)}
                >
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div
                className="card"
                style={{
                  background: 'var(--navy-50)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 10,
                  padding: 16,
                }}
              >
                <span className="badge badge-navy">Age: {form.age}</span>
                <span className="badge badge-navy">{t.eligibility.genders[form.gender]}</span>
                <span className="badge badge-saffron">{t.eligibility.occupations[form.occupation]}</span>
                <span className="badge badge-green">{form.state}</span>
                <span className="badge badge-blue">{t.eligibility.categories[form.category]}</span>
                {form.bpl && <span className="badge badge-purple">BPL Card</span>}
                {form.girlChild && <span className="badge badge-purple">Girl Child</span>}
              </div>
            </div>
          )}

          {/* Wizard Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
            <button
              className="btn btn-outline"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              style={{ opacity: step === 0 ? 0.45 : 1 }}
            >
              <ArrowLeft size={16} />
              <span>{t.common.back}</span>
            </button>

            {step < 3 ? (
              <button className="btn btn-primary" onClick={() => setStep((s) => s + 1)}>
                <span>{t.common.next}</span>
                <ArrowRight size={16} />
              </button>
            ) : (
              <button className="btn btn-green btn-lg" onClick={() => setSubmitted(true)}>
                <ShieldCheck size={18} />
                <span>{t.common.submit}</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="stack-lg">
          <div
            className="card"
            style={{
              background: 'linear-gradient(135deg, #0b1f3a, #0e6b47)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 16,
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>
                {t.eligibility.resultsHeading}
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#d4e9df', marginTop: 4 }}>
                {highMatches.length} {t.eligibility.highlyEligible} · {potentialMatches.length}{' '}
                {t.eligibility.potentialEligible}
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <div style={{ textAlign: 'center', background: 'rgba(255,255,255,0.14)', padding: '10px 18px', borderRadius: 12 }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{highMatches.length}</div>
                <div style={{ fontSize: '0.72rem', color: '#a7f3d0' }}>{t.eligibility.highlyEligible}</div>
              </div>
              <div style={{ textAlign: 'center', background: 'rgba(255,255,255,0.14)', padding: '10px 18px', borderRadius: 12 }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{potentialMatches.length}</div>
                <div style={{ fontSize: '0.72rem', color: '#fde68a' }}>{t.eligibility.potentialEligible}</div>
              </div>
            </div>
          </div>

          {highMatches.length > 0 && (
            <section className="stack-sm">
              <h3 style={{ fontSize: '1.08rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--green-600)' }}>
                <CheckCircle2 size={18} />
                <span>{t.eligibility.highlyEligible} ({highMatches.length})</span>
              </h3>
              <div className="grid-3">
                {highMatches.map((r) => (
                  <SchemeCard
                    key={r.scheme.id}
                    scheme={r.scheme}
                    matchScore={r.score}
                    matchReasons={r.reasons}
                  />
                ))}
              </div>
            </section>
          )}

          {potentialMatches.length > 0 && (
            <section className="stack-sm">
              <h3 style={{ fontSize: '1.08rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--amber-600)' }}>
                <AlertCircle size={18} />
                <span>{t.eligibility.potentialEligible} ({potentialMatches.length})</span>
              </h3>
              <div className="grid-3">
                {potentialMatches.map((r) => (
                  <SchemeCard
                    key={r.scheme.id}
                    scheme={r.scheme}
                    matchScore={r.score}
                    matchReasons={r.reasons}
                  />
                ))}
              </div>
            </section>
          )}

          {conditionalMatches.length > 0 && (
            <section className="stack-sm">
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                {t.eligibility.checkConditions} ({conditionalMatches.length})
              </h3>
              <div className="grid-3">
                {conditionalMatches.map((r) => (
                  <SchemeCard
                    key={r.scheme.id}
                    scheme={r.scheme}
                    matchScore={r.score}
                    matchReasons={r.reasons}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
