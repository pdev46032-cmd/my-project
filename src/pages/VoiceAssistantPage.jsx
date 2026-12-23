import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Send, Mic, Square, Volume2, VolumeX, Save, Trash2,
  RotateCcw, Sparkles, Bot, AlertCircle, AlertTriangle,
  X, CheckCircle2,
} from 'lucide-react';

import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../data/translations';
import { useVoiceAssistant } from '../hooks/useVoiceAssistant';
import { VoiceVisualizer } from '../components/VoiceVisualizer';
import { VoiceStatusBar } from '../components/VoiceStatusBar';
import { ChatMessage } from '../components/ChatMessage';

function getTimeNow() {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function makeGreeting(text) {
  return {
    id: `greet-${Date.now()}`,
    role: 'ai',
    text,
    time: getTimeNow(),
    schemeIds: [],
    docNames: [],
  };
}

export function VoiceAssistantPage() {
  const {
    language,
    setLanguage,
    currentLangMeta,
    t,
    settings,
    setSettings,
    setSelectedScheme,
    addConversation,
    voiceResumePrompt,
    setVoiceResumePrompt,
    showToast,
  } = useApp();

  const [messages, setMessages] = useState(() => [
    makeGreeting(t.voice.greeting),
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const endRef = useRef(null);
  const autoSpeakRef = useRef(settings.autoSpeak);
  const langRef = useRef(language);
  const langCodeRef = useRef(currentLangMeta.speechCode);

  useEffect(() => {
    autoSpeakRef.current = settings.autoSpeak;
  }, [settings.autoSpeak]);

  useEffect(() => {
    langRef.current = language;
    langCodeRef.current = currentLangMeta.speechCode;
  }, [language, currentLangMeta.speechCode]);

  const voice = useVoiceAssistant({
    langCode: currentLangMeta.speechCode,
    speechRate: settings.speechRate,
    onFinalTranscript: (transcript, conf) => {
      sendMessageInternal(transcript, 'voice', conf, voice.speak);
    },
  });

  const sendMessageInternal = useCallback(async (
    text,
    inputType = 'text',
    confidenceScore = null,
    speakFn
  ) => {
    const cleaned = (text || '').trim();
    if (!cleaned || loading) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      inputType,
      confidence: confidenceScore,
      text: cleaned,
      time: getTimeNow(),
    };

    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: cleaned,
          language: langRef.current,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Gemini API request failed');
      }

      const replyText = data.reply || 'मुझे कोई जवाब नहीं मिला।';

      const aiMsg = {
        id: `a-${Date.now()}`,
        role: 'ai',
        text: replyText,
        time: getTimeNow(),
        schemeIds: [],
        docNames: [],
      };

      setMessages(prev => [...prev, aiMsg]);

      if (autoSpeakRef.current && speakFn) {
        speakFn(replyText, {
          messageId: aiMsg.id,
          langOverride: langCodeRef.current,
        });
      }
    } catch (error) {
      console.error('Chat Error:', error);

      const errorMsg = {
        id: `err-${Date.now()}`,
        role: 'ai',
        text: 'माफ कीजिए, Gemini AI से कनेक्शन नहीं हो पाया। कृपया Backend Server और API Key चेक करें।',
        time: getTimeNow(),
        schemeIds: [],
        docNames: [],
      };

      setMessages(prev => [...prev, errorMsg]);
      showToast('Gemini connection failed', 'warning');
    } finally {
      setLoading(false);
    }
  }, [loading, showToast]);

  useEffect(() => {
    setMessages(prev => {
      if (!prev.some(m => m.role === 'user')) {
        return [makeGreeting(t.voice.greeting)];
      }
      return prev;
    });
  }, [t.voice.greeting]);

  useEffect(() => {
    if (voiceResumePrompt) {
      sendMessageInternal(voiceResumePrompt, 'text', null, voice.speak);
      setVoiceResumePrompt(null);
    }
  }, [voiceResumePrompt, sendMessageInternal, setVoiceResumePrompt, voice.speak]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, voice.interimTranscript]);

  const handleFormSubmit = e => {
    e.preventDefault();
    if (!input.trim()) return;

    sendMessageInternal(input, 'text', null, voice.speak);
    setInput('');
    voice.clearTranscript();
  };

  const handleToggleMic = () => {
    if (voice.isSpeaking) {
      voice.stopSpeaking();
    } else if (voice.isListening) {
      voice.stopListening();
    } else {
      voice.startListening();
    }
  };

  const handleSendPendingTranscript = () => {
    const pending = (
      voice.interimTranscript || voice.finalTranscript
    ).trim();

    if (!pending) return;

    voice.stopListening();
    sendMessageInternal(pending, 'voice', voice.confidence, voice.speak);
    voice.clearTranscript();
  };

  const handlePlayToggle = msg => {
    if (voice.speakingId === msg.id) {
      voice.stopSpeaking();
    } else {
      voice.speak(msg.text, {
        messageId: msg.id,
        langOverride: currentLangMeta.speechCode,
      });
    }
  };

  const handleCopy = async text => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t.voice.copiedToast);
    } catch {
      showToast('Copy failed', 'warning');
    }
  };

  const handleClearConversation = () => {
    voice.stopSpeaking();
    voice.stopListening();
    voice.clearTranscript();
    voice.clearError();
    setMessages([makeGreeting(t.voice.greeting)]);
    showToast(t.voice.clearedToast, 'warning');
  };

  const handleSaveSession = () => {
    const userMsgs = messages.filter(m => m.role === 'user');

    if (!userMsgs.length) {
      showToast('Ask a question first to save this session', 'warning');
      return;
    }

    addConversation({
      id: `conv-${Date.now()}`,
      language,
      title: userMsgs[0].text.slice(0, 52),
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      recommendedIds: [],
      messages,
    });
  };

  const visualState = voice.isListening
    ? 'listening'
    : voice.isSpeaking
      ? 'speaking'
      : 'idle';

  const statusLabel = voice.isListening
    ? t.voice.listening
    : voice.isSpeaking
      ? t.voice.speaking
      : t.voice.ready;

  const liveTranscriptText =
    voice.interimTranscript || voice.finalTranscript;

  const userMessageCount = messages.filter(
    m => m.role === 'user'
  ).length;

  return (
    <div className="stack-lg">
      <div className="page-intro">
        <div>
          <h2>{t.voice.title}</h2>
          <p>{t.voice.subtitle}</p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn btn-outline btn-sm" onClick={handleClearConversation}>
            <Trash2 size={15} />
            {t.voice.clearChat}
          </button>

          <button className="btn btn-outline btn-sm" onClick={handleClearConversation}>
            <RotateCcw size={15} />
            {t.voice.newChat}
          </button>

          <button
            className="btn btn-green btn-sm"
            onClick={handleSaveSession}
            disabled={!userMessageCount}
          >
            <Save size={15} />
            {t.voice.saveChat}
          </button>
        </div>
      </div>

      <VoiceStatusBar
        voiceState={visualState}
        elapsedSeconds={voice.elapsedSeconds}
        langMeta={currentLangMeta}
        t={t}
        sttSupported={voice.sttSupported}
        ttsSupported={voice.ttsSupported}
        permissionState={voice.permissionState}
        voiceAvailableForLang={voice.voiceAvailableForLang}
        matchedVoiceName={voice.matchedVoice?.name}
      />

      {!voice.sttSupported && (
        <div className="voice-alert-banner warning">
          <AlertTriangle size={18} />
          {t.voice.speechUnsupported}
        </div>
      )}

      {voice.errorKey && (
        <div className="voice-alert-banner" role="alert">
          <AlertCircle size={18} />
          <div>{t.voice[voice.errorKey] || t.voice.errGeneric}</div>
          <button className="voice-alert-close" onClick={voice.clearError}>
            <X size={16} />
          </button>
        </div>
      )}

      <div className="voice-layout">
        <div className="stack-md">
          <div className="voice-orb-stage">
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
              {SUPPORTED_LANGUAGES.map(lang => (
                <button
                  key={lang.code}
                  className="badge"
                  onClick={() => setLanguage(lang.code)}
                >
                  {lang.nativeName} ({lang.shortLabel})
                </button>
              ))}
            </div>

            <VoiceVisualizer
              state={visualState}
              onToggle={handleToggleMic}
              ariaLabel={voice.isListening ? t.voice.stopRecording : t.voice.tapToSpeak}
            />

            <div>
              <strong>{statusLabel}</strong>
              <div>{currentLangMeta.speechCode}</div>
            </div>

            <div className="capability-pills">
              <span className="capability-pill">
                STT {voice.sttSupported ? 'Web Speech' : 'N/A'}
              </span>
              <span className="capability-pill">
                TTS {voice.ttsSupported ? 'Available' : 'N/A'}
              </span>
            </div>

            <button
              className="btn btn-sm"
              onClick={() => {
                if (settings.autoSpeak) voice.stopSpeaking();
                setSettings(s => ({ ...s, autoSpeak: !s.autoSpeak }));
              }}
            >
              {settings.autoSpeak ? <Volume2 size={15} /> : <VolumeX size={15} />}
              Auto Speak: {settings.autoSpeak ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="card">
            <div style={{ fontWeight: 700, marginBottom: 12 }}>
              <Sparkles size={16} /> {t.voice.quickPromptsTitle}
            </div>

            <div className="stack-sm">
              {t.voice.prompts.map(prompt => (
                <button
                  key={prompt}
                  className="chip"
                  onClick={() => sendMessageInternal(prompt, 'text', null, voice.speak)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="card chat-panel chat-panel-upgraded">
          <div className="chat-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="chat-avatar ai">
                <Bot size={18} />
              </div>
              <div>
                <strong>{t.brandName} AI</strong>
                <div>{statusLabel} · {currentLangMeta.nativeName}</div>
              </div>
            </div>

            <span className="badge badge-navy">
              {messages.length} {t.history.messagesCount}
            </span>
          </div>

          <div className="chat-messages">
            {messages.map(msg => (
              <ChatMessage
                key={msg.id}
                msg={msg}
                language={language}
                t={t}
                isPlaying={voice.speakingId === msg.id}
                onPlayToggle={handlePlayToggle}
                onCopy={handleCopy}
                onSelectScheme={setSelectedScheme}
              />
            ))}

            {loading && (
              <div className="chat-message">
                Gemini AI जवाब तैयार कर रहा है...
              </div>
            )}

            <div ref={endRef} />
          </div>

          <div className={`live-transcript-box ${voice.isListening ? 'active' : ''}`}>
            <div className="live-transcript-head">
              <span><Mic size={13} /> {t.voice.transcriptLabel}</span>

              {liveTranscriptText && (
                <button
                  className="btn btn-green btn-sm"
                  onClick={handleSendPendingTranscript}
                >
                  {t.voice.sendTranscript}
                </button>
              )}
            </div>

            <div className="live-transcript-text">
              {liveTranscriptText || t.voice.transcriptEmpty}
            </div>
          </div>

          <form className="chat-input-bar" onSubmit={handleFormSubmit}>
            <button
              type="button"
              className="chat-mic-inline"
              onClick={handleToggleMic}
            >
              {voice.isListening ? <Square size={15} /> : <Mic size={17} />}
              {voice.isListening ? t.voice.stopBtnInline : t.voice.micBtnInline}
            </button>

            <input
              className="input"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={t.voice.inputPlaceholder}
            />

            <button
              type="submit"
              className="btn btn-primary"
              disabled={!input.trim() || loading}
            >
              <Send size={16} />
              {t.voice.send}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}