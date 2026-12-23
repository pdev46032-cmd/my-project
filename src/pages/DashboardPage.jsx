import React from 'react';
import {
  Landmark,
  Languages,
  ClipboardCheck,
  BookmarkCheck,
  Mic,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Award,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SCHEMES, CATEGORY_COLORS } from '../data/schemes';
import { DOCUMENTS } from '../data/documents';
import { StatCard } from '../components/StatCard';
import { SchemeCard } from '../components/SchemeCard';
import { VoiceVisualizer } from '../components/VoiceVisualizer';
import { ProgressBar } from '../components/ProgressBar';

export function DashboardPage() {
  const { t, navigate, checkedDocs, savedSchemes } = useApp();

  const docsReadinessPct = Math.round((checkedDocs.length / DOCUMENTS.length) * 100);
  const featuredSchemes = SCHEMES.slice(0, 3);

  const categoryCounts = Object.keys(CATEGORY_COLORS).map((cat) => ({
    cat,
    label: t.categories[cat],
    count: SCHEMES.filter((s) => s.category === cat).length,
    color: CATEGORY_COLORS[cat],
  }));
  const maxCount = Math.max(...categoryCounts.map((c) => c.count), 1);

  const quickActions = [
    {
      id: 'voice',
      title: t.dashboard.quickActions.voiceTitle,
      desc: t.dashboard.quickActions.voiceDesc,
      icon: Mic,
      bg: 'var(--saffron-100)',
      color: 'var(--saffron-600)',
    },
    {
      id: 'finder',
      title: t.dashboard.quickActions.finderTitle,
      desc: t.dashboard.quickActions.finderDesc,
      icon: Sparkles,
      bg: 'var(--blue-100)',
      color: 'var(--blue-600)',
    },
    {
      id: 'eligibility',
      title: t.dashboard.quickActions.eligTitle,
      desc: t.dashboard.quickActions.eligDesc,
      icon: ShieldCheck,
      bg: 'var(--green-100)',
      color: 'var(--green-600)',
    },
    {
      id: 'documents',
      title: t.dashboard.quickActions.docsTitle,
      desc: t.dashboard.quickActions.docsDesc,
      icon: ClipboardCheck,
      bg: 'var(--purple-100)',
      color: 'var(--purple-600)',
    },
  ];

  return (
    <div className="stack-lg">
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <Award size={14} />
            <span>{t.dashboard.eyebrow}</span>
          </div>
          <h2>{t.dashboard.heroTitle}</h2>
          <p>{t.dashboard.heroDesc}</p>
          <div className="hero-cta-row">
            <button className="btn btn-saffron btn-lg" onClick={() => navigate('voice')}>
              <Mic size={18} />
              <span>{t.dashboard.ctaVoice}</span>
            </button>
            <button
              className="btn btn-lg"
              style={{
                background: 'rgba(255,255,255,0.14)',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.28)',
              }}
              onClick={() => navigate('eligibility')}
            >
              <ShieldCheck size={18} />
              <span>{t.dashboard.ctaEligibility}</span>
            </button>
          </div>
        </div>

        <div className="hero-assistant-panel">
          <VoiceVisualizer compact state="idle" onToggle={() => navigate('voice')} />
          <p>{t.dashboard.orbCaption}</p>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff' }}>
              English
            </span>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff' }}>
              हिन्दी
            </span>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff' }}>
              ગુજરાતી
            </span>
          </div>
        </div>
      </section>

      {/* KPI Metrics */}
      <section className="grid-4">
        <StatCard
          label={t.dashboard.stats.schemes}
          value={SCHEMES.length}
          trend={t.dashboard.stats.schemesTrend}
          icon={Landmark}
          tone="navy"
        />
        <StatCard
          label={t.dashboard.stats.languages}
          value="3"
          trend={t.dashboard.stats.languagesTrend}
          icon={Languages}
          tone="saffron"
        />
        <StatCard
          label={t.dashboard.stats.docsReady}
          value={`${docsReadinessPct}%`}
          trend={`${checkedDocs.length}/${DOCUMENTS.length} ${t.dashboard.stats.docsTrend}`}
          icon={ClipboardCheck}
          tone="green"
        />
        <StatCard
          label={t.dashboard.stats.savedCount}
          value={savedSchemes.length}
          trend={t.dashboard.stats.savedTrend}
          icon={BookmarkCheck}
          tone="blue"
        />
      </section>

      {/* Quick Actions */}
      <section className="stack-sm">
        <h3 style={{ fontSize: '1.08rem', fontWeight: 700 }}>{t.dashboard.quickActionsTitle}</h3>
        <div className="grid-4">
          {quickActions.map((act) => {
            const Icon = act.icon;
            return (
              <button key={act.id} className="quick-action-card" onClick={() => navigate(act.id)}>
                <div className="quick-action-icon" style={{ background: act.bg, color: act.color }}>
                  <Icon size={21} />
                </div>
                <div>
                  <strong>{act.title}</strong>
                  <span>{act.desc}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Schemes */}
      <section className="stack-md">
        <div className="page-intro">
          <div>
            <h3 style={{ fontSize: '1.18rem', fontWeight: 800 }}>{t.dashboard.featuredTitle}</h3>
            <p style={{ fontSize: '0.86rem' }}>{t.dashboard.featuredSub}</p>
          </div>
          <button className="btn btn-outline btn-sm" onClick={() => navigate('schemes')}>
            <span>{t.dashboard.viewAllSchemes}</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid-3">
          {featuredSchemes.map((scheme) => (
            <SchemeCard key={scheme.id} scheme={scheme} />
          ))}
        </div>
      </section>

      {/* Analytics + Impact Row */}
      <section className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">{t.dashboard.chartTitle}</div>
              <div className="card-subtitle">{t.dashboard.chartSub}</div>
            </div>
            <span className="badge badge-navy">{SCHEMES.length} Total</span>
          </div>

          <div className="chart-bars">
            {categoryCounts.map((row) => (
              <div key={row.cat} className="chart-bar-row">
                <span className="chart-bar-label">{row.label}</span>
                <div className="chart-bar-track">
                  <div
                    className="chart-bar-fill"
                    style={{
                      width: `${Math.max(12, (row.count / maxCount) * 100)}%`,
                      background: row.color,
                    }}
                  />
                </div>
                <span className="chart-bar-value">{row.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card-header" style={{ marginBottom: 0 }}>
            <div>
              <div className="card-title">{t.dashboard.impactTitle}</div>
              <div className="card-subtitle">{t.portalLabel}</div>
            </div>
            <span className="badge badge-green">DPI Ready</span>
          </div>

          <ul className="detail-list" style={{ gap: 12 }}>
            {t.dashboard.impactItems.map((item) => (
              <li key={item} style={{ alignItems: 'center', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                <CheckCircle2 size={18} color="var(--green-600)" style={{ flexShrink: 0 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div
            style={{
              marginTop: 'auto',
              padding: 16,
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-surface-alt)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.82rem', fontWeight: 700 }}>
              <span>{t.documents.readinessTitle}</span>
              <span style={{ color: 'var(--green-600)' }}>{docsReadinessPct}%</span>
            </div>
            <ProgressBar value={docsReadinessPct} />
          </div>
        </div>
      </section>
    </div>
  );
}
