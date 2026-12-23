import { useState, useEffect, useRef, useCallback } from 'react';

const ERROR_KEYS = {
  'not-allowed': 'errPermissionDenied',
  'service-not-allowed': 'errPermissionDenied',
  'audio-capture': 'errNoMic',
  'no-speech': 'errNoSpeech',
  network: 'errNetwork',
  'language-not-supported': 'errLangUnsupported',
};

/**
 * Selects the best available SpeechSynthesisVoice for a BCP-47 locale (e.g. 'hi-IN', 'gu-IN', 'en-IN').
 */
export function findBestVoice(voices, locale) {
  if (!voices || voices.length === 0 || !locale) return null;
  const target = locale.toLowerCase();
  const baseLang = target.split('-')[0];

  // 1. Exact locale match (prefer Google / Microsoft natural online voices if multiple exist)
  const exact = voices.filter((v) => v.lang.toLowerCase() === target);
  if (exact.length > 0) {
    return exact.find((v) => /google|natural|neural|online/i.test(v.name)) || exact[0];
  }

  // 2. Prefix match (e.g. 'hi' matches 'hi-IN' or 'hi')
  const byPrefix = voices.filter((v) => v.lang.toLowerCase().startsWith(baseLang));
  if (byPrefix.length > 0) {
    return byPrefix[0];
  }

  // 3. Name match fallback (some OS voices label lang generically)
  const nameKeywords = {
    hi: /hindi|हिन्दी/i,
    gu: /gujarati|ગુજરાતી/i,
    en: /english/i,
  };
  const kw = nameKeywords[baseLang];
  if (kw) {
    return voices.find((v) => kw.test(v.name)) || null;
  }

  return null;
}

/**
 * Reusable hook wrapping the browser Web Speech API:
 * - SpeechRecognition (STT) with live interim transcript, confidence & error handling
 * - SpeechSynthesis (TTS) with regional voice selection & playback callbacks
 * - Microphone permission state inspection
 */
