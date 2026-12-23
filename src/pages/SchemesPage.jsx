import React, { useState, useMemo } from 'react';
import { Search, LayoutGrid, List, Bookmark, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SCHEMES } from '../data/schemes';
import { SchemeCard } from '../components/SchemeCard';
import { EmptyState } from '../components/EmptyState';

export function SchemesPage() {
  const { language, t, savedSchemes, toggleSaveScheme, setSelectedScheme } = useApp();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [level, setLevel] = useState('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [viewMode, setViewMode] = useState('cards');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SCHEMES.filter((scheme) => {
      if (category !== 'all' && scheme.category !== category) return false;
      if (level !== 'all' && scheme.level !== level) return false;
      if (savedOnly && !savedSchemes.includes(scheme.id)) return false;
      if (q) {
        const text = `${scheme.name.en} ${scheme.name.hi} ${scheme.name.gu} ${scheme.ministry.en} ${scheme.summary.en} ${scheme.summary.hi} ${scheme.summary.gu}`.toLowerCase();
        return text.includes(q);
      }
      return true;
    });
  }, [search, category, level, savedOnly, savedSchemes]);

  return (
    <div className="stack-lg">
      <div className="page-intro">
        <div>
          <h2>{t.schemes.title}</h2>
          <p>{t.schemes.subtitle}</p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            className={`btn btn-sm ${viewMode === 'cards' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setViewMode('cards')}
          >
            <LayoutGrid size={15} />
            <span>{t.schemes.cardView}</span>
          </button>
          <button
            className={`btn btn-sm ${viewMode === 'table' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setViewMode('table')}
          >
            <List size={15} />
            <span>{t.schemes.tableView}</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card stack-md">
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <div className="search-input-wrap" style={{ minWidth: 240 }}>
            <Search size={17} className="search-icon" />
            <input
              type="text"
              className="input"
              placeholder={t.schemes.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="select"
            style={{ width: 'auto', minWidth: 160 }}
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="all">{t.common.all}</option>
            <option value="central">{t.common.central}</option>
            <option value="state">{t.common.state}</option>
          </select>

          <button
            className={`btn ${savedOnly ? 'btn-saffron' : 'btn-outline'}`}
            onClick={() => setSavedOnly((v) => !v)}
          >
            <Bookmark size={16} fill={savedOnly ? 'currentColor' : 'none'} />
            <span>
              {t.schemes.savedOnly} ({savedSchemes.length})
            </span>
          </button>
        </div>

        <div className="chip-row">
          {Object.entries(t.categories).map(([key, label]) => (
            <button
              key={key}
              className={`chip ${category === key ? 'active' : ''}`}
              onClick={() => setCategory(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title={t.common.noResults} description={t.common.noResultsDesc} />
      ) : viewMode === 'cards' ? (
        <div className="grid-3">
          {filtered.map((scheme) => (
            <SchemeCard key={scheme.id} scheme={scheme} />
          ))}
        </div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Scheme</th>
                  <th>{t.schemes.levelLabel}</th>
                  <th>{t.schemes.categoryLabel}</th>
                  <th>{t.schemes.benefitLabel}</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((scheme) => {
                  const isSaved = savedSchemes.includes(scheme.id);
                  return (
                    <tr key={scheme.id}>
                      <td>
                        <div style={{ fontWeight: 700 }}>{scheme.name[language]}</div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                          {scheme.ministry[language]}
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${scheme.level === 'central' ? 'badge-navy' : 'badge-saffron'}`}>
                          {scheme.level === 'central' ? t.common.central : t.common.state}
                        </span>
                      </td>
                      <td>
                        <span className="badge badge-blue">{t.categories[scheme.category]}</span>
                      </td>
                      <td style={{ fontWeight: 700, color: 'var(--green-600)' }}>{scheme.benefitShort}</td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'inline-flex', gap: 6 }}>
                          <button
                            className={`bookmark-btn ${isSaved ? 'saved' : ''}`}
                            onClick={() => toggleSaveScheme(scheme.id)}
                          >
                            <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
                          </button>
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => setSelectedScheme(scheme)}
                          >
                            <span>{t.common.viewDetails}</span>
                            <ArrowRight size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
