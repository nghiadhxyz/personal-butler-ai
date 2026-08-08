import React, { useState, useEffect } from 'react';
import { ButlerProvider, useButler } from './context/ButlerContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { CommandPalette } from './components/CommandPalette';
import { ActionConfirmModal } from './components/ActionConfirmModal';
import { AIActionProposal } from './types';

// Views
import { DashboardView } from './views/DashboardView';
import { TasksView } from './views/TasksView';
import { CalendarView } from './views/CalendarView';
import { GoalsView } from './views/GoalsView';
import { LifePlannerView } from './views/LifePlannerView';
import { StudyView } from './views/StudyView';
import { FinanceView } from './views/FinanceView';
import { NotesDocsView } from './views/NotesDocsView';
import { AnalyticsView } from './views/AnalyticsView';
import { AiButlerChatView } from './views/AiButlerChatView';
import { RemindersView } from './views/RemindersView';
import { SettingsView } from './views/SettingsView';

const MainLayout: React.FC = () => {
  const { tasks, reminders, executeProposal } = useButler();
  
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isCommandOpen, setIsCommandOpen] = useState<boolean>(false);
  const [selectedProposal, setSelectedProposal] = useState<AIActionProposal | null>(null);

  // Keyboard shortcut for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const pendingTasksCount = tasks.filter(t => t.status !== 'completed').length;
  const activeRemindersCount = reminders.filter(r => r.status === 'active').length;

  const handleConfirmProposal = () => {
    if (selectedProposal) {
      executeProposal(selectedProposal);
      setSelectedProposal(null);
    }
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView onNavigateTab={setActiveTab} />;
      case 'tasks':
        return <TasksView />;
      case 'calendar':
        return <CalendarView />;
      case 'goals':
        return <GoalsView />;
      case 'life-planner':
        return <LifePlannerView />;
      case 'study':
        return <StudyView />;
      case 'finance':
        return <FinanceView />;
      case 'notes':
        return <NotesDocsView initialTab="notes" />;
      case 'documents':
        return <NotesDocsView initialTab="documents" />;
      case 'analytics':
        return <AnalyticsView />;
      case 'ai-butler':
        return <AiButlerChatView onSelectProposal={setSelectedProposal} />;
      case 'reminders':
        return <RemindersView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView onNavigateTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex font-sans antialiased transition-colors duration-200">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        pendingTasksCount={pendingTasksCount}
        remindersCount={activeRemindersCount}
      />

      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen overflow-x-hidden">
        {/* Top Header */}
        <Header
          onOpenCommand={() => setIsCommandOpen(true)}
          onNavigateTab={setActiveTab}
        />

        {/* View Canvas */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {renderActiveView()}
        </main>
      </div>

      {/* Command Palette Modal (Cmd+K) */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onSelectProposal={(proposal) => setSelectedProposal(proposal)}
        onNavigateTab={setActiveTab}
      />

      {/* Action Proposal Confirmation Modal */}
      <ActionConfirmModal
        proposal={selectedProposal}
        onConfirm={handleConfirmProposal}
        onCancel={() => setSelectedProposal(null)}
      />
    </div>
  );
};

export default function App() {
  return (
    <ButlerProvider>
      <MainLayout />
    </ButlerProvider>
  );
}
