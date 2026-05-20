export interface UserInfo {
  id: string;
  nickName?: string;
  avatarUrl?: string;
  phone?: string;
}

export interface Patient {
  id: string;
  ownerUserId: string;
  name: string;
  gender?: number;
  birthDate?: string;
  bloodType?: string;
  allergyHistory?: string;
  majorMedicalHistory?: string;
  emergencyContact?: string;
  emergencyPhone?: string;
  isSelf?: number;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  visitDate: string;
  hospital?: string;
  department?: string;
  doctorName?: string;
  chiefComplaint?: string;
  diagnosis?: string;
  nextFollowup?: string;
  attachments?: Record<string, unknown>[];
}

export interface Medication {
  id: string;
  patientId: string;
  name: string;
  dosage?: string;
  frequency?: string;
  mealTiming?: string;
  timesOfDay?: string[];
  startDate: string;
  endDate?: string;
  remark?: string;
  reminderEnabled?: number;
}

export interface Checkup {
  id: string;
  patientId: string;
  itemName: string;
  institution?: string;
  scheduledDate: string;
  notes?: string;
  status: number;
  completedDate?: string;
  resultSummary?: string;
}

export interface DoctorOrder {
  id: string;
  patientId: string;
  content: string;
  category?: string;
  isStarred: number;
  isTodo: number;
  todoDate?: string;
}

export interface Reminder {
  id: string;
  patientId: string;
  type: string;
  title: string;
  content?: string;
  triggerTime: string;
  startDate: string;
  endDate?: string;
  repeatType: string;
  isEnabled: number;
}

export interface ReminderLog {
  id: string;
  reminderId: string;
  patientId: string;
  phase: string;
  scheduledAt: string;
  confirmed: number;
  response?: string;
}

export interface FamilyRelation {
  id: string;
  patientId: string;
  familyUserId: string;
  relationLabel?: string;
  canSyncMedication?: number;
  canSyncCheckup?: number;
  status: number;
}

export interface TimelineEvent {
  id: string;
  type: string;
  title: string;
  date: string;
  meta?: Record<string, unknown>;
}

export type PatientTab = 'records' | 'medications' | 'checkups' | 'orders';
