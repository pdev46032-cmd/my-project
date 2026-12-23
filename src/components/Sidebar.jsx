import React from 'react';
import {
  LayoutDashboard,
  Mic,
  Languages,
  Sparkles,
  ShieldCheck,
  ClipboardCheck,
  Landmark,
  History,
  Settings,
  X,
  Globe2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Logo } from './Logo';

export function Sidebar() {
  const { activePage, navigate, mobileMenuOpen, setMobileMenuOpen, t, savedSchemes } = useApp();

  const sections = [
    {
      label: t.navSections.core,
      items: [
        { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
        { id: 'voice', label: t.nav.voice, icon: Mic, badge: t.common.live, live: true },
        { id: 'schemes', label: t.nav.schemes, icon: Landmark, badge: '10' },
        { id: 'language', label: t.nav.language, icon: Languages },
      ],
    },
    {
      label: t.navSections.tools,
      items: [
        { id: 'finder', label: t.nav.finder, icon: Sparkles },
        { id: 'eligibility', label: t.nav.eligibility, icon: ShieldCheck },
        { id: 'documents', label: t.nav.documents, icon: ClipboardCheck },
      ],
    },
    {
      label: t.navSections.system,
      items: [
        { id: 'history', label: t.nav.history, icon: History },
        { id: 'settings', label: t.nav.settings, icon: Settings },
      ],
    },
  ];

  return (
    <>
      <div
        className={`sidebar-backdrop ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />
      <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-brand">
          <div className="brand-lockup">
            <Logo size={40} />
            <div className="brand-text">
              <h1>{t.brandName}</h1>
              <span>{t.brandTagline}</span>
            </div>
          </div>
          <button
            className="sidebar-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {sections.map((section) => (
            <React.Fragment key={section.label}>
              <div className="sidebar-section-label">{section.label}</div>
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    className={`sidebar-link ${isActive ? 'active' : ''}`}
                    onClick={() => navigate(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon size={18} className="nav-icon" />
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className={`sidebar-badge ${item.live ? 'live' : ''}`}>
                        {item.live && <span className="live-dot" />}
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </React.Fragment>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-promo">
            <div className="sidebar-promo-head">
              <Globe2 size={15} />
              <span>{t.sidebarPromoTitle}</span>
            </div>
            <p>{t.sidebarPromoText}</p>
            <div style={{ marginTop: 8, fontSize: '0.72rem', color: '#93c5fd', fontWeight: 600 }}>
              {savedSchemes.length} {t.dashboard.stats.savedCount}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
