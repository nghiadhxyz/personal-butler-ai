import React, { useState } from 'react';
import { useButler } from '../context/ButlerContext';
import {
  CheckSquare, Calendar, DollarSign, Clock, Sparkles, TrendingUp,
  AlertTriangle, ArrowRight, Plus, SlidersHorizontal, Eye, EyeOff,
  BookOpen, Target, CheckCircle2, Circle, Flame
} from 'lucide-react';

interface Props {
  onNavigateTab: (tab: string) => void;
  onOpenCommand: () => void;
}

export const DashboardView: React.FC<Props> = ({ onNavigateTab, onOpenCommand }) => {
  const {
    tasks, toggleTaskComplete, events, expenses, budget,
    goals, reminders, subjects, isDarkMode, widgets, toggleWidget
  } = useButler();

  const [showWidgetModal, setShowWidgetModal] = useState(false);

  // Derived stats for Today
  const todayStr = new Date().toISOString().split('T')[0];
  
  const todayTasks = tasks.filter(t => t.dueDate === todayStr || t.status === 'in_progress' || t.priority === 'urgent');
  const completedTodayTasksCount = tasks.filter(t => t.status === 'completed' && t.dueDate === todayStr).length;
  
  const todayEvents = events.filter(e => e.startTime.startsWith(todayStr) || true).slice(0, 4); // show top 4 events

  const todayExpenses = expenses.filter(e => e.date === todayStr);
  const totalTodaySpent = todayExpenses.reduce((sum, e) => sum + e.amount, 0);

  const currentMonthStr = todayStr.slice(0, 7);
  const monthExpenses = expenses.filter(e => e.date.startsWith(currentMonthStr));
  const totalMonthSpent = monthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const remainingBudget = budget.monthlyBudget - totalMonthSpent;

  const activeReminders = reminders.filter(r => r.status === 'active').slice(0, 3);

  // Check enabled widgets
  const isEnabled = (id: string) => {
    const w = widgets.find(item => item.id === id);
    return w ? w.enabled : true;
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Banner & Quick Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 p-6 rounded-3xl text-white shadow-xl shadow-indigo-500/10">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-medium text-indigo-100">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
            <span>AI Butler Active • Syncing Live</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            Quản gia Cá nhân đã sẵn sàng hỗ trợ!
          </h2>
          <p className="text-xs text-indigo-100/90 max-w-xl leading-relaxed">
            Hôm nay bạn có <strong className="text-white">{todayTasks.length} công việc</strong> cần chú ý và <strong className="text-white">{todayEvents.length} lịch trình</strong> diễn ra.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={onOpenCommand}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-white text-indigo-700 font-semibold text-xs shadow-md hover:bg-indigo-50 active:scale-95 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ra Lệnh Cho AI (⌘K)</span>
          </button>

          <button
            onClick={() => setShowWidgetModal(true)}
            title="Tùy chỉnh Widget Dashboard"
            className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* WIDGET 1: TODAY'S OVERVIEW STATS */}
      {isEnabled('today_overview') && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Tasks Hôm Nay</span>
              <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                <CheckSquare className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-bold text-slate-900 dark:text-white">{completedTodayTasksCount}/{todayTasks.length}</span>
              <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-1.5 py-0.5 rounded">
                {todayTasks.length > 0 ? Math.round((completedTodayTasksCount / todayTasks.length) * 100) : 100}% Tỷ lệ
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Sự Kiện Lịch</span>
              <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                <Calendar className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-bold text-slate-900 dark:text-white">{todayEvents.length} Sự Kiện</span>
              <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-1.5 py-0.5 rounded">
                Hôm Nay
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Chi Tiêu Hôm Nay</span>
              <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                <DollarSign className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-lg font-bold text-slate-900 dark:text-white">{totalTodaySpent.toLocaleString('vi-VN')} đ</span>
              <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                VND
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Ngân Sách Còn Lại</span>
              <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className={`text-lg font-bold ${remainingBudget < 1000000 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-white'}`}>
                {(remainingBudget / 1000000).toFixed(2)} triệu
              </span>
              <span className="text-[10px] font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/50 px-1.5 py-0.5 rounded">
                Tháng 8
              </span>
            </div>
          </div>
        </div>
      )}

      {/* AI BUTLER INSIGHT CARD */}
      {isEnabled('ai_insights') && (
        <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Sparkles className="w-48 h-48 text-indigo-400" />
          </div>

          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-xl bg-indigo-500/20 border border-indigo-500/30">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">AI Butler Insights & Đề Xuất</h3>
                  <p className="text-[11px] text-slate-400">Phân tích cá nhân hóa theo thời gian thực</p>
                </div>
              </div>
              <button
                onClick={() => onNavigateTab('life-planner')}
                className="flex items-center space-x-1 px-3 py-1.5 text-xs font-medium text-indigo-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-xl transition-colors"
              >
                <span>Xem Life Planner</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-xs space-y-2.5 leading-relaxed">
              <p className="text-slate-200">
                🤖 <strong>Chào Nghĩa</strong>, bạn có 3 deadline quan trọng trong 5 ngày tới liên quan đến <em>Luận văn tốt nghiệp</em> &amp; <em>SmartPLS</em>.
              </p>
              <div className="space-y-1.5 pl-2 border-l-2 border-indigo-400 text-slate-300">
                <p>1. 🎯 Hoàn thành phân tích Chương 4 Báo cáo Nghiên cứu trong hôm nay (Ưu tiên cao).</p>
                <p>2. 📊 Dành 90 phút ngày mai soạn 15 slide thuyết trình trước Thầy Dũng.</p>
                <p>3. 💡 Chi tiêu ăn uống tuần này đã giảm 12% so với tuần trước, duy trì rất tốt!</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TWO COLUMN SECTION: TODAY'S TASKS & UPCOMING EVENTS TIMELINE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* WIDGET: TODAY'S TASKS */}
        {isEnabled('today_tasks') && (
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <CheckSquare className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">Công Việc Cần Làm</h3>
              </div>
              <button
                onClick={() => onNavigateTab('tasks')}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-1"
              >
                <span>Xem tất cả</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {todayTasks.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">Không có task nào hoàn thành hay cần thực hiện hôm nay.</p>
              ) : (
                todayTasks.map(t => {
                  const isDone = t.status === 'completed';
                  return (
                    <div
                      key={t.id}
                      className={`
                        p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3
                        ${isDone
                          ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-800 opacity-60'
                          : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                        }
                      `}
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <button
                          onClick={() => toggleTaskComplete(t.id)}
                          className="shrink-0 text-indigo-600 dark:text-indigo-400 hover:scale-110 transition-transform"
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-400" />
                          )}
                        </button>
                        <div className="min-w-0">
                          <p className={`text-xs font-medium truncate ${isDone ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                            {t.title}
                          </p>
                          <div className="flex items-center space-x-2 mt-0.5 text-[10px] text-slate-400">
                            <span className="capitalize">{t.category}</span>
                            <span>•</span>
                            <span>Hạn: {t.dueDate}</span>
                          </div>
                        </div>
                      </div>

                      <span className={`
                        text-[10px] font-bold uppercase px-2 py-0.5 rounded-md shrink-0
                        ${t.priority === 'urgent' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' :
                          t.priority === 'high' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' :
                          'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}
                      `}>
                        {t.priority}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* WIDGET: UPCOMING EVENTS TIMELINE */}
        {isEnabled('upcoming_events') && (
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">Lịch Trình Hôm Nay</h3>
              </div>
              <button
                onClick={() => onNavigateTab('calendar')}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1"
              >
                <span>Mở Lịch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
              {todayEvents.map((evt, idx) => {
                const startTimeFormatted = evt.startTime.split('T')[1]?.substring(0, 5) || '08:00';
                return (
                  <div key={evt.id} className="relative flex items-start space-x-3 text-xs">
                    <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-blue-500 ring-4 ring-white dark:ring-slate-900" />
                    <div className="shrink-0 w-12 font-mono font-bold text-slate-400 dark:text-slate-500">
                      {startTimeFormatted}
                    </div>
                    <div className="flex-1 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                      <p className="font-semibold text-slate-900 dark:text-white">{evt.title}</p>
                      {evt.location && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">📍 {evt.location}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* FINANCE & GOALS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* WIDGET: FINANCE SUMMARY */}
        {isEnabled('finance_summary') && (
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <DollarSign className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">Tổng Quan Tài Chính</h3>
              </div>
              <button
                onClick={() => onNavigateTab('finance')}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center space-x-1"
              >
                <span>Chi tiết</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Đã tiêu / Ngân sách</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {totalMonthSpent.toLocaleString('vi-VN')} / {budget.monthlyBudget.toLocaleString('vi-VN')} VND
                  </span>
                </div>

                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      (budget.monthlyBudget > 0 && totalMonthSpent / budget.monthlyBudget > 0.8) ? 'bg-rose-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min(100, budget.monthlyBudget > 0 ? Math.round((totalMonthSpent / budget.monthlyBudget) * 100) : 0)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* WIDGET: GOALS OVERVIEW */}
        {isEnabled('goals_overview') && (
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Target className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">Mục Tiêu Chính</h3>
              </div>
              <button
                onClick={() => onNavigateTab('goals')}
                className="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline flex items-center space-x-1"
              >
                <span>Xem Goals</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {goals.slice(0, 2).map(g => (
                <div key={g.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-900 dark:text-white">{g.title}</span>
                    <span className="font-bold text-purple-600 dark:text-purple-400">{g.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                    <div className="bg-purple-600 h-full rounded-full" style={{ width: `${g.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* WIDGET CUSTOMIZATION MODAL */}
      {showWidgetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Tùy Chỉnh Widget Dashboard</h3>
              <button onClick={() => setShowWidgetModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <p className="text-xs text-slate-500">Bật / Tắt các khối hiển thị trên trang Dashboard theo sở thích của bạn:</p>

            <div className="space-y-2">
              {widgets.map(w => (
                <div key={w.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs">
                  <span className="font-medium text-slate-800 dark:text-slate-200">{w.title}</span>
                  <button
                    onClick={() => toggleWidget(w.id)}
                    className={`p-1.5 rounded-lg text-white font-medium flex items-center space-x-1 ${w.enabled ? 'bg-indigo-600' : 'bg-slate-400'}`}
                  >
                    {w.enabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span className="text-[10px]">{w.enabled ? 'Hiện' : 'Ẩn'}</span>
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowWidgetModal(false)}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold"
            >
              Lưu & Đồng Ý
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
