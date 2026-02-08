import { addDoc, collection, getDoc, getDocs, doc } from 'firebase/firestore';
import { db } from '@/firebase';
import type { Group } from '@/app/types/models';

const groupsRef = collection(db, 'groups');

export const addGroup = async (payload: Group) => {
  await addDoc(groupsRef, payload);
};

export const listGroups = async (): Promise<Group[]> => {
  const snap = await getDocs(groupsRef);
  return snap.docs.map((docItem) => ({ id: docItem.id, ...(docItem.data() as Group) }));
};

export const getGroup = async (groupId: string): Promise<Group | null> => {
  const snap = await getDoc(doc(db, 'groups', groupId));
  if (!snap.exists()) {
    return null;
  }
  return { id: snap.id, ...(snap.data() as Group) };
};
