import React from 'react';
import { Menu, Mic, Moon, Sun, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../data/translations';

export function Header() {
  const {
    activePage,
    t,
    language,
    setLanguage,
    setMobileMenuOpen,
    navigate,
    settings,
    setSettings,
    profile,
  } = useApp();

  const pageTitle = t.nav[activePage] || t.nav.dashboard;

  return (
    <header className="top-header">
      <div className="header-left">
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>
        <div className="header-title-wrap">
          <div className="header-breadcrumb">
            <span>{t.portalLabel}</span>
            <ChevronRight size={12} />
            <span style={{ color: 'var(--saffron-600)' }}>{t.common.demoBadge}</span>
          </div>
          <div className="header-title">{pageTitle}</div>
        </div>
      </div>

      <div className="header-actions">
        <div className="lang-pill-group" role="group" aria-label="Quick language switcher">
          {SUPPORTED_LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              className={`lang-pill ${language === lang.code ? 'active' : ''}`}
              onClick={() => setLanguage(lang.code)}
            >
              {lang.shortLabel}
            </button>
          ))}
        </div>

        <button
          className="header-icon-btn"
          onClick={() => setSettings((s) => ({ ...s, darkMode: !s.darkMode }))}
          aria-label="Toggle dark mode"
          title={settings.darkMode ? 'Light Mode' : 'High-Contrast Dark Mode'}
        >
          {settings.darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button className="header-voice-btn" onClick={() => navigate('voice')}>
          <Mic size={16} />
          <span>{t.common.askVoice}</span>
        </button>

        <div className="profile-chip">
          <div className="profile-avatar">
            {(profile.name || 'AP')
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()}
          </div>
          <div className="profile-meta">
            <strong>{profile.name}</strong>
            <span>{profile.state} · {t.common.citizenRole.split(' ')[0]}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
