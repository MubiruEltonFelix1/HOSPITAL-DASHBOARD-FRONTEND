import React, { useEffect, useState } from 'react';
import { fetchPatients } from '../api';
import PatientTable from '../components/PatientTable';

function Dashboard() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    async function loadPatients() {
      const data = await fetchPatients();
      setPatients(data);
    }
    loadPatients();

    // Optional: polling every 5 seconds for demo purposes
    const interval = setInterval(loadPatients, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>Patients</h2>
      <PatientTable patients={patients} />
    </div>
  );
}

export default Dashboard;
