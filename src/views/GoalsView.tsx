import React, { useState } from 'react';
import { useButler } from '../context/ButlerContext';
import { Goal, Milestone } from '../types';
import {
  Target, Plus, Sparkles, CheckCircle2, Circle, Calendar,
  TrendingUp, Award, Layers, Trash2, Edit3, X, Loader2
} from 'lucide-react';

export const GoalsView: React.FC = () => {
  const { goals, addGoal, updateGoal, deleteGoal, toggleMilestone, addTask } = useButler();

  const [showGoalModal, setShowGoalModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Academic');
  const [startDate, setStartDate] = useState('2026-01-01');
  const [deadline, setDeadline] = useState('2026-12-31');

  const [isAiDecomposing, setIsAiDecomposing] = useState<string | null>(null);

  const openNewGoalModal = () => {
    setEditingGoal(null);
    setTitle('');
    setDescription('');
    setCategory('Academic');
    setStartDate('2026-01-01');
    setDeadline('2026-12-31');
    setShowGoalModal(true);
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingGoal) {
      updateGoal(editingGoal.id, {
        title, description, category, startDate, deadline
      });
    } else {
      addGoal({
        title,
        description,
        category,
        startDate,
        deadline,
        progress: 0,
        milestones: [
          { id: `m_${Date.now()}_1`, title: 'Thiết lập chỉ số KPIs & lập kế hoạch', completed: false },
          { id: `m_${Date.now()}_2`, title: 'Bắt đầu triển khai giai đoạn 1', completed: false },
        ]
      });
    }
    setShowGoalModal(false);
  };

  // AI Breakdown Goal into actionable Tasks
  const handleAiBreakdownGoal = async (goal: Goal) => {
    setIsAiDecomposing(goal.id);
    try {
      const res = await fetch('/api/ai/command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          command: `Chia nhỏ mục tiêu cá nhân: "${goal.title}" thành 3 task cụ thể`
        })
      });
      const data = await res.json();
      if (data.success && data.result?.data) {
        addTask({
          title: data.result.data.title || `Task liên quan mục tiêu: ${goal.title}`,
          description: `Tạo từ mục tiêu: ${goal.title}`,
          status: 'todo',
          priority: 'high',
          category: 'study',
          dueDate: goal.deadline,
          tags: ['Goal-Task'],
          subtasks: [],
          progress: 0,
        });
        alert(`Đã tạo tự động Task công việc mới cho Mục tiêu "${goal.title}"!`);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiDecomposing(null);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Target className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            <span>Mục Tiêu Cá Nhân (Goals &amp; OKRs)</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Theo dõi cột mốc phát triển bản thân, học tập, công việc và tài chính.
          </p>
        </div>

        <button
          onClick={openNewGoalModal}
          className="flex items-center space-x-1.5 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-purple-500/20 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Tạo Mục Tiêu Mới</span>
        </button>
      </div>

      {/* Goals Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map(goal => (
          <div
            key={goal.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-lg bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300">
                  {goal.category}
                </span>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => handleAiBreakdownGoal(goal)}
                    disabled={isAiDecomposing === goal.id}
                    title="Dùng AI phân tích mục tiêu thành Tasks"
                    className="p-1.5 rounded-lg text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950 transition-colors"
                  >
                    {isAiDecomposing === goal.id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                  </button>
                  <button onClick={() => deleteGoal(goal.id)} className="p-1.5 text-slate-400 hover:text-rose-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">{goal.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{goal.description}</p>

              {/* Progress Bar */}
              <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-500">Tiến độ tổng thể</span>
                  <span className="text-purple-600 dark:text-purple-400">{goal.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-purple-600 h-full rounded-full transition-all" style={{ width: `${goal.progress}%` }} />
                </div>
              </div>

              {/* Milestones Checklist */}
              <div className="space-y-2 pt-2">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Cột Mốc (Milestones)</p>
                <div className="space-y-1.5">
                  {goal.milestones.map(m => (
                    <div
                      key={m.id}
                      onClick={() => toggleMilestone(goal.id, m.id)}
                      className="flex items-start space-x-2.5 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer transition-colors text-xs"
                    >
                      <button className="mt-0.5 shrink-0 text-purple-600 dark:text-purple-400">
                        {m.completed ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Circle className="w-4 h-4 text-slate-300" />}
                      </button>
                      <span className={`text-slate-800 dark:text-slate-200 leading-tight ${m.completed ? 'line-through text-slate-400' : ''}`}>
                        {m.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center"><Calendar className="w-3.5 h-3.5 mr-1" /> Hạn: {goal.deadline}</span>
              <span className="font-semibold text-purple-600 dark:text-purple-400">Target 2026</span>
            </div>
          </div>
        ))}
      </div>

      {/* GOAL MODAL */}
      {showGoalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Tạo Mục Tiêu Mới</h3>
              <button onClick={() => setShowGoalModal(false)} className="text-slate-400"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleSaveGoal} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 font-semibold mb-1">Mục tiêu (*)</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ví dụ: Đạt GPA 3.7+ Tốt nghiệp loại Giỏi"
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">Mô tả ngắn</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Danh mục</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-slate-900 dark:text-white outline-none"
                  >
                    <option value="Academic">Học Tập (Academic)</option>
                    <option value="Personal Development">Phát Triển Bản Thân</option>
                    <option value="Finance">Tài Chính</option>
                    <option value="Career">Sự Nghiệp</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Hạn hoàn thành</label>
                  <input
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-slate-900 dark:text-white outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button type="button" onClick={() => setShowGoalModal(false)} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 rounded-xl font-medium">Hủy</button>
                <button type="submit" className="px-4 py-2 bg-purple-600 text-white rounded-xl font-semibold shadow-md">Lưu Mục Tiêu</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
