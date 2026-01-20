import React from 'react';
import './PatientTable.css';

function PatientTable({ patients }) {
  const getRiskLevel = (prob) => {
    if (prob > 0.7) return 'high';
    if (prob > 0.3) return 'medium';
    return 'low';
  };

  const getRiskIcon = (prob) => {
    if (prob > 0.7) return '🔴';
    if (prob > 0.3) return '🟡';
    return '🟢';
  };

  const getRiskText = (prob) => {
    if (prob > 0.7) return 'High Risk';
    if (prob > 0.3) return 'Medium Risk';
    return 'Low Risk';
  };

  const getWardIcon = (wardType) => {
    if (wardType.toLowerCase().includes('icu')) return '🏥';
    if (wardType.toLowerCase().includes('emergency')) return '🚨';
    if (wardType.toLowerCase().includes('surgery')) return '⚕️';
    return '🛏️';
  };

  if (patients.length === 0) {
    return (
      <div className="no-patients">
        <div className="no-patients-icon">📋</div>
        <div className="no-patients-text">No patients to display</div>
        <div className="no-patients-subtitle">Loading patient data...</div>
      </div>
    );
  }

  return (
    <div className="patient-table-wrapper">
      <div className="table-responsive">
        <table className="patient-table">
          <thead>
            <tr>
              <th>
                <div className="th-content">
                  <span>👤 Patient</span>
                </div>
              </th>
              <th>
                <div className="th-content">
                  <span>🏥 Ward</span>
                </div>
              </th>
              <th>
                <div className="th-content">
                  <span>📊 Risk Level</span>
                </div>
              </th>
              <th>
                <div className="th-content">
                  <span>📈 Probability</span>
                </div>
              </th>
              <th>
                <div className="th-content">
                  <span>⚡ Status</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.patient_id} className={`risk-${getRiskLevel(p.current_prob)}`}>
                <td>
                  <div className="patient-info">
                    <div className="patient-id">ID: {p.patient_id}</div>
                    <div className="patient-name">{p.name}</div>
                  </div>
                </td>
                <td>
                  <div className="ward-info">
                    <span className="ward-icon">{getWardIcon(p.ward_type)}</span>
                    <span className="ward-name">{p.ward_type}</span>
                  </div>
                </td>
                <td>
                  <div className={`risk-badge risk-${getRiskLevel(p.current_prob)}`}>
                    <span className="risk-icon">{getRiskIcon(p.current_prob)}</span>
                    <span className="risk-text">{getRiskText(p.current_prob)}</span>
                  </div>
                </td>
                <td>
                  <div className="probability-cell">
                    <div className="probability-bar">
                      <div 
                        className={`probability-fill risk-${getRiskLevel(p.current_prob)}`}
                        style={{ width: `${p.current_prob * 100}%` }}
                      ></div>
                    </div>
                    <span className="probability-text">
                      {(p.current_prob * 100).toFixed(1)}%
                    </span>
                  </div>
                </td>
                <td>
                  <div className={`status-indicator status-${getRiskLevel(p.current_prob)}`}>
                    <div className="status-dot"></div>
                    <span>Monitoring</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PatientTable;
