import React, { useState } from 'react';
import { useButler } from '../context/ButlerContext';
import {
  Bell, Search, Sun, Moon, Sparkles, User, ChevronDown, CheckCircle, AlertTriangle, Clock
} from 'lucide-react';

interface Props {
  onOpenCommand: () => void;
  onNavigateTab: (tab: string) => void;
}

export const Header: React.FC<Props> = ({ onOpenCommand, onNavigateTab }) => {
  const { user, reminders, tasks, expenses, budget, isDarkMode, toggleDarkMode } = useButler();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Active reminders
  const activeReminders = reminders.filter(r => r.status === 'active');
  const urgentTasks = tasks.filter(t => t.priority === 'urgent' && t.status !== 'completed');
  
  // Budget alert check
  const currentMonth = new Date().toISOString().slice(0, 7);
  const totalExpenseMonth = expenses
    .filter(e => e.date.startsWith(currentMonth))
    .reduce((sum, e) => sum + e.amount, 0);
  const isBudgetWarning = totalExpenseMonth > budget.monthlyBudget * 0.8;

  const totalNotifCount = activeReminders.length + urgentTasks.length + (isBudgetWarning ? 1 : 0);

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-4 sm:px-6 py-3.5 flex items-center justify-between transition-colors">
      {/* Greeting Title */}
      <div>
        <h1 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <span>Chào buổi sáng, {user.name}</span>
          <span className="text-xl animate-bounce">👋</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
          Dưới đây là tổng quan sinh hoạt và công việc hôm nay của bạn.
        </p>
      </div>

      {/* Action Controls */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* Command Bar Button */}
        <button
          onClick={onOpenCommand}
          className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/70 dark:hover:bg-slate-700/80 text-slate-600 dark:text-slate-300 px-3 py-1.5 rounded-xl text-xs font-medium border border-slate-200/60 dark:border-slate-700/60 transition-colors"
        >
          <Search className="w-3.5 h-3.5 text-slate-400" />
          <span className="hidden md:inline">Nhập câu lệnh tự nhiên hoặc tìm kiếm...</span>
          <span className="md:hidden">Tìm kiếm...</span>
          <kbd className="hidden lg:inline-block bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 text-[10px] px-1.5 py-0.5 rounded font-sans">
            ⌘K
          </kbd>
        </button>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          title="Chuyển đổi giao diện Sáng / Tối"
          className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
        </button>

        {/* Notifications Center */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
          >
            <Bell className="w-4 h-4" />
            {totalNotifCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900 animate-pulse" />
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-4 z-50 animate-fadeIn space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center">
                  <Bell className="w-3.5 h-3.5 mr-1.5 text-indigo-500" /> Thông Báo Quản Gia ({totalNotifCount})
                </h4>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-[11px] text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Đóng
                </button>
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {isBudgetWarning && (
                  <div
                    onClick={() => { onNavigateTab('finance'); setShowNotifications(false); }}
                    className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/50 dark:border-amber-800/40 text-xs flex items-start space-x-2 cursor-pointer"
                  >
                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-amber-900 dark:text-amber-200">Cảnh báo ngân sách!</p>
                      <p className="text-amber-700 dark:text-amber-400 text-[11px]">
                        Bạn đã tiêu dùng {(totalExpenseMonth / 1000).toLocaleString('vi-VN')}k / {(budget.monthlyBudget / 1000).toLocaleString('vi-VN')}k VND (hơn 80% hạn mức).
                      </p>
                    </div>
                  </div>
                )}

                {urgentTasks.map(t => (
                  <div
                    key={t.id}
                    onClick={() => { onNavigateTab('tasks'); setShowNotifications(false); }}
                    className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/50 dark:border-rose-800/40 text-xs flex items-start space-x-2 cursor-pointer"
                  >
                    <Clock className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-rose-900 dark:text-rose-200">{t.title}</p>
                      <p className="text-rose-700 dark:text-rose-400 text-[11px]">
                        Task khẩn cấp • Deadline: {t.dueDate}
                      </p>
                    </div>
                  </div>
                ))}

                {activeReminders.map(r => (
                  <div
                    key={r.id}
                    onClick={() => { onNavigateTab('reminders'); setShowNotifications(false); }}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 text-xs flex items-start space-x-2 cursor-pointer hover:bg-slate-100 transition-colors"
                  >
                    <Sparkles className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200">{r.title}</p>
                      <p className="text-slate-500 dark:text-slate-400 text-[11px]">
                        {r.date} lúc {r.time}
                      </p>
                    </div>
                  </div>
                ))}

                {totalNotifCount === 0 && (
                  <p className="text-center py-4 text-xs text-slate-400">
                    Không có thông báo mới nào. Quản gia đã sắp xếp ổn định!
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white font-bold flex items-center justify-center text-xs shadow-md shadow-indigo-500/20">
              {user.name.charAt(0)}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">{user.name}</p>
              <p className="text-[10px] text-slate-400 leading-tight">Master Plan</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-2 z-50 animate-fadeIn space-y-1">
              <button
                onClick={() => { onNavigateTab('settings'); setShowProfileMenu(false); }}
                className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors flex items-center space-x-2"
              >
                <User className="w-4 h-4 text-slate-400" />
                <span>Hồ Sơ & Cài Đặt</span>
              </button>
              <button
                onClick={() => { onNavigateTab('ai-butler'); setShowProfileMenu(false); }}
                className="w-full text-left px-3 py-2 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 rounded-xl transition-colors flex items-center space-x-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Trò Chuyện Quản Gia AI</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
