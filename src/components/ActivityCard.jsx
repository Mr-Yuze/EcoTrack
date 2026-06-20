import React from 'react';
import { getCategoryIcon } from '../utils/carbonCalculator';
import * as Icons from 'lucide-react';

const ActivityCard = ({ activity, onDelete }) => {
  const IconName = getCategoryIcon(activity.category);
  const Icon = Icons[IconName] || Icons.Leaf;
  
  return (
    <div className="glass-panel" style={{ padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ padding: '12px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', color: 'var(--accent-primary)' }}>
          <Icon size={24} />
        </div>
        <div>
          <h4 style={{ margin: 0, textTransform: 'capitalize' }}>{activity.type.replace('_', ' ')}</h4>
          <span className="text-muted" style={{ fontSize: '0.875rem' }}>{activity.category} • {activity.value} units</span>
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ textAlign: 'right' }}>
          <h4 style={{ margin: 0, color: 'var(--accent-primary)' }}>{activity.emissions} kg CO₂</h4>
          <span className="text-muted" style={{ fontSize: '0.75rem' }}>{new Date(activity.date).toLocaleDateString()}</span>
        </div>
        <button onClick={() => onDelete(activity.id)} style={{ background: 'transparent', border: 'none', color: '#ff4d4d', cursor: 'pointer', padding: '8px' }}>
          <Icons.Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default ActivityCard;
