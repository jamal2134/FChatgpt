import { addDoc, collection, getDocs, query, updateDoc, where, doc } from 'firebase/firestore';
import { db } from '@/firebase';
import type { Task } from '@/app/types/models';

const tasksRef = collection(db, 'tasks');

export const addTask = async (payload: Task) => {
  await addDoc(tasksRef, payload);
};

export const listTasks = async (groupId?: string): Promise<Task[]> => {
  const q = groupId ? query(tasksRef, where('groupId', '==', groupId)) : tasksRef;
  const snap = await getDocs(q);
  return snap.docs.map((docItem) => ({ id: docItem.id, ...(docItem.data() as Task) }));
};

export const updateTaskStatus = async (taskId: string, status: Task['status']) => {
  await updateDoc(doc(db, 'tasks', taskId), { status });
};
