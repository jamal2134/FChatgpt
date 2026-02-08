import { FormEvent, useEffect, useState } from 'react';
import { addAsset, listAssets } from '@/app/services/assetsService';
import type { Asset } from '@/app/types/models';

const Assets = () => {
  const [items, setItems] = useState<Asset[]>([]);
  const [form, setForm] = useState({ assetNumber: '', name: '', category: '', location: '' });

  const load = async () => setItems(await listAssets());
  useEffect(() => {
    void load();
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    await addAsset({ ...form, status: 'active', createdAt: new Date().toISOString() });
    setForm({ assetNumber: '', name: '', category: '', location: '' });
    await load();
  };

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Assets</h1>
      <form className="mb-4 grid gap-2 rounded bg-white p-4 shadow md:grid-cols-5" onSubmit={submit}>
        <input className="rounded border p-2" placeholder="Asset #" value={form.assetNumber} onChange={(e) => setForm((old) => ({ ...old, assetNumber: e.target.value }))} required />
        <input className="rounded border p-2" placeholder="Name" value={form.name} onChange={(e) => setForm((old) => ({ ...old, name: e.target.value }))} required />
        <input className="rounded border p-2" placeholder="Category" value={form.category} onChange={(e) => setForm((old) => ({ ...old, category: e.target.value }))} required />
        <input className="rounded border p-2" placeholder="Location" value={form.location} onChange={(e) => setForm((old) => ({ ...old, location: e.target.value }))} required />
        <button className="rounded bg-slate-900 px-3 py-2 text-white" type="submit">Add</button>
      </form>
      <div className="rounded bg-white p-4 shadow">
        {items.map((item) => <p key={item.id} className="border-b py-2">{item.assetNumber} • {item.name} • {item.status}</p>)}
      </div>
    </div>
  );
};

export default Assets;
