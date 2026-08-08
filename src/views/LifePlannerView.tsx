import React, { useState } from 'react';
import { useButler } from '../context/ButlerContext';
import {
  Compass, Sparkles, Calendar, Clock, CheckSquare, Loader2,
  ArrowRight, Check, AlertCircle, RefreshCw
} from 'lucide-react';

export const LifePlannerView: React.FC = () => {
  const { tasks, events, addTask } = useButler();

  const [inputPrompt, setInputPrompt] = useState(
    'Tuần này tôi phải hoàn thành báo cáo nghiên cứu SmartPLS, làm 15 slide thuyết trình và học Python Data Analytics 90 phút mỗi ngày.'
  );

  const [isLoading, setIsLoading] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<any | null>(null);
  const [confirmedTasks, setConfirmedTasks] = useState<boolean>(false);

  const handleGeneratePlan = async () => {
    if (!inputPrompt.trim()) return;
    setIsLoading(true);
    setConfirmedTasks(false);

    try {
      const res = await fetch('/api/ai/planner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goalsInput: inputPrompt,
          tasksContext: tasks.slice(0, 5),
          calendarContext: events.slice(0, 5),
        }),
      });

      const data = await res.json();
      if (data.success && data.plan) {
        setGeneratedPlan(data.plan);
      }
    } catch (err) {
      console.error('Life planner error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmAddTasks = () => {
    if (!generatedPlan || !generatedPlan.proposedTasks) return;

    generatedPlan.proposedTasks.forEach((pTask: any) => {
      addTask({
        title: pTask.title,
        description: 'Tạo tự động bởi AI Life Planner',
        status: 'todo',
        priority: pTask.priority || 'high',
        category: pTask.category || 'study',
        dueDate: pTask.dueDate || new Date().toISOString().split('T')[0],
        tags: ['LifePlanner'],
        subtasks: [],
        progress: 0,
      });
    });

    setConfirmedTasks(true);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Compass className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span>AI Life Planner (Lập Kế Hoạch Cuộc Sống)</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Nhập mục tiêu hoặc khối lượng công việc, AI Butler sẽ tự động phân tích thời gian rảnh và đề xuất lịch trình tuần.
          </p>
        </div>
      </div>

      {/* Input Box */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-indigo-500" />
          <span>Nhập Khối Lượng Công Việc &amp; Mục Tiêu Tuần Này</span>
        </label>

        <textarea
          rows={3}
          value={inputPrompt}
          onChange={(e) => setInputPrompt(e.target.value)}
          placeholder="Ví dụ: Tuần này tôi phải hoàn thành báo cáo nghiên cứu, làm slide và học Python..."
          className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500 leading-relaxed"
        />

        <div className="flex justify-between items-center pt-2">
          <p className="text-[11px] text-slate-400">
            💡 AI sẽ đọc Lịch trùng và Hạn chót hiện tại để tránh xung đột thời gian.
          </p>

          <button
            onClick={handleGeneratePlan}
            disabled={isLoading || !inputPrompt.trim()}
            className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-500/20 disabled:opacity-50 transition-all"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Quản gia đang phân tích...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Lập Kế Hoạch Bằng AI</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* GENERATED SCHEDULE PLAN */}
      {generatedPlan && (
        <div className="space-y-6 animate-fadeIn">
          {/* Summary Box */}
          <div className="p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-900/60 text-xs text-indigo-900 dark:text-indigo-200 flex items-start space-x-3">
            <Sparkles className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="font-bold text-sm">Kết Quả Phân Tích Kế Hoạch Tuần Dành Cho Nghĩa</h4>
              <p className="leading-relaxed">{generatedPlan.summary}</p>
            </div>
          </div>

          {/* Daily Schedule Slots */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {generatedPlan.dailyPlans?.map((dp: any, idx: number) => (
              <div key={idx} className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
                <h4 className="font-bold text-xs uppercase text-indigo-600 dark:text-indigo-400 tracking-wider flex items-center">
                  <Calendar className="w-4 h-4 mr-1.5" /> {dp.day}
                </h4>

                <div className="space-y-2">
                  {dp.slots?.map((slot: any, sIdx: number) => (
                    <div key={sIdx} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                      <div className="flex justify-between font-mono text-[10px] text-slate-400">
                        <span>{slot.time}</span>
                        <span className="font-semibold text-indigo-500">{slot.category}</span>
                      </div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200">{slot.activity}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Proposed Tasks & Confirmation */}
          {generatedPlan.proposedTasks && generatedPlan.proposedTasks.length > 0 && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-2">
                  <CheckSquare className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <h4 className="font-bold text-base text-slate-900 dark:text-white">
                    Đề Xuất Tạo {generatedPlan.proposedTasks.length} Tasks Công Việc Tương Ứng
                  </h4>
                </div>

                {confirmedTasks ? (
                  <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-xs">
                    <Check className="w-4 h-4" />
                    <span>Đã thêm vào danh sách Tasks!</span>
                  </span>
                ) : (
                  <button
                    onClick={handleConfirmAddTasks}
                    className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow-md transition-all shrink-0"
                  >
                    <Check className="w-4 h-4" />
                    <span>Xác Nhận Tạo Tất Cả Tasks Này</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {generatedPlan.proposedTasks.map((pt: any, ptIdx: number) => (
                  <div key={ptIdx} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700 text-xs space-y-1">
                    <p className="font-semibold text-slate-900 dark:text-white">{pt.title}</p>
                    <div className="flex justify-between text-[10px] text-slate-400 pt-1">
                      <span>Hạn chót: {pt.dueDate}</span>
                      <span className="font-bold text-rose-500 uppercase">{pt.priority}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
