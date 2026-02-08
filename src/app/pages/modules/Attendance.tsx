import { FormEvent, useEffect, useMemo, useState } from 'react';
import { addAttendanceLog, listAttendanceLogs } from '@/app/services/attendanceService';
import { useAuth } from '@/app/providers/AuthProvider';
import type { AttendanceLog } from '@/app/types/models';

const Attendance = () => {
  const { currentUser, profile } = useAuth();
  const [dateFilter, setDateFilter] = useState(new Date().toISOString().slice(0, 10));
  const [logs, setLogs] = useState<AttendanceLog[]>([]);

  const loadLogs = async () => {
    const data = await listAttendanceLogs(dateFilter);
    setLogs(data);
  };

  useEffect(() => {
    void loadLogs();
  }, [dateFilter]);

  const check = (type: 'check_in' | 'check_out') => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        if (!currentUser) return;
        await addAttendanceLog({
          userId: currentUser.uid,
          type,
          timestamp: new Date().toISOString(),
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          createdAt: new Date().toISOString(),
        });
        await loadLogs();
      },
      async () => {
        if (!currentUser) return;
        await addAttendanceLog({
          userId: currentUser.uid,
          type,
          timestamp: new Date().toISOString(),
          lat: null,
          lng: null,
          accuracy: null,
          createdAt: new Date().toISOString(),
        });
        await loadLogs();
      },
    );
  };

  const exportCsv = () => {
    const header = 'userId,type,timestamp,lat,lng,accuracy\n';
    const rows = logs.map((log) => `${log.userId},${log.type},${log.timestamp},${log.lat ?? ''},${log.lng ?? ''},${log.accuracy ?? ''}`).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'attendance.csv';
    link.click();
  };

  const canViewLogs = useMemo(() => profile?.role === 'hr', [profile?.role]);

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Attendance</h1>
      <div className="mb-4 flex gap-2">
        <button className="rounded bg-green-600 px-3 py-2 text-white" onClick={() => check('check_in')}>Check In</button>
        <button className="rounded bg-orange-600 px-3 py-2 text-white" onClick={() => check('check_out')}>Check Out</button>
      </div>

      {canViewLogs && (
        <div className="rounded bg-white p-4 shadow">
          <div className="mb-3 flex items-center gap-2">
            <input className="rounded border p-2" type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
            <button className="rounded bg-slate-900 px-3 py-2 text-white" onClick={exportCsv}>Export CSV</button>
          </div>
          <table className="w-full text-left text-sm">
            <thead><tr><th>User</th><th>Type</th><th>Time</th></tr></thead>
            <tbody>{logs.map((log) => <tr key={log.id}><td>{log.userId}</td><td>{log.type}</td><td>{log.timestamp}</td></tr>)}</tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Attendance;
