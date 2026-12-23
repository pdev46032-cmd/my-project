import React from 'react';
import { CheckCircle2, Volume2, Globe2, Mic } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../data/translations';

export function LanguagePage() {
  const { language, setLanguage, t, speakText, showToast } = useApp();

  const handleSelect = (code, nativeName) => {
    setLanguage(code);
    showToast(`Language switched to ${nativeName}`);
  };

  return (
    <div className="stack-lg">
      <div className="page-intro">
        <div>
          <h2>{t.languagePage.title}</h2>
          <p>{t.languagePage.subtitle}</p>
        </div>
        <span className="badge badge-green" style={{ padding: '7px 14px', fontSize: '0.8rem' }}>
          <Mic size={14} />
          <span>{t.languagePage.voiceSupport}</span>
        </span>
      </div>

      <div className="grid-3">
        {SUPPORTED_LANGUAGES.map((lang) => {
          const isSelected = language === lang.code;
          return (
            <div
              key={lang.code}
              className={`lang-card ${isSelected ? 'selected' : ''}`}
              role="region"
              aria-label={lang.name}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span className="badge badge-navy">{lang.shortLabel}</span>
                {isSelected && (
                  <span className="badge badge-saffron">
                    <CheckCircle2 size={13} />
                    {t.languagePage.activeLabel}
                  </span>
                )}
              </div>

              <div>
                <div className="lang-native">{lang.nativeName}</div>
                <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  {lang.name}
                </div>
              </div>

              <div className="lang-sample-box">“{lang.samplePhrase}”</div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: '0.79rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block' }}>{t.languagePage.scriptLabel}</span>
                  <strong>{lang.script}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block' }}>{t.languagePage.coverageLabel}</span>
                  <strong>{lang.speakers}</strong>
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <span style={{ color: 'var(--text-muted)', display: 'block' }}>{t.languagePage.regionLabel}</span>
                  <strong>{lang.region}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 6 }}>
                <button
                  className={`btn ${isSelected ? 'btn-green' : 'btn-primary'}`}
                  style={{ flex: 1 }}
                  onClick={() => handleSelect(lang.code, lang.nativeName)}
                >
                  {isSelected ? <CheckCircle2 size={16} /> : <Globe2 size={16} />}
                  <span>{isSelected ? t.languagePage.selectedBtn : t.languagePage.selectBtn}</span>
                </button>
                <button
                  className="btn btn-outline"
                  title={t.languagePage.previewAudio}
                  onClick={() => speakText(lang.samplePhrase, lang.code)}
                  aria-label={`${t.languagePage.previewAudio} ${lang.name}`}
                >
                  <Volume2 size={17} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, var(--navy-50) 0%, var(--green-50) 100%)',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          flexWrap: 'wrap',
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 16,
            background: 'var(--navy-900)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Globe2 size={24} />
        </div>
        <div style={{ flex: 1, minWidth: 220 }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 4 }}>
            {t.languagePage.noteTitle}
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {t.languagePage.noteDesc}
          </p>
        </div>
      </div>
    </div>
  );
}
