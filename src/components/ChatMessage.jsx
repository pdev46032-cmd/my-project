import React from 'react';
import {
  Bot,
  User,
  Mic,
  Keyboard,
  Volume2,
  Square,
  Copy,
  ExternalLink,
  FileText,
} from 'lucide-react';
import { SCHEMES } from '../data/schemes';

export function ChatMessage({
  msg,
  language,
  t,
  isPlaying,
  onPlayToggle,
  onCopy,
  onSelectScheme,
}) {
  const isUser = msg.role === 'user';

  return (
    <div className={`chat-bubble-row ${msg.role}`}>
      <div className={`chat-avatar ${msg.role}`}>
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </div>
      <div style={{ minWidth: 0 }}>
        <div className="chat-bubble">
          <div>{msg.text}</div>

          {!isUser && msg.schemeIds && msg.schemeIds.length > 0 && (
            <div className="chat-scheme-chip-list">
              {msg.schemeIds.map((sid) => {
                const scheme = SCHEMES.find((s) => s.id === sid);
                if (!scheme) return null;
                return (
                  <button
                    key={sid}
                    type="button"
                    className="badge badge-saffron"
                    style={{ cursor: 'pointer', padding: '6px 10px' }}
                    onClick={() => onSelectScheme(scheme)}
                  >
                    <span>{scheme.name[language]}</span>
                    <ExternalLink size={11} />
                  </button>
                );
              })}
            </div>
          )}

          {!isUser && msg.docNames && msg.docNames.length > 0 && (
            <div className="chat-scheme-chip-list">
              {msg.docNames.map((docName) => (
                <span key={docName} className="badge badge-navy" style={{ padding: '4px 9px' }}>
                  <FileText size={11} />
                  {docName}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className={`chat-meta-row ${msg.role}`}>
          {isUser && msg.inputType && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
              {msg.inputType === 'voice' ? <Mic size={11} /> : <Keyboard size={11} />}
              {msg.inputType === 'voice' ? t.voice.voiceTag : t.voice.typedTag}
            </span>
          )}
          {isUser && typeof msg.confidence === 'number' && (
            <span>· {msg.confidence}% {t.voice.confidenceLabel}</span>
          )}
          <span>{msg.time}</span>

          {!isUser && (
            <>
              <button
                type="button"
                className={`chat-action-btn ${isPlaying ? 'playing' : ''}`}
                onClick={() => onPlayToggle(msg)}
                aria-label={isPlaying ? t.common.stopAudio : t.common.listen}
              >
                {isPlaying ? <Square size={11} fill="currentColor" /> : <Volume2 size={12} />}
                <span>{isPlaying ? t.common.stopAudio : t.common.listen}</span>
              </button>
              <button
                type="button"
                className="chat-action-btn"
                onClick={() => onCopy(msg.text)}
                aria-label={t.voice.copyBtn}
              >
                <Copy size={11} />
                <span>{t.voice.copyBtn}</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
