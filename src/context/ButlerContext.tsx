import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Task, CalendarEvent, Goal, Subject, Assignment, StudySession,
  Income, Expense, Debt, Budget, Note, Folder, DocumentItem, Reminder,
  UserProfile, DashboardWidget, AIActionProposal, Priority, TaskCategory, ExpenseCategory
} from '../types';
import {
  initialUserProfile, initialBudget, initialTasks, initialEvents,
  initialGoals, initialSubjects, initialAssignments, initialIncomes,
  initialExpenses, initialDebts, initialNotes, initialFolders, initialDocuments, initialReminders
} from '../data/seedData';

const defaultWidgets: DashboardWidget[] = [
  { id: 'today_overview', title: 'Tổng Quan Hôm Nay', enabled: true, order: 1 },
  { id: 'today_tasks', title: 'Công Việc Hôm Nay', enabled: true, order: 2 },
  { id: 'upcoming_events', title: 'Lịch Trình Sắp Tới', enabled: true, order: 3 },
  { id: 'ai_insights', title: 'Góc Nhìn Quản Gia AI', enabled: true, order: 4 },
  { id: 'finance_summary', title: 'Tài Chính & Hạn Mức', enabled: true, order: 5 },
  { id: 'study_tracker', title: 'Tiến Độ Học Tập', enabled: true, order: 6 },
  { id: 'goals_overview', title: 'Mục Tiêu Cá Nhân', enabled: true, order: 7 },
  { id: 'reminders_list', title: 'Nhắc Nhở Nổi Bật', enabled: true, order: 8 },
];

interface ButlerContextType {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  budget: Budget;
  updateBudget: (monthlyBudget: number) => void;
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTaskComplete: (id: string) => void;
  addSubTask: (taskId: string, title: string) => void;
  toggleSubTask: (taskId: string, subTaskId: string) => void;
  
  events: CalendarEvent[];
  addEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  updateEvent: (id: string, event: Partial<CalendarEvent>) => void;
  deleteEvent: (id: string) => void;
  
  goals: Goal[];
  addGoal: (goal: Omit<Goal, 'id'>) => void;
  updateGoal: (id: string, goal: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  toggleMilestone: (goalId: string, milestoneId: string) => void;
  
  subjects: Subject[];
  addSubject: (subject: Omit<Subject, 'id'>) => void;
  updateSubject: (id: string, subject: Partial<Subject>) => void;
  deleteSubject: (id: string) => void;
  
  assignments: Assignment[];
  addAssignment: (assignment: Omit<Assignment, 'id'>) => void;
  updateAssignment: (id: string, assignment: Partial<Assignment>) => void;
  deleteAssignment: (id: string) => void;
  
  studySessions: StudySession[];
  addStudySession: (session: Omit<StudySession, 'id'>) => void;
  
  incomes: Income[];
  addIncome: (income: Omit<Income, 'id'>) => void;
  deleteIncome: (id: string) => void;
  
  expenses: Expense[];
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: string) => void;

  debts: Debt[];
  addDebt: (debt: Omit<Debt, 'id' | 'createdAt' | 'status'>) => void;
  deleteDebt: (id: string) => void;
  toggleDebtStatus: (id: string) => void;
  
  clearFinancialData: () => void;
  setMonthlyBudget: (monthlyBudget: number) => void;
  
