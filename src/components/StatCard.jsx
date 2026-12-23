import React from 'react';
import { TrendingUp } from 'lucide-react';

export function StatCard({ label, value, trend, icon: Icon, tone = 'navy' }) {
  return (
    <div className="card card-hover stat-card">
      <div>
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
        {trend && (
          <div className="stat-trend">
            <TrendingUp size={13} />
            <span>{trend}</span>
          </div>
        )}
      </div>
      <div className={`stat-icon ${tone}`}>
        <Icon size={23} />
      </div>
    </div>
  );
}
