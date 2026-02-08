import { FormEvent, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';
import { getGroup } from '@/app/services/groupsService';
import { addTask, listTasks } from '@/app/services/tasksService';
import type { Group, Task } from '@/app/types/models';

const GroupDetails = () => {
  const { groupId = '' } = useParams();
  const { currentUser } = useAuth();
  const [group, setGroup] = useState<Group | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const load = async () => {
    setGroup(await getGroup(groupId));
    setTasks(await listTasks(groupId));
  };

  useEffect(() => {
    void load();
  }, [groupId]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!currentUser) return;
    await addTask({
      groupId,
      title,
      description,
      status: 'todo',
      priority: 'medium',
      assigneeId: currentUser.uid,
      dueDate: new Date().toISOString().slice(0, 10),
      createdAt: new Date().toISOString(),
    });
    setTitle('');
    setDescription('');
    await load();
  };

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">{group?.name || 'Group Details'}</h1>
      <form className="mb-4 grid gap-2 rounded bg-white p-4 shadow md:grid-cols-3" onSubmit={handleSubmit}>
        <input className="rounded border p-2" placeholder="Task title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input className="rounded border p-2" placeholder="Task description" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <button className="rounded bg-slate-900 px-3 py-2 text-white" type="submit">Add Task</button>
      </form>
      <div className="rounded bg-white p-4 shadow">
        {tasks.map((task) => (
          <div key={task.id} className="border-b py-2">
            <p className="font-medium">{task.title}</p>
            <p className="text-sm text-gray-600">{task.status} • {task.priority}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GroupDetails;
