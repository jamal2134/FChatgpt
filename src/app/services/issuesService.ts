import { addDoc, collection, doc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from '@/firebase';
import type { Issue } from '@/app/types/models';

const issuesRef = collection(db, 'issues');

export const addIssue = async (payload: Issue) => {
  await addDoc(issuesRef, payload);
};

export const listIssues = async (): Promise<Issue[]> => {
  const snap = await getDocs(issuesRef);
  return snap.docs.map((docItem) => ({ id: docItem.id, ...(docItem.data() as Issue) }));
};

export const updateIssueStatus = async (issueId: string, status: Issue['status']) => {
  await updateDoc(doc(db, 'issues', issueId), { status });
};
