import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { calculateEmissions } from '../utils/carbonCalculator';
import { Plus } from 'lucide-react';

const categories = {
  transportation: ['car', 'bus', 'train', 'flight', 'bike', 'walk'],
  energy: ['electricity', 'gas'],
  food: ['vegan', 'vegetarian', 'pescatarian', 'meat', 'heavy_meat']
};

const units = {
  transportation: 'km',
  energy: 'kWh',
  food: 'days'
};

const Logger = ({ navigateTo }) => {
  const { addActivity } = useAppContext();
  const [category, setCategory] = useState('transportation');
  const [type, setType] = useState(categories.transportation[0]);
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value || isNaN(value)) return;

    const activity = { category, type, value: Number(value) };
    const emissions = calculateEmissions(activity);
    
    addActivity({ ...activity, emissions });
    setValue('');
    if (navigateTo) navigateTo('dashboard');
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ marginBottom: '32px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Log Activity</h2>
        <p className="text-muted">Add your daily activities to calculate your footprint.</p>
      </div>

      <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '32px' }}>
        <div className="input-group">
          <label className="input-label">Category</label>
          <select 
            className="input-field" 
            value={category} 
            onChange={(e) => {
              setCategory(e.target.value);
              setType(categories[e.target.value][0]);
            }}
          >
            <option value="transportation">Transportation</option>
            <option value="energy">Energy</option>
            <option value="food">Food</option>
          </select>
        </div>

        <div className="input-group">
          <label className="input-label">Type</label>
          <select 
            className="input-field" 
            value={type} 
            onChange={(e) => setType(e.target.value)}
          >
            {categories[category].map(t => (
              <option key={t} value={t} style={{ textTransform: 'capitalize' }}>{t.replace('_', ' ')}</option>
            ))}
          </select>
        </div>

        <div className="input-group" style={{ marginBottom: '32px' }}>
          <label className="input-label">Amount ({units[category]})</label>
          <input 
            type="number" 
            className="input-field" 
            value={value} 
            onChange={(e) => setValue(e.target.value)}
            placeholder={`e.g., 10`}
            required
            min="0"
            step="0.1"
          />
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%', padding: '14px' }}>
          <Plus size={20} />
          Log Activity & Calculate
        </button>
      </form>
    </div>
  );
};

export default Logger;
