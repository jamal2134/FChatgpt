import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useAuth } from '@/app/providers/AuthProvider';
import { addQcReport, listQcReports } from '@/app/services/qcService';
import type { QcReport } from '@/app/types/models';

const QC = () => {
  const { currentUser } = useAuth();
  const [items, setItems] = useState<QcReport[]>([]);
  const [title, setTitle] = useState('');
  const [score, setScore] = useState(80);

  const load = async () => setItems(await listQcReports());
  useEffect(() => {
    void load();
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    await addQcReport({ title, score, result: score >= 70 ? 'pass' : 'fail', inspectorId: currentUser.uid, createdAt: new Date().toISOString() });
    setTitle('');
    setScore(80);
    await load();
  };

  const summary = useMemo(() => ({ pass: items.filter((item) => item.result === 'pass').length, fail: items.filter((item) => item.result === 'fail').length }), [items]);

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">QC Reports</h1>
      <form className="mb-4 grid gap-2 rounded bg-white p-4 shadow md:grid-cols-3" onSubmit={submit}>
        <input className="rounded border p-2" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input className="rounded border p-2" type="number" value={score} onChange={(e) => setScore(Number(e.target.value))} required />
        <button className="rounded bg-slate-900 px-3 py-2 text-white" type="submit">Add</button>
      </form>
      <p className="mb-2 text-sm">Pass: {summary.pass} | Fail: {summary.fail}</p>
      <div className="rounded bg-white p-4 shadow">
        {items.map((item) => <p key={item.id} className="border-b py-2">{item.title} • {item.result} • {item.score}</p>)}
      </div>
    </div>
  );
};

export default QC;
