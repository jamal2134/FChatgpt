import { FormEvent, useEffect, useState } from 'react';
import { useAuth } from '@/app/providers/AuthProvider';
import { addIssue, listIssues, updateIssueStatus } from '@/app/services/issuesService';
import type { Issue } from '@/app/types/models';

const Issues = () => {
  const { currentUser } = useAuth();
  const [items, setItems] = useState<Issue[]>([]);
  const [form, setForm] = useState({ title: '', description: '' });

  const load = async () => setItems(await listIssues());
  useEffect(() => {
    void load();
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    await addIssue({
      title: form.title,
      description: form.description,
      status: 'waiting',
      priority: 'medium',
      createdBy: currentUser.uid,
      assignedTo: currentUser.uid,
      createdAt: new Date().toISOString(),
    });
    setForm({ title: '', description: '' });
    await load();
  };

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Issues</h1>
      <form className="mb-4 grid gap-2 rounded bg-white p-4 shadow md:grid-cols-3" onSubmit={submit}>
        <input className="rounded border p-2" placeholder="Title" value={form.title} onChange={(e) => setForm((old) => ({ ...old, title: e.target.value }))} required />
        <input className="rounded border p-2" placeholder="Description" value={form.description} onChange={(e) => setForm((old) => ({ ...old, description: e.target.value }))} required />
        <button className="rounded bg-slate-900 px-3 py-2 text-white" type="submit">Add</button>
      </form>
      <div className="rounded bg-white p-4 shadow">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between border-b py-2">
            <div>
              <p className="font-medium">{item.title}</p>
              <p className="text-sm text-gray-600">{item.status}</p>
            </div>
            <select
              className="rounded border p-2"
              value={item.status}
              onChange={async (e) => {
                if (!item.id) return;
                await updateIssueStatus(item.id, e.target.value as Issue['status']);
                await load();
              }}
            >
              <option value="waiting">Waiting</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Issues;
