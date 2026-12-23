import React from 'react';

export function ProgressBar({ value = 0, tone = 'green', height = 10 }) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="progress-track" style={{ height }}>
      <div
        className={`progress-fill ${tone === 'green' ? '' : tone}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