export function useVoiceAssistant({ langCode = 'en-IN', speechRate = 1, onFinalTranscript }) {
  const [sttSupported, setSttSupported] = useState(false);
  const [ttsSupported, setTtsSupported] = useState(false);
  const [voices, setVoices] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingId, setSpeakingId] = useState(null);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [finalTranscript, setFinalTranscript] = useState('');
  const [confidence, setConfidence] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [errorKey, setErrorKey] = useState(null);
  const [errorCode, setErrorCode] = useState(null);
  const [permissionState, setPermissionState] = useState('unknown'); // unknown | prompt | granted | denied

  const recognitionRef = useRef(null);
  const timerRef = useRef(null);
  const onFinalRef = useRef(onFinalTranscript);
  const latestInterimRef = useRef('');

  useEffect(() => {
    onFinalRef.current = onFinalTranscript;
  }, [onFinalTranscript]);

  // Detect browser support & load voices
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    setSttSupported(Boolean(SR));

    const hasTTS = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance !== 'undefined';
    setTtsSupported(hasTTS);

    if (hasTTS) {
      const loadVoices = () => {
        const list = window.speechSynthesis.getVoices() || [];
        setVoices(list);
      };
      loadVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
      return () => {
        window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      };
    }
  }, []);

  // Inspect microphone permission when Permissions API is supported
  useEffect(() => {
    if (typeof navigator === 'undefined' || !navigator.permissions?.query) return;
    let statusObj = null;
    navigator.permissions
      .query({ name: 'microphone' })
      .then((status) => {
        statusObj = status;
        setPermissionState(status.state);
        status.onchange = () => setPermissionState(status.state);
      })
      .catch(() => {
        // Firefox/Safari may throw for microphone permission query
      });
    return () => {
      if (statusObj) statusObj.onchange = null;
    };
  }, []);

  // Track recording elapsed seconds
  useEffect(() => {
    if (isListening) {
      setElapsedSeconds(0);
      timerRef.current = setInterval(() => {
        setElapsedSeconds((s) => s + 1);
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isListening]);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setSpeakingId(null);
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore if already stopped
      }
    }
    setIsListening(false);
  }, []);

  // Clean up on unmount or language change
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Stop active listening if user changes language mid-recording
  useEffect(() => {
    if (isListening) {
      stopListening();
    }
    setErrorKey(null);
    setErrorCode(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [langCode]);

  const matchedVoice = findBestVoice(voices, langCode);
  const voiceAvailableForLang = voices.length === 0 ? null : Boolean(matchedVoice);

  const speak = useCallback(
    (text, { messageId = null, langOverride } = {}) => {
      if (!ttsSupported || !text) return false;
      window.speechSynthesis.cancel();

      const targetLang = langOverride || langCode;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = targetLang;
      utterance.rate = Math.max(0.5, Math.min(2, speechRate || 1));

      const voice = findBestVoice(window.speechSynthesis.getVoices(), targetLang);
      if (voice) {
        utterance.voice = voice;
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
        setSpeakingId(messageId);
      };
      utterance.onend = () => {
        setIsSpeaking(false);
        setSpeakingId(null);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setSpeakingId(null);
      };

      window.speechSynthesis.speak(utterance);
      return true;
    },
    [ttsSupported, langCode, speechRate]
  );

  const clearError = useCallback(() => {
    setErrorKey(null);
    setErrorCode(null);
  }, []);

  const clearTranscript = useCallback(() => {
    setInterimTranscript('');
    setFinalTranscript('');
    setConfidence(null);
    latestInterimRef.current = '';
  }, []);

  const startListening = useCallback(() => {
    clearError();
    clearTranscript();

    const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SR) {
      setErrorKey('errSttUnsupported');
      setErrorCode('not-supported');
      return;
    }

    // Stop TTS so mic doesn't capture assistant speech
    stopSpeaking();

    try {
      const recognition = new SR();
      recognition.lang = langCode;
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setPermissionState((p) => (p === 'denied' ? 'denied' : 'granted'));
      };

      recognition.onresult = (event) => {
        let interim = '';
        let finalText = '';
        let bestConf = null;

        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const result = event.results[i];
          const transcript = result[0]?.transcript || '';
          if (result.isFinal) {
            finalText += transcript;
            if (typeof result[0]?.confidence === 'number' && result[0].confidence > 0) {
              bestConf = Math.round(result[0].confidence * 100);
            }
          } else {
            interim += transcript;
          }
        }

        if (interim) {
          latestInterimRef.current = interim;
          setInterimTranscript(interim);
        }

        if (finalText.trim()) {
          const cleaned = finalText.trim();
          latestInterimRef.current = '';
          setInterimTranscript('');
          setFinalTranscript(cleaned);
          if (bestConf !== null) setConfidence(bestConf);
          onFinalRef.current?.(cleaned, bestConf);
        }
      };

      recognition.onerror = (event) => {
        const code = event?.error || 'unknown';
        setIsListening(false);
        if (code === 'aborted') return;

        if (code === 'not-allowed' || code === 'service-not-allowed') {
          setPermissionState('denied');
        }
        setErrorCode(code);
        setErrorKey(ERROR_KEYS[code] || 'errGeneric');
      };

      recognition.onend = () => {
        setIsListening(false);
        // If user stopped manually while interim words were present, keep them visible
        if (latestInterimRef.current.trim()) {
          setFinalTranscript((prev) => prev || latestInterimRef.current.trim());
          setInterimTranscript('');
          latestInterimRef.current = '';
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
      setErrorKey('errStartFailed');
      setErrorCode('start-failed');
    }
  }, [langCode, clearError, clearTranscript, stopSpeaking]);

  return {
    sttSupported,
    ttsSupported,
    voicesCount: voices.length,
    matchedVoice,
    voiceAvailableForLang,
    isListening,
    isSpeaking,
    speakingId,
    interimTranscript,
    finalTranscript,
    confidence,
    elapsedSeconds,
    errorKey,
    errorCode,
    permissionState,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
    clearError,
    clearTranscript,
  };
}
