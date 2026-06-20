import React from 'react';
import StatWidget from '../components/StatWidget';
import ChartWidget from '../components/ChartWidget';
import ActivityCard from '../components/ActivityCard';
import { useAppContext } from '../context/AppContext';
import { CloudRain, Leaf, Target } from 'lucide-react';

const Dashboard = () => {
  const { activities, deleteActivity } = useAppContext();

  const totalEmissions = activities.reduce((acc, curr) => acc + curr.emissions, 0).toFixed(2);
  const avgGlobal = 4.8; // Daily global avg in kg
  const score = totalEmissions > 0 ? Math.max(0, 100 - (totalEmissions / avgGlobal) * 10) : 100;

  const recentActivities = [...activities].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Welcome back!</h2>
        <p className="text-muted">Here is your carbon footprint summary.</p>
      </div>

      <div className="grid-3" style={{ marginBottom: '32px' }}>
        <StatWidget 
          title="Total Emissions" 
          value={totalEmissions} 
          unit="kg CO₂e" 
          icon={CloudRain} 
          trend={totalEmissions > 0 ? { value: 5, isGood: false } : null} 
        />
        <StatWidget 
          title="Eco Score" 
          value={Math.round(score)} 
          unit="/ 100" 
          icon={Leaf} 
        />
        <StatWidget 
          title="Active Goal" 
          value="15" 
          unit="% reduction" 
          icon={Target} 
        />
      </div>

      <div className="grid-3" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <ChartWidget />
        </div>
        
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '16px' }}>Recent Activities</h3>
          {recentActivities.length > 0 ? (
            recentActivities.map(activity => (
              <ActivityCard key={activity.id} activity={activity} onDelete={deleteActivity} />
            ))
          ) : (
            <p className="text-muted" style={{ textAlign: 'center', marginTop: '32px' }}>No activities logged yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
