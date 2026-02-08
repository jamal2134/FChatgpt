import { addDoc, collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/firebase';
import type { AttendanceLog } from '@/app/types/models';

const attendanceRef = collection(db, 'attendanceLogs');

export const addAttendanceLog = async (payload: AttendanceLog) => {
  await addDoc(attendanceRef, payload);
};

export const listAttendanceLogs = async (date?: string): Promise<AttendanceLog[]> => {
  if (!date) {
    const snap = await getDocs(attendanceRef);
    return snap.docs.map((docItem) => ({ id: docItem.id, ...(docItem.data() as AttendanceLog) }));
  }
  const filtered = query(attendanceRef, where('timestamp', '>=', `${date}T00:00:00`), where('timestamp', '<=', `${date}T23:59:59`));
  const snap = await getDocs(filtered);
  return snap.docs.map((docItem) => ({ id: docItem.id, ...(docItem.data() as AttendanceLog) }));
};
