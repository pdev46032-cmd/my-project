import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { translations, SUPPORTED_LANGUAGES } from '../data/translations';
import { SEED_CONVERSATIONS } from '../data/conversations';
import { findBestVoice } from '../hooks/useVoiceAssistant';

const AppContext = createContext(null);

const STORAGE_KEY = 'sarkari_yojana_saathi_state_v1';

const DEFAULT_SETTINGS = {
  autoSpeak: true,
  speechRate: 1,
  darkMode: false,
  reducedMotion: false,
  fontScale: 'normal',
  deadlineAlerts: true,
  newSchemeAlerts: true,
};

const DEFAULT_PROFILE = {
  name: 'Aarav Patel',
  state: 'Gujarat',
};

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function AppProvider({ children }) {
  const initial = useMemo(() => loadSavedState(), []);

  const [language, setLanguage] = useState(initial?.language || 'en');
  const [activePage, setActivePage] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [savedSchemes, setSavedSchemes] = useState(initial?.savedSchemes || ['pm-jay', 'pm-kisan', 'vahli-dikri']);
  const [checkedDocs, setCheckedDocs] = useState(initial?.checkedDocs || ['aadhaar', 'bank-passbook', 'passport-photo']);
  const [conversations, setConversations] = useState(initial?.conversations || SEED_CONVERSATIONS);
  const [settings, setSettings] = useState({ ...DEFAULT_SETTINGS, ...(initial?.settings || {}) });
  const [profile, setProfile] = useState({ ...DEFAULT_PROFILE, ...(initial?.profile || {}) });
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [docFilterSchemeId, setDocFilterSchemeId] = useState('all');
  const [voiceResumePrompt, setVoiceResumePrompt] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          language,
          savedSchemes,
          checkedDocs,
          conversations,
          settings,
          profile,
        })
      );
    } catch {
      // ignore storage quota issues
    }
  }, [language, savedSchemes, checkedDocs, conversations, settings, profile]);

  // Apply theme & accessibility attributes to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', settings.darkMode ? 'dark' : 'light');
    root.setAttribute('data-font-scale', settings.fontScale);
    root.setAttribute('data-reduced-motion', String(settings.reducedMotion));
    root.setAttribute('lang', language);
  }, [settings.darkMode, settings.fontScale, settings.reducedMotion, language]);

  const t = useMemo(() => translations[language] || translations.en, [language]);

  const currentLangMeta = useMemo(
    () => SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0],
    [language]
  );

  const showToast = useCallback((message, variant = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const toggleSaveScheme = useCallback(
    (schemeId) => {
      setSavedSchemes((prev) => {
        const exists = prev.includes(schemeId);
        const next = exists ? prev.filter((id) => id !== schemeId) : [...prev, schemeId];
        showToast(exists ? 'Removed from bookmarks' : 'Scheme bookmarked');
        return next;
      });
    },
    [showToast]
  );

  const toggleDocChecked = useCallback((docId) => {
    setCheckedDocs((prev) =>
      prev.includes(docId) ? prev.filter((id) => id !== docId) : [...prev, docId]
    );
  }, []);

  const addConversation = useCallback(
    (session) => {
      setConversations((prev) => [session, ...prev]);
      showToast('Conversation saved to history');
    },
    [showToast]
  );

  const deleteConversation = useCallback(
    (id) => {
      setConversations((prev) => prev.filter((c) => c.id !== id));
      showToast('Session removed', 'warning');
    },
    [showToast]
  );

  const clearConversations = useCallback(() => {
    setConversations([]);
    showToast('Conversation history cleared', 'warning');
  }, [showToast]);

  const resetDocs = useCallback(() => {
    setCheckedDocs([]);
    showToast('Document checklist reset', 'warning');
  }, [showToast]);

  const resetAllDemo = useCallback(() => {
    setLanguage('en');
    setSavedSchemes(['pm-jay', 'pm-kisan', 'vahli-dikri']);
    setCheckedDocs(['aadhaar', 'bank-passbook', 'passport-photo']);
    setConversations(SEED_CONVERSATIONS);
    setSettings(DEFAULT_SETTINGS);
    setProfile(DEFAULT_PROFILE);
    showToast('Demo data restored to defaults');
  }, [showToast]);

  const speakText = useCallback(
    (text, langOverride) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        showToast('Speech synthesis not supported in this browser', 'warning');
        return false;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const targetMeta =
        SUPPORTED_LANGUAGES.find((l) => l.code === (langOverride || language)) || currentLangMeta;
      utterance.lang = targetMeta.speechCode;
      utterance.rate = settings.speechRate || 1;
      const bestVoice = findBestVoice(window.speechSynthesis.getVoices(), targetMeta.speechCode);
      if (bestVoice) utterance.voice = bestVoice;
      window.speechSynthesis.speak(utterance);
      return true;
    },
    [language, currentLangMeta, settings.speechRate, showToast]
  );

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const navigate = useCallback((page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openDocumentsForScheme = useCallback(
    (schemeId) => {
      setDocFilterSchemeId(schemeId);
      setSelectedScheme(null);
      navigate('documents');
    },
    [navigate]
  );

  const value = {
    language,
    setLanguage,
    currentLangMeta,
    t,
    activePage,
    navigate,
    mobileMenuOpen,
    setMobileMenuOpen,
    savedSchemes,
    toggleSaveScheme,
    checkedDocs,
    toggleDocChecked,
    conversations,
    addConversation,
    deleteConversation,
    clearConversations,
    resetDocs,
    resetAllDemo,
    settings,
    setSettings,
    profile,
    setProfile,
    selectedScheme,
    setSelectedScheme,
    docFilterSchemeId,
    setDocFilterSchemeId,
    openDocumentsForScheme,
    voiceResumePrompt,
    setVoiceResumePrompt,
    speakText,
    stopSpeaking,
    toasts,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
