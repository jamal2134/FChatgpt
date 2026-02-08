import { addDoc, collection, getDocs } from 'firebase/firestore';
import { db } from '@/firebase';
import type { Asset } from '@/app/types/models';

const assetsRef = collection(db, 'assets');

export const addAsset = async (payload: Asset) => {
  await addDoc(assetsRef, payload);
};

export const listAssets = async (): Promise<Asset[]> => {
  const snap = await getDocs(assetsRef);
  return snap.docs.map((docItem) => ({ id: docItem.id, ...(docItem.data() as Asset) }));
};
