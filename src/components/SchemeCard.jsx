import React from 'react';
import { Bookmark, ArrowRight, Gift, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function SchemeCard({ scheme, matchScore, matchReasons }) {
  const { language, t, savedSchemes, toggleSaveScheme, setSelectedScheme } = useApp();
  const isSaved = savedSchemes.includes(scheme.id);

  return (
    <article className="card card-hover scheme-card">
      <div className="scheme-card-top">
        <div className="scheme-badges">
          <span className={`badge ${scheme.level === 'central' ? 'badge-navy' : 'badge-saffron'}`}>
            {scheme.level === 'central' ? t.common.central : t.common.state}
          </span>
          <span className="badge badge-blue">{t.categories[scheme.category]}</span>
          {typeof matchScore === 'number' && (
            <span className="match-pill">
              <CheckCircle2 size={12} />
              {matchScore}% {t.common.matchScore}
            </span>
          )}
        </div>
        <button
          className={`bookmark-btn ${isSaved ? 'saved' : ''}`}
          onClick={() => toggleSaveScheme(scheme.id)}
          aria-label={isSaved ? t.common.saved : t.common.save}
          title={isSaved ? t.common.saved : t.common.save}
        >
          <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div>
        <h3 className="scheme-title">{scheme.name[language]}</h3>
        <div className="scheme-ministry">{scheme.ministry[language]}</div>
      </div>

      <p className="scheme-summary">{scheme.summary[language]}</p>

      {matchReasons && matchReasons.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {matchReasons.map((reason) => (
            <span key={reason} className="badge badge-green">
              {reason}
            </span>
          ))}
        </div>
      )}

      <div className="scheme-benefit-box">
        <Gift size={16} />
        <span>{scheme.benefitShort}</span>
      </div>

      <div className="scheme-card-footer">
        <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 600 }}>
          {scheme.documents.length} {t.nav.documents.split(' ')[0]}
        </span>
        <button className="btn btn-primary btn-sm" onClick={() => setSelectedScheme(scheme)}>
          <span>{t.common.viewDetails}</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </article>
  );
}
