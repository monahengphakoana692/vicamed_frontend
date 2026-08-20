import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function AppLayout() {
  const { user, signOut } = useAuth();

  return (
    <div>
      <header>
        <strong>Vica-Med</strong>
        <nav>
          <Link to="/app/dashboard">Dashboard</Link>
          <Link to="/app/patients">Patients</Link>
        </nav>
        <span>{user?.email}</span>
        <button type="button" onClick={() => void signOut()}>
          Sign out
        </button>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}