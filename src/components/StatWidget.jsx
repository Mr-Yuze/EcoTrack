import React from 'react';

const StatWidget = ({ title, value, unit, icon: Icon, trend }) => {
  return (
    <div className="glass-panel" style={{ padding: '24px' }}>
      <div className="flex-between" style={{ marginBottom: '16px' }}>
        <h3 className="text-muted" style={{ fontSize: '1rem', fontWeight: 500 }}>{title}</h3>
        {Icon && <Icon size={24} color="var(--accent-primary)" />}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
        <h2 style={{ fontSize: '2.5rem', margin: 0, lineHeight: 1 }}>{value}</h2>
        <span className="text-muted">{unit}</span>
      </div>
      {trend && (
        <div style={{ marginTop: '16px', fontSize: '0.875rem', color: trend.isGood ? 'var(--accent-primary)' : '#ff4d4d' }}>
          {trend.isGood ? '↓' : '↑'} {Math.abs(trend.value)}% from last week
        </div>
      )}
    </div>
  );
};

export default StatWidget;
