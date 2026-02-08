import { collection, doc, getDoc, getDocs, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/firebase';
import type { UserProfile, UserRole } from '@/app/types/models';

const usersRef = collection(db, 'users');

export const ensureUserProfile = async (profile: UserProfile) => {
  const userDocRef = doc(db, 'users', profile.uid);
  const userDoc = await getDoc(userDocRef);
  if (!userDoc.exists()) {
    await setDoc(userDocRef, profile);
  }
};

export const listUsers = async (): Promise<UserProfile[]> => {
  const snapshot = await getDocs(usersRef);
  return snapshot.docs.map((entry) => ({ id: entry.id, ...(entry.data() as UserProfile) }));
};

export const getUserByUid = async (uid: string): Promise<UserProfile | null> => {
  const snap = await getDoc(doc(db, 'users', uid));
  if (!snap.exists()) {
    return null;
  }
  return { id: snap.id, ...(snap.data() as UserProfile) };
};

export const updateUserRole = async (uid: string, role: UserRole) => {
  await updateDoc(doc(db, 'users', uid), { role });
};
