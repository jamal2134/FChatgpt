export type UserRole = 'admin' | 'hr' | 'supervisor' | 'employee';

export interface UserProfile {
  id?: string;
  uid: string;
  email: string;
  fullName: string;
  role: UserRole;
  createdAt: string;
}

export interface AttendanceLog {
  id?: string;
  userId: string;
  type: 'check_in' | 'check_out';
  timestamp: string;
  lat: number | null;
  lng: number | null;
  accuracy: number | null;
  createdAt: string;
}

export interface Group {
  id?: string;
  name: string;
  description: string;
  createdBy: string;
  memberIds: string[];
  createdAt: string;
}

export interface Task {
  id?: string;
  groupId: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  assigneeId: string;
  dueDate: string;
  createdAt: string;
}

export interface Asset {
  id?: string;
  assetNumber: string;
  name: string;
  category: string;
  status: 'active' | 'in_use' | 'maintenance' | 'retired';
  location: string;
  createdAt: string;
}

export interface QcReport {
  id?: string;
  title: string;
  result: 'pass' | 'fail';
  score: number;
  inspectorId: string;
  createdAt: string;
}

export interface Issue {
  id?: string;
  title: string;
  description: string;
  status: 'waiting' | 'in_progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  createdBy: string;
  assignedTo: string;
  createdAt: string;
}
