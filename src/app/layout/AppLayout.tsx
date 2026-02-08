import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/attendance', label: 'Attendance' },
  { to: '/groups', label: 'Groups' },
  { to: '/tasks', label: 'Tasks' },
  { to: '/assets', label: 'Assets' },
  { to: '/qc', label: 'QC' },
  { to: '/issues', label: 'Issues' },
  { to: '/permissions', label: 'Permissions' },
];

const AppLayout = () => {
  const { logout, profile } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-slate-900 p-4 text-white">
        <Link to="/dashboard" className="mb-4 block text-xl font-bold">Internal System</Link>
        <nav className="space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `block rounded px-3 py-2 ${isActive ? 'bg-slate-700' : 'hover:bg-slate-800'}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="flex-1">
        <header className="flex items-center justify-between border-b bg-white px-6 py-3">
          <div>
            <p className="font-medium">{profile?.fullName || 'User'}</p>
            <p className="text-xs text-gray-500">Role: {profile?.role || 'employee'}</p>
          </div>
          <button className="rounded bg-slate-900 px-3 py-2 text-white" onClick={handleLogout}>Logout</button>
        </header>
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
