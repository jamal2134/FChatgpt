import { useEffect, useState } from 'react';
import { listAssets } from '@/app/services/assetsService';
import { listAttendanceLogs } from '@/app/services/attendanceService';
import { listIssues } from '@/app/services/issuesService';
import { listTasks } from '@/app/services/tasksService';

const Dashboard = () => {
  const [stats, setStats] = useState({ todo: 0, inProgress: 0, done: 0, attendanceToday: 0, assets: 0, issues: 0 });

  useEffect(() => {
    const load = async () => {
      const [tasks, logs, assets, issues] = await Promise.all([
        listTasks(),
        listAttendanceLogs(new Date().toISOString().slice(0, 10)),
        listAssets(),
        listIssues(),
      ]);
      setStats({
        todo: tasks.filter((task) => task.status === 'todo').length,
        inProgress: tasks.filter((task) => task.status === 'in_progress').length,
        done: tasks.filter((task) => task.status === 'done').length,
        attendanceToday: logs.length,
        assets: assets.length,
        issues: issues.length,
      });
    };
    void load();
  }, []);

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded bg-white p-4 shadow">Tasks TODO: {stats.todo}</div>
        <div className="rounded bg-white p-4 shadow">Tasks In Progress: {stats.inProgress}</div>
        <div className="rounded bg-white p-4 shadow">Tasks Done: {stats.done}</div>
        <div className="rounded bg-white p-4 shadow">Attendance Today: {stats.attendanceToday}</div>
        <div className="rounded bg-white p-4 shadow">Assets: {stats.assets}</div>
        <div className="rounded bg-white p-4 shadow">Issues: {stats.issues}</div>
      </div>
    </div>
  );
};

export default Dashboard;
