import React, { useState, useMemo } from 'react';
import {
  Search,
  Download,
  Trash2,
  ChevronDown,
  ChevronUp,
  MessageSquareText,
  Mic,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../data/translations';
import { EmptyState } from '../components/EmptyState';

export function HistoryPage() {
  const {
    t,
    conversations,
    deleteConversation,
    clearConversations,
    setLanguage,
    setVoiceResumePrompt,
    navigate,
    showToast,
  } = useApp();

  const [search, setSearch] = useState('');
  const [langFilter, setLangFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(conversations[0]?.id || null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return conversations.filter((conv) => {
      if (langFilter !== 'all' && conv.language !== langFilter) return false;
      if (q) {
        const hay = `${conv.title} ${conv.messages.map((m) => m.text).join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [conversations, search, langFilter]);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(conversations, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sarkari-yojana-saathi-history.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Transcript exported as JSON');
  };

  const handleResume = (conv) => {
    const firstUserMsg = conv.messages.find((m) => m.role === 'user')?.text;
    setLanguage(conv.language);
    if (firstUserMsg) setVoiceResumePrompt(firstUserMsg);
    navigate('voice');
  };

  return (
    <div className="stack-lg">
      <div className="page-intro">
        <div>
          <h2>{t.history.title}</h2>
          <p>{t.history.subtitle}</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            className="btn btn-outline btn-sm"
            onClick={handleExport}
            disabled={conversations.length === 0}
          >
            <Download size={14} />
            <span>{t.common.export}</span>
          </button>
          <button
            className="btn btn-danger-outline btn-sm"
            onClick={clearConversations}
            disabled={conversations.length === 0}
          >
            <Trash2 size={14} />
            <span>{t.common.clearAll}</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <div className="search-input-wrap" style={{ minWidth: 240 }}>
          <Search size={17} className="search-icon" />
          <input
            type="text"
            className="input"
            placeholder={t.history.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="chip-row">
          <button
            className={`chip ${langFilter === 'all' ? 'active' : ''}`}
            onClick={() => setLangFilter('all')}
          >
            {t.common.all} ({conversations.length})
          </button>
          {SUPPORTED_LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              className={`chip ${langFilter === lang.code ? 'active' : ''}`}
              onClick={() => setLangFilter(lang.code)}
            >
              {lang.nativeName}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={MessageSquareText}
          title={t.history.emptyTitle}
          description={t.history.emptyDesc}
          action={
            <button className="btn btn-saffron btn-sm" onClick={() => navigate('voice')}>
              <Mic size={15} />
              <span>{t.dashboard.ctaVoice}</span>
            </button>
          }
        />
      ) : (
        <div className="stack-md">
          {filtered.map((conv) => {
            const isOpen = expandedId === conv.id;
            const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === conv.language);
            return (
              <div key={conv.id} className="history-card">
                <div
                  className="history-head"
                  onClick={() => setExpandedId(isOpen ? null : conv.id)}
                >
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                      <span className="badge badge-saffron">{langMeta?.nativeName || conv.language}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{conv.date}</span>
                      <span className="badge badge-navy">
                        {conv.messages.length} {t.history.messagesCount}
                      </span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.96rem', color: 'var(--text-primary)' }}>
                      {conv.title}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleResume(conv);
                      }}
                    >
                      <Mic size={14} />
                      <span>{t.history.resumeBtn}</span>
                    </button>
                    <button
                      className="header-icon-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteConversation(conv.id);
                      }}
                      aria-label={t.common.delete}
                    >
                      <Trash2 size={15} color="var(--red-600)" />
                    </button>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </div>

                {isOpen && (
                  <div className="history-body">
                    {conv.messages.map((msg, i) => (
                      <div key={i} className={`history-msg ${msg.role}`}>
                        <div>{msg.text}</div>
                        <div style={{ fontSize: '0.68rem', opacity: 0.72, marginTop: 4 }}>
                          {msg.role === 'user' ? t.common.citizenName : t.brandName} · {msg.time}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
