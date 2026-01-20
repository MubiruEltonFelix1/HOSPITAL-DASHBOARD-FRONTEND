// Placeholder API calls to backend
export async function fetchPatients() {
  const response = await fetch('http://localhost:8000/patients');
  const data = await response.json();
  return data;
}

export async function addObservation(patientId, observationType) {
  const response = await fetch('http://localhost:8000/add_observation/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ patient_id: patientId, observation_type: observationType }),
  });
  return await response.json();
}
