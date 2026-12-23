import React from 'react';
import { Mic, Volume2, ShieldCheck, ShieldAlert, CheckCircle2, AlertTriangle } from 'lucide-react';

function formatTimer(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export function VoiceStatusBar({
  voiceState,
  elapsedSeconds,
  langMeta,
  t,
  sttSupported,
  ttsSupported,
  permissionState,
  voiceAvailableForLang,
  matchedVoiceName,
}) {
  const statusLabel =
    voiceState === 'listening'
      ? t.voice.listening
      : voiceState === 'speaking'
      ? t.voice.speaking
      : t.voice.ready;

  const dotClass =
    voiceState === 'listening'
      ? 'listening'
      : voiceState === 'speaking'
      ? 'speaking'
      : 'ready';

  const permText =
    permissionState === 'granted'
      ? t.voice.permGranted
      : permissionState === 'denied'
      ? t.voice.permDenied
      : t.voice.permPrompt;

  return (
    <div className="voice-status-bar" role="status" aria-live="polite">
      <div className="voice-status-indicator">
        <span className={`status-pulse-dot ${dotClass}`} />
        <span>{statusLabel}</span>
        {voiceState === 'listening' && (
          <span className="rec-timer-pill">
            <span className="rec-dot" />
            {t.voice.recordingLabel} {formatTimer(elapsedSeconds)}
          </span>
        )}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        <span className={`badge ${sttSupported ? 'badge-green' : 'badge-amber'}`}>
          {sttSupported ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
          {t.voice.sttLabel}: {sttSupported ? t.voice.supported : t.voice.unavailable}
        </span>

        <span
          className={`badge ${
            permissionState === 'denied'
              ? 'badge-red'
              : permissionState === 'granted'
              ? 'badge-green'
              : 'badge-navy'
          }`}
        >
          {permissionState === 'denied' ? <ShieldAlert size={12} /> : <ShieldCheck size={12} />}
          {t.voice.permLabel}: {permText}
        </span>

        <span
          className={`badge ${
            !ttsSupported || voiceAvailableForLang === false ? 'badge-amber' : 'badge-blue'
          }`}
          title={matchedVoiceName || langMeta.speechCode}
        >
          <Volume2 size={12} />
          {t.voice.ttsLabel}: {langMeta.speechCode}
        </span>

        <span className="badge badge-saffron">
          <Mic size={12} />
          {langMeta.nativeName}
        </span>
      </div>
    </div>
  );
}
