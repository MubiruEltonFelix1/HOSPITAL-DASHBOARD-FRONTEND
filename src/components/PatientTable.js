import React from 'react';

function PatientTable({ patients }) {
  return (
    <table border="1" style={{ width: '100%', marginTop: '20px' }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Ward</th>
          <th>Current Risk</th>
        </tr>
      </thead>
      <tbody>
        {patients.map((p) => (
          <tr key={p.patient_id}>
            <td>{p.patient_id}</td>
            <td>{p.name}</td>
            <td>{p.ward_type}</td>
            <td>{(p.current_prob * 100).toFixed(2)}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PatientTable;
