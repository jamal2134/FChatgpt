import { useEffect, useState } from 'react';
import RequireRole from '@/app/routes/RequireRole';
import { listUsers, updateUserRole } from '@/app/services/usersService';
import type { UserProfile, UserRole } from '@/app/types/models';

const roles: UserRole[] = ['employee', 'hr', 'supervisor', 'admin'];

const Permissions = () => {
  const [users, setUsers] = useState<UserProfile[]>([]);

  const load = async () => setUsers(await listUsers());

  useEffect(() => {
    void load();
  }, []);

  return (
    <RequireRole allowedRoles={['admin']}>
      <div>
        <h1 className="mb-4 text-2xl font-semibold">Permissions</h1>
        <div className="rounded bg-white p-4 shadow">
          {users.map((user) => (
            <div key={user.uid} className="flex items-center justify-between border-b py-2">
              <div>
                <p className="font-medium">{user.fullName}</p>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
              <select
                className="rounded border p-2"
                value={user.role}
                onChange={async (e) => {
                  await updateUserRole(user.uid, e.target.value as UserRole);
                  await load();
                }}
              >
                {roles.map((role) => <option key={role} value={role}>{role}</option>)}
              </select>
            </div>
          ))}
        </div>
      </div>
    </RequireRole>
  );
};

export default Permissions;