  notes: Note[];
  addNote: (note: Omit<Note, 'id' | 'updatedAt'>) => void;
  updateNote: (id: string, note: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  togglePinNote: (id: string) => void;
  
  folders: Folder[];
  documents: DocumentItem[];
  addFolder: (name: string) => void;
  addDocument: (doc: Omit<DocumentItem, 'id' | 'uploadDate'>) => void;
  deleteDocument: (id: string) => void;
  
  reminders: Reminder[];
  addReminder: (reminder: Omit<Reminder, 'id'>) => void;
  deleteReminder: (id: string) => void;
  toggleReminder: (id: string) => void;
  
  widgets: DashboardWidget[];
  toggleWidget: (id: string) => void;
  reorderWidgets: (newWidgets: DashboardWidget[]) => void;
  
  executeProposal: (proposal: AIActionProposal) => void;
  
  // Theme state
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const ButlerContext = createContext<ButlerContextType | undefined>(undefined);

export const ButlerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Helper to load or set initial state from localStorage
  const loadInitial = <T,>(key: string, fallback: T): T => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : fallback;
    } catch {
      return fallback;
    }
  };

  const [user, setUser] = useState<UserProfile>(() => loadInitial('butler_user', initialUserProfile));
  const [budget, setBudget] = useState<Budget>(() => loadInitial('butler_budget', initialBudget));
  const [tasks, setTasks] = useState<Task[]>(() => loadInitial('butler_tasks', initialTasks));
  const [events, setEvents] = useState<CalendarEvent[]>(() => loadInitial('butler_events', initialEvents));
  const [goals, setGoals] = useState<Goal[]>(() => loadInitial('butler_goals', initialGoals));
  const [subjects, setSubjects] = useState<Subject[]>(() => loadInitial('butler_subjects', initialSubjects));
  const [assignments, setAssignments] = useState<Assignment[]>(() => loadInitial('butler_assignments', initialAssignments));
  const [studySessions, setStudySessions] = useState<StudySession[]>(() => loadInitial('butler_study_sessions', []));
  const [incomes, setIncomes] = useState<Income[]>(() => loadInitial('butler_incomes', initialIncomes));
  const [expenses, setExpenses] = useState<Expense[]>(() => loadInitial('butler_expenses', initialExpenses));
  const [debts, setDebts] = useState<Debt[]>(() => loadInitial('butler_debts', initialDebts));
  const [notes, setNotes] = useState<Note[]>(() => loadInitial('butler_notes', initialNotes));
  const [folders, setFolders] = useState<Folder[]>(() => loadInitial('butler_folders', initialFolders));
  const [documents, setDocuments] = useState<DocumentItem[]>(() => loadInitial('butler_documents', initialDocuments));
  const [reminders, setReminders] = useState<Reminder[]>(() => loadInitial('butler_reminders', initialReminders));
  const [widgets, setWidgets] = useState<DashboardWidget[]>(() => loadInitial('butler_widgets', defaultWidgets));
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => loadInitial('butler_theme_dark', false));

  // Sync to localStorage
  useEffect(() => { localStorage.setItem('butler_user', JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem('butler_budget', JSON.stringify(budget)); }, [budget]);
  useEffect(() => { localStorage.setItem('butler_tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('butler_events', JSON.stringify(events)); }, [events]);
  useEffect(() => { localStorage.setItem('butler_goals', JSON.stringify(goals)); }, [goals]);
  useEffect(() => { localStorage.setItem('butler_subjects', JSON.stringify(subjects)); }, [subjects]);
  useEffect(() => { localStorage.setItem('butler_assignments', JSON.stringify(assignments)); }, [assignments]);
  useEffect(() => { localStorage.setItem('butler_incomes', JSON.stringify(incomes)); }, [incomes]);
  useEffect(() => { localStorage.setItem('butler_expenses', JSON.stringify(expenses)); }, [expenses]);
  useEffect(() => { localStorage.setItem('butler_debts', JSON.stringify(debts)); }, [debts]);
  useEffect(() => { localStorage.setItem('butler_notes', JSON.stringify(notes)); }, [notes]);
  useEffect(() => { localStorage.setItem('butler_folders', JSON.stringify(folders)); }, [folders]);
  useEffect(() => { localStorage.setItem('butler_documents', JSON.stringify(documents)); }, [documents]);
  useEffect(() => { localStorage.setItem('butler_reminders', JSON.stringify(reminders)); }, [reminders]);
  useEffect(() => { localStorage.setItem('butler_widgets', JSON.stringify(widgets)); }, [widgets]);
  useEffect(() => {
    localStorage.setItem('butler_theme_dark', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  // Clear all financial data
  const clearFinancialData = () => {
    setIncomes([]);
    setExpenses([]);
    setDebts([]);
    setBudget({ monthlyBudget: 0, currency: 'VND' });
    localStorage.setItem('butler_incomes', JSON.stringify([]));
    localStorage.setItem('butler_expenses', JSON.stringify([]));
    localStorage.setItem('butler_debts', JSON.stringify([]));
    localStorage.setItem('butler_budget', JSON.stringify({ monthlyBudget: 0, currency: 'VND' }));
  };

  const setMonthlyBudget = (monthlyBudget: number) => {
    setBudget(prev => ({ ...prev, monthlyBudget }));
  };
  const updateBudget = setMonthlyBudget;

  // Tasks CRUD
  const addTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: `task_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const updateTask = (id: string, updated: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updated } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const toggleTaskComplete = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const isDone = t.status === 'completed';
        return {
          ...t,
          status: isDone ? 'todo' : 'completed',
          progress: isDone ? 0 : 100,
        };
      }
      return t;
    }));
  };

  const addSubTask = (taskId: string, title: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const newSub = { id: `st_${Date.now()}`, title, completed: false };
        const updatedSubs = [...t.subtasks, newSub];
        const completedCount = updatedSubs.filter(s => s.completed).length;
        const progress = Math.round((completedCount / updatedSubs.length) * 100);
        return { ...t, subtasks: updatedSubs, progress };
      }
      return t;
    }));
  };

  const toggleSubTask = (taskId: string, subTaskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const updatedSubs = t.subtasks.map(s => s.id === subTaskId ? { ...s, completed: !s.completed } : s);
        const completedCount = updatedSubs.filter(s => s.completed).length;
        const progress = updatedSubs.length > 0 ? Math.round((completedCount / updatedSubs.length) * 100) : t.progress;
        return {
          ...t,
          subtasks: updatedSubs,
          progress,
          status: progress === 100 ? 'completed' : t.status,
        };
      }
      return t;
    }));
  };

  // Events
  const addEvent = (eventData: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = { ...eventData, id: `evt_${Date.now()}` };
    setEvents(prev => [...prev, newEvent]);
  };

  const updateEvent = (id: string, updated: Partial<CalendarEvent>) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, ...updated } : e));
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  // Goals
  const addGoal = (goalData: Omit<Goal, 'id'>) => {
    const newGoal: Goal = { ...goalData, id: `goal_${Date.now()}` };
    setGoals(prev => [newGoal, ...prev]);
  };

  const updateGoal = (id: string, updated: Partial<Goal>) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, ...updated } : g));
  };

  const deleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  const toggleMilestone = (goalId: string, milestoneId: string) => {
    setGoals(prev => prev.map(g => {
      if (g.id === goalId) {
        const updatedMs = g.milestones.map(m => m.id === milestoneId ? { ...m, completed: !m.completed } : m);
        const doneCount = updatedMs.filter(m => m.completed).length;
        const progress = updatedMs.length > 0 ? Math.round((doneCount / updatedMs.length) * 100) : g.progress;
        return { ...g, milestones: updatedMs, progress };
      }
      return g;
    }));
  };

  // Subjects
  const addSubject = (subjData: Omit<Subject, 'id'>) => {
    const newSubj: Subject = { ...subjData, id: `sub_${Date.now()}` };
    setSubjects(prev => [...prev, newSubj]);
  };

  const updateSubject = (id: string, updated: Partial<Subject>) => {
    setSubjects(prev => prev.map(s => s.id === id ? { ...s, ...updated } : s));
  };

  const deleteSubject = (id: string) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
  };

  // Assignments
  const addAssignment = (asgData: Omit<Assignment, 'id'>) => {
    const newAsg: Assignment = { ...asgData, id: `asg_${Date.now()}` };
    setAssignments(prev => [newAsg, ...prev]);
  };

  const updateAssignment = (id: string, updated: Partial<Assignment>) => {
    setAssignments(prev => prev.map(a => a.id === id ? { ...a, ...updated } : a));
  };

  const deleteAssignment = (id: string) => {
    setAssignments(prev => prev.filter(a => a.id !== id));
  };

  // Study Sessions
  const addStudySession = (sessData: Omit<StudySession, 'id'>) => {
    const newSess: StudySession = { ...sessData, id: `sess_${Date.now()}` };
    setStudySessions(prev => [newSess, ...prev]);
  };

  // Incomes & Expenses
  const addIncome = (incData: Omit<Income, 'id'>) => {
    const newInc: Income = { ...incData, id: `inc_${Date.now()}` };
    setIncomes(prev => [newInc, ...prev]);
  };

  const deleteIncome = (id: string) => {
    setIncomes(prev => prev.filter(i => i.id !== id));
  };

  const addExpense = (expData: Omit<Expense, 'id'>) => {
    const newExp: Expense = { ...expData, id: `exp_${Date.now()}` };
    setExpenses(prev => [newExp, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  // Debts
  const addDebt = (debtData: Omit<Debt, 'id' | 'createdAt' | 'status'>) => {
    const newDebt: Debt = {
      ...debtData,
      id: `debt_${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setDebts(prev => [newDebt, ...prev]);
  };

  const deleteDebt = (id: string) => {
    setDebts(prev => prev.filter(d => d.id !== id));
  };

  const toggleDebtStatus = (id: string) => {
    setDebts(prev => prev.map(d => d.id === id ? { ...d, status: d.status === 'pending' ? 'paid' : 'pending' } : d));
  };

  // Notes
  const addNote = (noteData: Omit<Note, 'id' | 'updatedAt'>) => {
    const newNote: Note = {
      ...noteData,
      id: `note_${Date.now()}`,
      updatedAt: new Date().toISOString(),
    };
    setNotes(prev => [newNote, ...prev]);
  };

  const updateNote = (id: string, updated: Partial<Note>) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, ...updated, updatedAt: new Date().toISOString() } : n));
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const togglePinNote = (id: string) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, pinned: !n.pinned } : n));
  };

  // Documents & Folders
  const addFolder = (name: string) => {
    const newFolder: Folder = { id: `fld_${Date.now()}`, name };
    setFolders(prev => [...prev, newFolder]);
  };

  const addDocument = (docData: Omit<DocumentItem, 'id' | 'uploadDate'>) => {
    const newDoc: DocumentItem = {
      ...docData,
      id: `doc_${Date.now()}`,
      uploadDate: new Date().toISOString().split('T')[0],
    };
    setDocuments(prev => [newDoc, ...prev]);
  };

  const deleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  // Reminders
  const addReminder = (remData: Omit<Reminder, 'id'>) => {
    const newRem: Reminder = { ...remData, id: `rem_${Date.now()}` };
    setReminders(prev => [newRem, ...prev]);
  };

  const deleteReminder = (id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  const toggleReminder = (id: string) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, status: r.status === 'active' ? 'dismissed' : 'active' } : r));
  };

  // Widgets
  const toggleWidget = (id: string) => {
    setWidgets(prev => prev.map(w => w.id === id ? { ...w, enabled: !w.enabled } : w));
  };

  const reorderWidgets = (newWidgets: DashboardWidget[]) => {
    setWidgets(newWidgets);
  };

  // Execute AI Action Proposals
  const executeProposal = (proposal: AIActionProposal) => {
    const d = proposal.data || {};
    const todayStr = new Date().toISOString().split('T')[0];

    switch (proposal.type) {
      case 'create_task':
        addTask({
          title: d.title || proposal.title || 'Nhiệm vụ mới',
          description: d.description || '',
          status: 'todo',
          priority: (d.priority as Priority) || 'high',
          category: (d.category as TaskCategory) || 'study',
          dueDate: d.dueDate || todayStr,
          tags: ['AI-Created'],
          subtasks: [],
          progress: 0,
        });
        break;

      case 'create_event':
        addEvent({
          title: d.title || proposal.title || 'Sự kiện mới',
          startTime: d.startTime || `${todayStr}T09:00:00`,
          endTime: d.endTime || `${todayStr}T10:30:00`,
          location: d.location || 'Online',
          description: d.description || 'Tạo bởi Butler AI',
          category: d.category || 'Study',
          color: '#3b82f6',
        });
        break;

      case 'create_expense':
        addExpense({
          amount: Number(d.amount) || 50000,
          category: (d.category as ExpenseCategory) || 'Food',
          date: d.date || todayStr,
          paymentMethod: d.paymentMethod || 'E-Wallet',
          note: d.note || proposal.title || 'Chi tiêu nhanh',
        });
        break;

      case 'create_reminder':
        addReminder({
          title: d.title || proposal.title || 'Nhắc nhở mới',
          type: d.type || 'task',
          date: d.date || todayStr,
          time: d.time || '09:00',
          repeat: 'none',
          status: 'active',
        });
        break;

      default:
        console.log('Action type not supported:', proposal.type);
    }
  };

  return (
    <ButlerContext.Provider value={{
      user, setUser, budget, updateBudget,
      tasks, addTask, updateTask, deleteTask, toggleTaskComplete, addSubTask, toggleSubTask,
      events, addEvent, updateEvent, deleteEvent,
      goals, addGoal, updateGoal, deleteGoal, toggleMilestone,
      subjects, addSubject, updateSubject, deleteSubject,
      assignments, addAssignment, updateAssignment, deleteAssignment,
      studySessions, addStudySession,
      incomes, addIncome, deleteIncome,
      expenses, addExpense, deleteExpense,
      debts, addDebt, deleteDebt, toggleDebtStatus,
      clearFinancialData, setMonthlyBudget,
      notes, addNote, updateNote, deleteNote, togglePinNote,
      folders, documents, addFolder, addDocument, deleteDocument,
      reminders, addReminder, deleteReminder, toggleReminder,
      widgets, toggleWidget, reorderWidgets,
      executeProposal, isDarkMode, toggleDarkMode
    }}>
      {children}
    </ButlerContext.Provider>
  );
};

export const useButler = () => {
  const context = useContext(ButlerContext);
  if (!context) throw new Error('useButler must be used within ButlerProvider');
  return context;
};
