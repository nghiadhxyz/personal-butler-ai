export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskStatus = 'todo' | 'in_progress' | 'completed';
export type TaskCategory = 'study' | 'work' | 'personal' | 'finance' | 'health' | 'research';

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  category: TaskCategory;
  dueDate: string; // YYYY-MM-DD or ISO
  tags: string[];
  subtasks: SubTask[];
  progress: number; // 0-100
  createdAt: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  startTime: string; // ISO string or YYYY-MM-DDTHH:mm
  endTime: string;
  location?: string;
  description?: string;
  category: string;
  reminderMinutes?: number;
  color?: string;
}

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: string;
  startDate: string;
  deadline: string;
  progress: number; // 0-100
  milestones: Milestone[];
}

export interface Subject {
  id: string;
  name: string;
  lecturer: string;
  credits: number;
  schedule: string; // e.g. "Thứ 2, 08:00 - 11:00"
  room: string;
  notes?: string;
  color: string;
}

export interface Assignment {
  id: string;
  name: string;
  subjectId: string;
  subjectName: string;
  deadline: string;
  priority: Priority;
  status: 'pending' | 'in_progress' | 'submitted' | 'graded';
  score?: number;
}

export interface StudySession {
  id: string;
  subjectId: string;
  subjectName: string;
  durationMinutes: number;
  date: string; // YYYY-MM-DD
  notes?: string;
}

export type ExpenseCategory = 'Food' | 'Transport' | 'Education' | 'Shopping' | 'Entertainment' | 'Bills' | 'Health' | 'Other';

export interface Income {
  id: string;
  amount: number;
  source: string;
  date: string; // YYYY-MM-DD
  note?: string;
}

export interface Expense {
  id: string;
  amount: number;
  category: ExpenseCategory;
  date: string; // YYYY-MM-DD
  paymentMethod: 'Cash' | 'Bank Transfer' | 'E-Wallet' | 'Credit Card';
  note?: string;
}

export interface Budget {
  monthlyBudget: number;
  currency: string;
}

export type DebtType = 'borrow' | 'lend'; // borrow: tôi đi vay / nợ người khác, lend: người khác nợ tôi / tôi cho vay

export interface Debt {
  id: string;
  personName: string;
  amount: number;
  type: DebtType;
  dueDate?: string;
  status: 'pending' | 'paid';
  note?: string;
  createdAt: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  pinned: boolean;
  updatedAt: string;
}

export interface DocumentItem {
  id: string;
  name: string;
  folderId: string;
  size: string;
  type: 'pdf' | 'xlsx' | 'docx' | 'image' | 'code' | 'other';
  uploadDate: string;
  url?: string;
}

export interface Folder {
  id: string;
  name: string;
  parentId?: string;
}

export type ReminderType = 'task' | 'event' | 'study' | 'payment' | 'custom';

export interface Reminder {
  id: string;
  title: string;
  type: ReminderType;
  date: string;
  time: string;
  repeat: 'none' | 'daily' | 'weekly' | 'monthly';
  status: 'active' | 'dismissed';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  currency: string;
  timezone: string;
  language: string;
}

export type ActionType = 'create_task' | 'create_event' | 'create_expense' | 'create_reminder' | 'generate_plan';

export interface AIActionProposal {
  id: string;
  type: ActionType;
  title: string;
  data: Record<string, any>;
  confirmed?: boolean;
}

export interface AIMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  proposals?: AIActionProposal[];
}

export interface DashboardWidget {
  id: string;
  title: string;
  enabled: boolean;
  order: number;
}
