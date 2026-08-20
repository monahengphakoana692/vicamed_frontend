import { useEffect, useState } from 'react';
import { getPatients } from '../services/apiService';
import type { Patient } from '../types/api';
import { getErrorMessage } from '../utils/errors';

export function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getPatients()
      .then((data) => {
        if (active) setPatients(data);
      })
      .catch((err: unknown) => {
        if (active) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section>
      <h2>Patients</h2>
      <p>Placeholder patients list. Loads the protected endpoint /api/patients.</p>
      {loading && <p>Loading…</p>}
      {error && <p role="alert">{error}</p>}
      <ul>
        {patients.map((patient) => {
          const fullName = [patient.firstName, patient.lastName].filter(Boolean).join(' ');
          const name = patient.displayName ?? (fullName || patient.id);
          return <li key={patient.id}>{name}</li>;
        })}
      </ul>
    </section>
  );
}