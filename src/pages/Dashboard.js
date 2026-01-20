import React, { useEffect, useState } from 'react';
import { fetchPatients } from '../api';
import PatientTable from '../components/PatientTable';
import AlertBanner from '../components/AlertBanner';
import './Dashboard.css';

function Dashboard() {
  const [patients, setPatients] = useState([]);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Fetch patients from backend
  useEffect(() => {
    async function loadPatients() {
      try {
        const data = await fetchPatients();
        console.log('Fetched patients:', data); // <-- check here
        setPatients(data);
        setLastUpdate(new Date());
      } catch (error) {
        console.error('Error fetching patients:', error);
      }
    }

    loadPatients();
    const interval = setInterval(loadPatients, 5000);
    return () => clearInterval(interval);
  }, []);

  // Risk summary counts
  const highRiskCount = patients.filter((p) => p.current_prob > 0.7).length;
  const mediumRiskCount = patients.filter(
    (p) => p.current_prob > 0.3 && p.current_prob <= 0.7
  ).length;
  const lowRiskCount = patients.filter((p) => p.current_prob <= 0.3).length;

  return (
    <div className="dashboard">
      {/* High-risk alert banner */}
      <AlertBanner patients={patients} />

      {/* Dashboard header */}
      <div className="dashboard-header">
        <h2 className="dashboard-title">Patient Overview</h2>
        <div className="last-update">Last updated: {lastUpdate.toLocaleTimeString()}</div>
      </div>

      {/* Risk stats grid */}
      <div className="stats-grid">
        <div className="stat-card high-risk">
          <div className="stat-icon">🔴</div>
          <div className="stat-content">
            <div className="stat-number">{highRiskCount}</div>
            <div className="stat-label">High Risk</div>
            <div className="stat-subtitle">&gt; 70% probability</div>
          </div>
        </div>

        <div className="stat-card medium-risk">
          <div className="stat-icon">🟡</div>
          <div className="stat-content">
            <div className="stat-number">{mediumRiskCount}</div>
            <div className="stat-label">Medium Risk</div>
            <div className="stat-subtitle">30-70% probability</div>
          </div>
        </div>

        <div className="stat-card low-risk">
          <div className="stat-icon">🟢</div>
          <div className="stat-content">
            <div className="stat-number">{lowRiskCount}</div>
            <div className="stat-label">Low Risk</div>
            <div className="stat-subtitle">&lt; 30% probability</div>
          </div>
        </div>

        <div className="stat-card total-patients">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <div className="stat-number">{patients.length}</div>
            <div className="stat-label">Total Patients</div>
            <div className="stat-subtitle">Currently monitored</div>
          </div>
        </div>
      </div>

      {/* Patient details table */}
      <div className="table-container">
        <h3 className="table-title">Patient Details</h3>
        <PatientTable patients={patients} />
      </div>
    </div>
  );
}

export default Dashboard;
