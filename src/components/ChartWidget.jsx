import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useAppContext } from '../context/AppContext';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const ChartWidget = () => {
  const { activities } = useAppContext();

  // Group by date
  const emissionsByDate = activities.reduce((acc, curr) => {
    const date = new Date(curr.date).toLocaleDateString();
    acc[date] = (acc[date] || 0) + curr.emissions;
    return acc;
  }, {});

  const sortedDates = Object.keys(emissionsByDate).sort((a, b) => new Date(a) - new Date(b));

  const data = {
    labels: sortedDates.length ? sortedDates : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Emissions (kg CO₂e)',
        data: sortedDates.length ? sortedDates.map(date => emissionsByDate[date]) : [12, 19, 15, 25, 22, 30, 28],
        borderColor: '#2fd159',
        backgroundColor: 'rgba(47, 209, 89, 0.2)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(10, 15, 13, 0.9)',
        titleColor: '#e8f0eb',
        bodyColor: '#a0b3a6',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1
      }
    },
    scales: {
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#a0b3a6' }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#a0b3a6' }
      }
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '24px', height: '100%', minHeight: '300px' }}>
      <h3 className="text-muted" style={{ marginBottom: '16px' }}>Emissions Trend</h3>
      <div style={{ height: '250px' }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default ChartWidget;
