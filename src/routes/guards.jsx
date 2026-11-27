import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { homePathFor, paths } from '@/routes/paths';

/** Halaman yang butuh login (dan opsional role tertentu: 'admin' atau 'user'). */
export function RequireAuth({ role }) {
  const { user } = useAuth();

  if (!user) return <Navigate to={paths.login} replace />;
  if (role && user.role !== role) return <Navigate to={homePathFor(user)} replace />;

  return <Outlet />;
}
