import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Lightbulb, Info } from 'lucide-react';

const Insights = () => {
  const { activities } = useAppContext();

  const getInsights = () => {
    if (activities.length === 0) {
      return [{ id: 1, text: "Log some activities to get personalized insights!", type: 'info' }];
    }

    const insights = [];
    const totals = activities.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.emissions;
      return acc;
    }, {});

    const maxCategory = Object.keys(totals).reduce((a, b) => totals[a] > totals[b] ? a : b, null);

    if (maxCategory === 'transportation') {
      insights.push({
        id: 2,
        title: "High Transport Emissions",
        text: "Your transportation emissions are higher than your other activities. Consider carpooling, biking, or taking public transit for short trips.",
        type: 'warning'
      });
    } else if (maxCategory === 'food') {
      insights.push({
        id: 3,
        title: "Dietary Impact",
        text: "Food is your largest emission source right now. Try having one more plant-based meal a week to significantly lower your footprint.",
        type: 'warning'
      });
    } else if (maxCategory === 'energy') {
      insights.push({
        id: 4,
        title: "Energy Consumption",
        text: "Your energy usage is your biggest contributor. Make sure to turn off lights and consider switching to energy-efficient appliances.",
        type: 'warning'
      });
    }

    insights.push({
      id: 5,
      title: "Great Start!",
      text: "Tracking your footprint is the first step towards a greener lifestyle. Keep logging your daily activities.",
      type: 'success'
    });

    return insights;
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Personalized Insights</h2>
        <p className="text-muted">Recommendations based on your carbon footprint.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {getInsights().map(insight => (
          <div key={insight.id} className="glass-panel" style={{ padding: '24px', display: 'flex', gap: '16px' }}>
            <div style={{ 
              padding: '12px', 
              background: 'var(--bg-secondary)', 
              borderRadius: 'var(--radius-sm)', 
              color: insight.type === 'warning' ? '#ffcc00' : 'var(--accent-primary)',
              height: 'fit-content'
            }}>
              {insight.type === 'warning' ? <Info size={24} /> : <Lightbulb size={24} />}
            </div>
            <div>
              {insight.title && <h3 style={{ marginBottom: '8px' }}>{insight.title}</h3>}
              <p className="text-muted">{insight.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Insights;
