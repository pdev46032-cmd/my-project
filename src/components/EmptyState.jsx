import React from 'react';
import { SearchX } from 'lucide-react';

export function EmptyState({ icon: Icon = SearchX, title, description, action }) {
  return (
    <div className="card empty-state">
      <div className="empty-state-icon">
        <Icon size={28} />
      </div>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {action}
    </div>
  );
}
