import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';
import { addGroup, listGroups } from '@/app/services/groupsService';
import type { Group } from '@/app/types/models';

const Groups = () => {
  const { currentUser } = useAuth();
  const [groups, setGroups] = useState<Group[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const loadGroups = async () => setGroups(await listGroups());

  useEffect(() => {
    void loadGroups();
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!currentUser) return;
    await addGroup({ name, description, createdBy: currentUser.uid, memberIds: [currentUser.uid], createdAt: new Date().toISOString() });
    setName('');
    setDescription('');
    await loadGroups();
  };

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Groups</h1>
      <form className="mb-4 grid gap-2 rounded bg-white p-4 shadow md:grid-cols-3" onSubmit={handleSubmit}>
        <input className="rounded border p-2" placeholder="Group name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input className="rounded border p-2" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <button className="rounded bg-slate-900 px-3 py-2 text-white" type="submit">Add Group</button>
      </form>
      <div className="rounded bg-white p-4 shadow">
        {groups.map((group) => (
          <div key={group.id} className="flex items-center justify-between border-b py-2">
            <div>
              <p className="font-medium">{group.name}</p>
              <p className="text-sm text-gray-600">{group.description}</p>
            </div>
            <Link className="text-blue-600" to={`/groups/${group.id}`}>Open</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Groups;
