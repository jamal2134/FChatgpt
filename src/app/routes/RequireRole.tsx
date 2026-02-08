import type { ReactNode } from 'react';
import type { UserRole } from '@/app/types/models';
import { useAuth } from '@/app/providers/AuthProvider';

const RequireRole = ({ allowedRoles, children }: { allowedRoles: UserRole[]; children: ReactNode }) => {
  const { profile, loading } = useAuth();

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  if (!profile || !allowedRoles.includes(profile.role)) {
    return <div className="rounded bg-red-100 p-3 text-red-600">You do not have permission to access this section.</div>;
  }

  return <>{children}</>;
};

export default RequireRole;
