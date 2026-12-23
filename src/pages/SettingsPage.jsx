import React from 'react';
import {
  User,
  Volume2,
  Eye,
  Bell,
  ShieldAlert,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../data/translations';

export function SettingsPage() {
  const {
    t,
    language,
    setLanguage,
    settings,
    setSettings,
    profile,
    setProfile,
    clearConversations,
    resetDocs,
    resetAllDemo,
  } = useApp();

  const toggleSetting = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="stack-lg">
      <div className="page-intro">
        <div>
          <h2>{t.settings.title}</h2>
          <p>{t.settings.subtitle}</p>
        </div>
      </div>

      <div className="grid-2">
        {/* Profile & Language */}
        <div className="card stack-md">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <User size={19} color="var(--navy-600)" />
            <h3 className="card-title">{t.settings.profileTitle}</h3>
          </div>

          <div className="input-group">
            <label className="input-label">{t.settings.profileName}</label>
            <input
              type="text"
              className="input"
              value={profile.name}
              onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
            />
          </div>

          <div className="input-group">
            <label className="input-label">{t.settings.profileState}</label>
            <select
              className="select"
              value={profile.state}
              onChange={(e) => setProfile((p) => ({ ...p, state: e.target.value }))}
            >
              <option value="Gujarat">Gujarat</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Rajasthan">Rajasthan</option>
              <option value="Delhi NCR">Delhi NCR</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Uttar Pradesh">Uttar Pradesh</option>
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">{t.nav.language}</label>
            <div className="chip-row">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  className={`chip ${language === lang.code ? 'active' : ''}`}
                  onClick={() => setLanguage(lang.code)}
                >
                  {lang.nativeName} ({lang.name})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Voice Preferences */}
        <div className="card stack-md">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Volume2 size={19} color="var(--saffron-500)" />
            <h3 className="card-title">{t.settings.voiceTitle}</h3>
          </div>

          <div className="setting-row">
            <div>
              <strong>{t.settings.autoSpeak}</strong>
              <span>{t.settings.autoSpeakDesc}</span>
            </div>
            <button
              type="button"
              className={`toggle-switch ${settings.autoSpeak ? 'on' : ''}`}
              onClick={() => toggleSetting('autoSpeak')}
              aria-pressed={settings.autoSpeak}
              aria-label={t.settings.autoSpeak}
            />
          </div>

          <div className="input-group" style={{ paddingTop: 6 }}>
            <label className="input-label">
              {t.settings.speechRate}:{' '}
              <strong style={{ color: 'var(--saffron-600)' }}>
                {settings.speechRate.toFixed(1)}x
              </strong>
            </label>
            <input
              type="range"
              min={0.7}
              max={1.4}
              step={0.1}
              value={settings.speechRate}
              onChange={(e) =>
                setSettings((s) => ({ ...s, speechRate: Number(e.target.value) }))
              }
              style={{ accentColor: 'var(--saffron-500)' }}
            />
          </div>
        </div>

        {/* Accessibility & Display */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <Eye size={19} color="var(--green-600)" />
            <h3 className="card-title">{t.settings.accessibilityTitle}</h3>
          </div>

          <div className="setting-row">
            <div>
              <strong>{t.settings.darkMode}</strong>
              <span>{t.settings.darkModeDesc}</span>
            </div>
            <button
              type="button"
              className={`toggle-switch ${settings.darkMode ? 'on' : ''}`}
              onClick={() => toggleSetting('darkMode')}
              aria-pressed={settings.darkMode}
              aria-label={t.settings.darkMode}
            />
          </div>

          <div className="setting-row">
            <div>
              <strong>{t.settings.reducedMotion}</strong>
              <span>{t.settings.reducedMotionDesc}</span>
            </div>
            <button
              type="button"
              className={`toggle-switch ${settings.reducedMotion ? 'on' : ''}`}
              onClick={() => toggleSetting('reducedMotion')}
              aria-pressed={settings.reducedMotion}
              aria-label={t.settings.reducedMotion}
            />
          </div>

          <div style={{ paddingTop: 14 }}>
            <label className="input-label" style={{ display: 'block', marginBottom: 8 }}>
              {t.settings.fontScale}
            </label>
            <div className="chip-row">
              {[
                { key: 'normal', label: t.settings.fontNormal },
                { key: 'large', label: t.settings.fontLarge },
                { key: 'xlarge', label: t.settings.fontXLarge },
              ].map((opt) => (
                <button
                  key={opt.key}
                  className={`chip ${settings.fontScale === opt.key ? 'active' : ''}`}
                  onClick={() => setSettings((s) => ({ ...s, fontScale: opt.key }))}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <Bell size={19} color="var(--blue-600)" />
            <h3 className="card-title">{t.settings.notificationsTitle}</h3>
          </div>

          <div className="setting-row">
            <div>
              <strong>{t.settings.deadlineAlerts}</strong>
              <span>{t.settings.deadlineAlertsDesc}</span>
            </div>
            <button
              type="button"
              className={`toggle-switch ${settings.deadlineAlerts ? 'on' : ''}`}
              onClick={() => toggleSetting('deadlineAlerts')}
              aria-pressed={settings.deadlineAlerts}
              aria-label={t.settings.deadlineAlerts}
            />
          </div>

          <div className="setting-row">
            <div>
              <strong>{t.settings.newSchemeAlerts}</strong>
              <span>{t.settings.newSchemeAlertsDesc}</span>
            </div>
            <button
              type="button"
              className={`toggle-switch ${settings.newSchemeAlerts ? 'on' : ''}`}
              onClick={() => toggleSetting('newSchemeAlerts')}
              aria-pressed={settings.newSchemeAlerts}
              aria-label={t.settings.newSchemeAlerts}
            />
          </div>
        </div>
      </div>

      {/* Data Controls */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <ShieldAlert size={19} color="var(--red-600)" />
          <h3 className="card-title">{t.settings.dataTitle}</h3>
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
          {t.settings.dataDesc}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button className="btn btn-outline btn-sm" onClick={clearConversations}>
            <Trash2 size={14} />
            <span>{t.settings.clearHistory}</span>
          </button>
          <button className="btn btn-outline btn-sm" onClick={resetDocs}>
            <RotateCcw size={14} />
            <span>{t.settings.resetDocs}</span>
          </button>
          <button className="btn btn-danger-outline btn-sm" onClick={resetAllDemo}>
            <RotateCcw size={14} />
            <span>{t.settings.resetAll}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
