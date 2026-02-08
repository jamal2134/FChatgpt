import { useEffect, useState } from 'react';
import { listTasks, updateTaskStatus } from '@/app/services/tasksService';
import type { Task } from '@/app/types/models';

const Tasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const load = async () => setTasks(await listTasks());
  useEffect(() => {
    void load();
  }, []);

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Tasks</h1>
      <div className="rounded bg-white p-4 shadow">
        {tasks.map((task) => (
          <div key={task.id} className="flex items-center justify-between border-b py-2">
            <div>
              <p className="font-medium">{task.title}</p>
              <p className="text-sm text-gray-600">{task.status} • {task.priority}</p>
            </div>
            <select
              className="rounded border p-2"
              value={task.status}
              onChange={async (e) => {
                if (!task.id) return;
                await updateTaskStatus(task.id, e.target.value as Task['status']);
                await load();
              }}
            >
              <option value="todo">Todo</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tasks;
