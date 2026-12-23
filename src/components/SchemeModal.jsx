import React, { useState, useEffect } from 'react';
import {
  X,
  Volume2,
  VolumeX,
  ExternalLink,
  CheckCircle2,
  FileText,
  Bookmark,
  ClipboardCheck,
  ListChecks,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DOCUMENTS } from '../data/documents';

export function SchemeModal() {
  const {
    selectedScheme,
    setSelectedScheme,
    language,
    t,
    savedSchemes,
    toggleSaveScheme,
    speakText,
    stopSpeaking,
    openDocumentsForScheme,
  } = useApp();

  const [isReading, setIsReading] = useState(false);

  useEffect(() => {
    setIsReading(false);
    return () => stopSpeaking();
  }, [selectedScheme, stopSpeaking]);

  if (!selectedScheme) return null;

  const isSaved = savedSchemes.includes(selectedScheme.id);

  const handleToggleAudio = () => {
    if (isReading) {
      stopSpeaking();
      setIsReading(false);
    } else {
      const fullText = `${selectedScheme.name[language]}. ${selectedScheme.summary[language]} ${selectedScheme.benefits[language].join('. ')}`;
      const ok = speakText(fullText);
      if (ok) setIsReading(true);
    }
  };

  const requiredDocs = selectedScheme.documents
    .map((id) => DOCUMENTS.find((d) => d.id === id))
    .filter(Boolean);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheme-modal-title"
      onClick={() => setSelectedScheme(null)}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff' }}>
                {selectedScheme.level === 'central' ? t.common.central : t.common.state}
              </span>
              <span className="badge" style={{ background: 'rgba(245,140,56,0.32)', color: '#fed7aa' }}>
                {t.categories[selectedScheme.category]}
              </span>
              <span className="badge" style={{ background: 'rgba(19,148,99,0.4)', color: '#a7f3d0' }}>
                {selectedScheme.benefitShort}
              </span>
            </div>
            <h2 id="scheme-modal-title" style={{ fontSize: '1.35rem', fontWeight: 800 }}>
              {selectedScheme.name[language]}
            </h2>
            <p style={{ fontSize: '0.84rem', color: '#cbd9ec', marginTop: 4 }}>
              {selectedScheme.ministry[language]}
            </p>
          </div>
          <button
            className="modal-close"
            onClick={() => setSelectedScheme(null)}
            aria-label={t.common.close}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <p style={{ fontSize: '0.94rem', color: 'var(--text-primary)', flex: 1 }}>
              {selectedScheme.summary[language]}
            </p>
            <button
              className={`btn btn-sm ${isReading ? 'btn-saffron' : 'btn-outline'}`}
              onClick={handleToggleAudio}
            >
              {isReading ? <VolumeX size={15} /> : <Volume2 size={15} />}
              <span>{isReading ? t.common.stopAudio : t.common.listen}</span>
            </button>
          </div>

          <div className="grid-2">
            <div className="card" style={{ padding: 16, background: 'var(--green-50)' }}>
              <h4 style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={16} color="var(--green-600)" />
                {t.schemes.benefitsTitle}
              </h4>
              <ul className="detail-list">
                {selectedScheme.benefits[language].map((b) => (
                  <li key={b}>
                    <CheckCircle2 size={14} color="var(--green-600)" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card" style={{ padding: 16, background: 'var(--bg-surface-alt)' }}>
              <h4 style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                <ListChecks size={16} color="var(--navy-600)" />
                {t.schemes.eligibilityTitle}
              </h4>
              <ul className="detail-list">
                {selectedScheme.eligibility[language].map((item) => (
                  <li key={item}>
                    <span style={{ color: 'var(--saffron-500)', fontWeight: 800 }}>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 7 }}>
              <FileText size={16} color="var(--navy-600)" />
              {t.schemes.documentsTitle}
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {requiredDocs.map((doc) => (
                <span key={doc.id} className="badge badge-navy" style={{ padding: '6px 12px', fontSize: '0.78rem' }}>
                  {doc.name[language]}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 10 }}>
              {t.schemes.stepsTitle}
            </h4>
            <ol style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              {selectedScheme.steps[language].map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="modal-footer">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              className={`btn btn-sm ${isSaved ? 'btn-saffron' : 'btn-outline'}`}
              onClick={() => toggleSaveScheme(selectedScheme.id)}
            >
              <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? t.common.saved : t.common.save}</span>
            </button>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => openDocumentsForScheme(selectedScheme.id)}
            >
              <ClipboardCheck size={15} />
              <span>{t.common.checkDocs}</span>
            </button>
          </div>

          <a
            href={selectedScheme.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-green btn-sm"
          >
            <span>{t.common.applyPortal}</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
