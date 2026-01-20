import React from 'react';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1 className="app-title">Hospital Dashboard</h1>
        <p className="app-subtitle">Patient Risk Monitoring System</p>
        <div className="status-indicator">
          <div className="status-dot"></div>
          <span className="status-text">System Online</span>
        </div>
      </header>
      <main className="app-main">
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
