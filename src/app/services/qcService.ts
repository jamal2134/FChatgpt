import { addDoc, collection, getDocs } from 'firebase/firestore';
import { db } from '@/firebase';
import type { QcReport } from '@/app/types/models';

const qcRef = collection(db, 'qcReports');

export const addQcReport = async (payload: QcReport) => {
  await addDoc(qcRef, payload);
};

export const listQcReports = async (): Promise<QcReport[]> => {
  const snap = await getDocs(qcRef);
  return snap.docs.map((docItem) => ({ id: docItem.id, ...(docItem.data() as QcReport) }));
};
