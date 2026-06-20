import React from 'react';
import { Leaf, LayoutDashboard, PlusCircle, Lightbulb } from 'lucide-react';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'logger', label: 'Log Activity', icon: PlusCircle },
    { id: 'insights', label: 'Insights', icon: Lightbulb }
  ];

  return (
    <nav className="glass-panel" style={{ padding: '16px 24px', marginBottom: '32px', marginTop: '24px' }}>
      <div className="flex-between">
        <div className="flex-center" style={{ gap: '12px' }}>
          <Leaf color="var(--accent-primary)" size={32} />
          <h1 className="text-gradient" style={{ margin: 0, fontSize: '1.5rem' }}>EcoTrack</h1>
        </div>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`btn-secondary ${isActive ? 'active' : ''}`}
                style={{
                  background: isActive ? 'var(--bg-glass-hover)' : 'transparent',
                  borderColor: isActive ? 'var(--border-active)' : 'transparent'
                }}
              >
                <Icon size={18} />
                <span style={{ display: 'none' }} className="sm-show">{item.label}</span>
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
