import React, { useMemo } from 'react';
import { Check, Printer, RotateCcw, Lightbulb, Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DOCUMENTS } from '../data/documents';
import { SCHEMES } from '../data/schemes';
import { ProgressBar } from '../components/ProgressBar';

export function DocumentsPage() {
  const {
    language,
    t,
    checkedDocs,
    toggleDocChecked,
    resetDocs,
    docFilterSchemeId,
    setDocFilterSchemeId,
  } = useApp();

  const visibleDocs = useMemo(() => {
    if (docFilterSchemeId === 'all') return DOCUMENTS;
    const scheme = SCHEMES.find((s) => s.id === docFilterSchemeId);
    if (!scheme) return DOCUMENTS;
    return DOCUMENTS.filter((doc) => scheme.documents.includes(doc.id));
  }, [docFilterSchemeId]);

  const readyCount = visibleDocs.filter((d) => checkedDocs.includes(d.id)).length;
  const pct = visibleDocs.length ? Math.round((readyCount / visibleDocs.length) * 100) : 0;

  return (
    <div className="stack-lg">
      <div className="page-intro">
        <div>
          <h2>{t.documents.title}</h2>
          <p>{t.documents.subtitle}</p>
        </div>
        <div className="no-print" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn btn-outline btn-sm" onClick={resetDocs}>
            <RotateCcw size={14} />
            <span>{t.common.reset}</span>
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => window.print()}>
            <Printer size={14} />
            <span>{t.common.print}</span>
          </button>
        </div>
      </div>

      {/* Readiness Summary & Scheme Filter */}
      <div className="grid-2">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12, justifyContent: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="card-title">{t.documents.readinessTitle}</div>
              <div className="card-subtitle">
                {readyCount} / {visibleDocs.length} {t.documents.readinessSub}
              </div>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--green-600)' }}>
              {pct}%
            </div>
          </div>
          <ProgressBar value={pct} height={12} />
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="input-group">
            <label className="input-label">{t.documents.filterScheme}</label>
            <select
              className="select"
              value={docFilterSchemeId}
              onChange={(e) => setDocFilterSchemeId(e.target.value)}
            >
              <option value="all">{t.documents.allDocs}</option>
              {SCHEMES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name[language]}
                </option>
              ))}
            </select>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10,
              padding: '10px 12px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--saffron-50)',
              border: '1px solid rgba(234,108,26,0.2)',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
            }}
          >
            <Lightbulb size={18} color="var(--saffron-600)" style={{ flexShrink: 0, marginTop: 1 }} />
            <div>
              <strong style={{ color: 'var(--saffron-600)' }}>{t.documents.tipTitle}: </strong>
              {t.documents.tipText}
            </div>
          </div>
        </div>
      </div>

      {/* Checklist Grid */}
      <div className="grid-2">
        {visibleDocs.map((doc) => {
          const isChecked = checkedDocs.includes(doc.id);
          const linkedSchemes = SCHEMES.filter((s) => s.documents.includes(doc.id));

          return (
            <div
              key={doc.id}
              className={`doc-item ${isChecked ? 'checked' : ''}`}
              role="checkbox"
              aria-checked={isChecked}
              tabIndex={0}
              onClick={() => toggleDocChecked(doc.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleDocChecked(doc.id);
                }
              }}
              style={{ cursor: 'pointer' }}
            >
              <div className="doc-checkbox">{isChecked && <Check size={15} strokeWidth={3} />}</div>
              <div className="doc-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start' }}>
                  <div className="doc-title">{doc.name[language]}</div>
                  <span className={`badge ${isChecked ? 'badge-green' : doc.mandatory ? 'badge-saffron' : 'badge-navy'}`}>
                    {isChecked
                      ? t.documents.ready
                      : doc.mandatory
                      ? t.documents.mandatory
                      : t.documents.conditional}
                  </span>
                </div>
                <div className="doc-desc">{doc.desc[language]}</div>
                <div className="doc-meta-row">
                  <span className="badge badge-blue" style={{ fontWeight: 600 }}>
                    <Building2 size={11} />
                    {doc.channel}
                  </span>
                  <span className="badge" style={{ background: 'var(--bg-surface-alt)', border: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                    {t.documents.usedIn}: {linkedSchemes.length} schemes
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
