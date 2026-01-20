import React, { useState, useEffect } from 'react';
import './AlertBanner.css';

function AlertBanner({ patients = [] }) {
  const [alerts, setAlerts] = useState([]);
  const [currentAlertIndex, setCurrentAlertIndex] = useState(0);

  useEffect(() => {
    // Generate alerts for high-risk patients
    const highRiskPatients = patients.filter(p => p.current_prob > 0.7);
    const newAlerts = highRiskPatients.map(patient => ({
      id: patient.patient_id,
      type: 'high-risk',
      message: `High risk alert: ${patient.name} in ${patient.ward_type}`,
      probability: patient.current_prob,
      timestamp: new Date()
    }));

    setAlerts(newAlerts);
  }, [patients]);

  useEffect(() => {
    if (alerts.length > 1) {
      const interval = setInterval(() => {
        setCurrentAlertIndex((prev) => (prev + 1) % alerts.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [alerts]);

  if (alerts.length === 0) {
    return (
      <div className="alert-banner safe">
        <div className="alert-content">
          <span className="alert-icon">✅</span>
          <span className="alert-text">All patients within safe parameters</span>
        </div>
      </div>
    );
  }

  const currentAlert = alerts[currentAlertIndex];

  return (
    <div className="alert-banner danger">
      <div className="alert-content">
        <span className="alert-icon">🚨</span>
        <div className="alert-details">
          <div className="alert-text">{currentAlert.message}</div>
          <div className="alert-meta">
            Risk: {(currentAlert.probability * 100).toFixed(1)}% • 
            {currentAlert.timestamp.toLocaleTimeString()}
          </div>
        </div>
        {alerts.length > 1 && (
          <div className="alert-counter">
            {currentAlertIndex + 1} of {alerts.length}
          </div>
        )}
      </div>
      <div className="alert-progress">
        <div 
          className="alert-progress-bar"
          style={{ animationDuration: '4s' }}
        ></div>
      </div>
    </div>
  );
}

export default AlertBanner;