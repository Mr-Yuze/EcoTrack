import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Logger from './pages/Logger';
import Insights from './pages/Insights';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'logger': return <Logger navigateTo={setCurrentPage} />;
      case 'insights': return <Insights />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="container">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main style={{ paddingBottom: '64px' }}>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
