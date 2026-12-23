import React, { useState, useMemo } from 'react';
import { Search, Sparkles, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SCHEMES } from '../data/schemes';
import { SchemeCard } from '../components/SchemeCard';
import { EmptyState } from '../components/EmptyState';

export function SchemeFinderPage() {
  const { language, t } = useApp();

  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('all');
  const [group, setGroup] = useState('all');
  const [category, setCategory] = useState('all');
  const [income, setIncome] = useState(1000000);

  const rankedSchemes = useMemo(() => {
    const q = query.trim().toLowerCase();

    return SCHEMES.map((scheme) => {
      let score = 55;
      const reasons = [];

      if (level !== 'all') {
        if (scheme.level !== level) return null;
        score += 10;
        reasons.push(level === 'central' ? t.common.central : t.common.state);
      }

      if (category !== 'all') {
        if (scheme.category !== category) return null;
        score += 12;
        reasons.push(t.categories[category]);
      }

      if (group !== 'all') {
        if (scheme.targetGroups.includes(group)) {
          score += 18;
          reasons.push(t.finder.groups[group]);
        } else {
          score -= 22;
        }
      }

      if (income < 1000000) {
        if (income <= scheme.maxIncome) {
          score += 12;
          reasons.push('Income Fit');
        } else {
          score -= 28;
        }
      }

      if (q) {
        const hay = [
          scheme.name.en,
          scheme.name.hi,
          scheme.name.gu,
          scheme.summary.en,
          scheme.summary.hi,
          scheme.summary.gu,
          ...scheme.keywords,
        ]
          .join(' ')
          .toLowerCase();

        const tokens = q.split(/\s+/).filter(Boolean);
        let matches = 0;
        tokens.forEach((tok) => {
          if (hay.includes(tok)) matches += 1;
        });

        if (matches === 0) return null;
        score += Math.min(25, matches * 12);
        reasons.push('Keyword Match');
      }

      return {
        scheme,
        score: Math.max(40, Math.min(99, score)),
        reasons: Array.from(new Set(reasons)).slice(0, 3),
      };
    })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score);
  }, [query, level, group, category, income, t]);

  const handleReset = () => {
    setQuery('');
    setLevel('all');
    setGroup('all');
    setCategory('all');
    setIncome(1000000);
  };

  return (
    <div className="stack-lg">
      <div className="page-intro">
        <div>
          <h2>{t.finder.title}</h2>
          <p>{t.finder.subtitle}</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={handleReset}>
          <RotateCcw size={14} />
          <span>{t.common.reset}</span>
        </button>
      </div>

      {/* Smart Finder Bar */}
      <div className="card stack-md">
        <div className="search-input-wrap">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="input"
            style={{ paddingTop: 13, paddingBottom: 13, fontSize: '0.96rem' }}
            placeholder={t.finder.placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="grid-3">
          <div className="input-group">
            <label className="input-label">{t.finder.govLevel}</label>
            <select className="select" value={level} onChange={(e) => setLevel(e.target.value)}>
              <option value="all">{t.common.all}</option>
              <option value="central">{t.common.central}</option>
              <option value="state">{t.common.state}</option>
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">{t.finder.beneficiary}</label>
            <select className="select" value={group} onChange={(e) => setGroup(e.target.value)}>
              {Object.entries(t.finder.groups).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">
              {t.finder.maxIncome}:{' '}
              <span style={{ color: 'var(--saffron-600)' }}>
                {income >= 1000000 ? t.finder.anyIncome : `₹${(income / 100000).toFixed(1)}L`}
              </span>
            </label>
            <input
              type="range"
              min={100000}
              max={1000000}
              step={50000}
              value={income}
              onChange={(e) => setIncome(Number(e.target.value))}
              style={{ accentColor: 'var(--saffron-500)', marginTop: 10 }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <SlidersHorizontal size={15} color="var(--text-muted)" />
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
      </div>

      {/* Results Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '0.94rem' }}>
        <Sparkles size={17} color="var(--saffron-500)" />
        <span>
          {rankedSchemes.length} {t.finder.resultsCount}
        </span>
      </div>

      {rankedSchemes.length === 0 ? (
        <EmptyState
          title={t.common.noResults}
          description={t.common.noResultsDesc}
          action={
            <button className="btn btn-primary btn-sm" onClick={handleReset}>
              {t.common.reset}
            </button>
          }
        />
      ) : (
        <div className="grid-3">
          {rankedSchemes.map(({ scheme, score, reasons }) => (
            <SchemeCard
              key={scheme.id}
              scheme={scheme}
              matchScore={score}
              matchReasons={reasons}
            />
          ))}
        </div>
      )}
    </div>
  );
}
