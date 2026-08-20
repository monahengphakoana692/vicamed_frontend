import { useEffect, useState } from 'react';
import { getMe } from '../services/apiService';
import type { MeResponse } from '../types/api';
import { getErrorMessage } from '../utils/errors';

export function DashboardPage() {
  const [me, setMe] = useState<MeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getMe()
      .then((data) => {
        if (active) setMe(data);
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
      <h2>Dashboard</h2>
      <p>Placeholder dashboard. Loads the protected endpoint /api/auth/me.</p>
      {loading && <p>Loading…</p>}
      {error && <p role="alert">{error}</p>}
      {me && <pre>{JSON.stringify(me, null, 2)}</pre>}
    </section>
  );
}