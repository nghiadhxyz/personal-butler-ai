import React, { useState } from 'react';
import {
  LayoutDashboard, CheckSquare, Calendar, Target, Sparkles, BookOpen,
  DollarSign, FileText, Folder, BarChart3, Bot, Bell, Settings,
  GraduationCap, Wallet, BookMarked, Layers, ChevronRight, Menu, X, Compass
} from 'lucide-react';

interface Props {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  pendingTasksCount: number;
  remindersCount: number;
}

export const Sidebar: React.FC<Props> = ({
  activeTab, onSelectTab, pendingTasksCount, remindersCount
}) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menuSections = [
    {
      title: null,
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      ],
    },
    {
      title: 'PRODUCTIVITY',
      items: [
        { id: 'tasks', label: 'Tasks', icon: CheckSquare, badge: pendingTasksCount },
        { id: 'calendar', label: 'Calendar', icon: Calendar },
        { id: 'goals', label: 'Goals', icon: Target },
        { id: 'life-planner', label: 'Life Planner', icon: Compass, isAi: true },
      ],
    },
    {
      title: 'STUDY',
      items: [
        { id: 'study', label: 'Quản Lý Học Tập', icon: GraduationCap },
      ],
    },
    {
      title: 'FINANCE',
      items: [
        { id: 'finance', label: 'Tài Chính & Hạn Mức', icon: Wallet },
      ],
    },
    {
      title: 'KNOWLEDGE',
      items: [
        { id: 'notes', label: 'Ghi Chú (Notes)', icon: FileText },
        { id: 'documents', label: 'Tài Liệu (Docs)', icon: Folder },
      ],
    },
    {
      title: 'SYSTEM',
      items: [
        { id: 'analytics', label: 'Analytics', icon: BarChart3 },
        { id: 'ai-butler', label: 'AI Butler', icon: Bot, isAi: true },
        { id: 'reminders', label: 'Reminders', icon: Bell, badge: remindersCount },
        { id: 'settings', label: 'Settings', icon: Settings },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Menu Button Top Left */}
      <div className="lg:hidden fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-3.5 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center active:scale-95 transition-transform"
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Backdrop for mobile */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-xs"
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed lg:static top-0 left-0 bottom-0 z-40
        w-64 bg-slate-900 text-slate-300 border-r border-slate-800
        flex flex-col justify-between transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
            </div>
          </div>
          <div>
            <h2 className="font-bold text-white text-base tracking-tight leading-tight">
              Personal Butler
            </h2>
            <p className="text-[10px] text-indigo-400 font-medium tracking-wide uppercase">
              Your life. Organized.
            </p>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 custom-scrollbar">
          {menuSections.map((section, idx) => (
            <div key={idx} className="space-y-1">
              {section.title && (
                <p className="px-3 text-[10px] font-bold text-slate-500 tracking-wider uppercase mb-2">
                  {section.title}
                </p>
              )}
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectTab(item.id);
                      setIsMobileOpen(false);
                    }}
                    className={`
                      w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all group
                      ${isActive
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 font-semibold'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                      }
                    `}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : item.isAi ? 'text-indigo-400' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>

                    <div className="flex items-center space-x-1.5">
                      {item.isAi && !isActive && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                          AI
                        </span>
                      )}
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className={`
                          text-[10px] font-bold px-2 py-0.5 rounded-full
                          ${isActive ? 'bg-white/20 text-white' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'}
                        `}>
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* User Card Footer */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-950/40">
          <div className="p-3 rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center text-xs shrink-0">
              N
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">Nghĩa (User)</p>
              <p className="text-[10px] text-slate-400 truncate">nghia@student.hcmute.edu.vn</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
