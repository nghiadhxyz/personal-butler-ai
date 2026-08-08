import React, { useState } from 'react';
import { useButler } from '../context/ButlerContext';
import { Task, Priority, TaskStatus, TaskCategory } from '../types';
import {
  Plus, Search, Filter, LayoutList, Kanban, Calendar, CheckSquare,
  Clock, Trash2, Edit3, CheckCircle2, Circle, AlertCircle, ChevronRight,
  Tag, Layers, Sparkles, X
} from 'lucide-react';

export const TasksView: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask, toggleTaskComplete, addSubTask, toggleSubTask } = useButler();

  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal State for Task Creation/Editing
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<TaskCategory>('study');
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

  // Filter Tasks
  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.tags && t.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())));
    const matchesCategory = filterCategory === 'all' || t.category === filterCategory;
    const matchesPriority = filterPriority === 'all' || t.priority === filterPriority;
    const matchesStatus = filterStatus === 'all' || t.status === filterStatus;
    return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
  });

  const openModalForNew = () => {
    setEditingTask(null);
    setTitle('');
    setDescription('');
    setPriority('medium');
    setCategory('study');
    setDueDate(new Date().toISOString().split('T')[0]);
    setShowTaskModal(true);
  };

  const openModalForEdit = (t: Task) => {
    setEditingTask(t);
    setTitle(t.title);
    setDescription(t.description || '');
    setPriority(t.priority);
    setCategory(t.category);
    setDueDate(t.dueDate);
    setShowTaskModal(true);
  };

  const handleSaveTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingTask) {
      updateTask(editingTask.id, {
        title, description, priority, category, dueDate
      });
    } else {
      addTask({
        title,
        description,
        status: 'todo',
        priority,
        category,
        dueDate,
        tags: [category],
        subtasks: [],
        progress: 0,
      });
    }

    setShowTaskModal(false);
  };

  // Kanban Columns
  const todoTasks = filteredTasks.filter(t => t.status === 'todo');
  const inProgressTasks = filteredTasks.filter(t => t.status === 'in_progress');
  const completedTasks = filteredTasks.filter(t => t.status === 'completed');

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <CheckSquare className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span>Quản Lý Công Việc (Task Management)</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Theo dõi, phân loại ưu tiên và chia nhỏ mục tiêu thành các công việc cụ thể.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex items-center border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg text-xs font-medium flex items-center space-x-1.5 transition-colors ${viewMode === 'list' ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs' : 'text-slate-500'}`}
            >
              <LayoutList className="w-4 h-4" />
              <span className="hidden sm:inline">Danh sách</span>
            </button>
            <button
              onClick={() => setViewMode('kanban')}
              className={`p-1.5 rounded-lg text-xs font-medium flex items-center space-x-1.5 transition-colors ${viewMode === 'kanban' ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs' : 'text-slate-500'}`}
            >
              <Kanban className="w-4 h-4" />
              <span className="hidden sm:inline">Kanban Board</span>
            </button>
          </div>

          <button
            onClick={openModalForNew}
            className="flex items-center space-x-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Tạo Task Mới</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm tên task, tag..."
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto text-xs">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-xl px-3 py-1.5 text-slate-700 dark:text-slate-300 outline-none"
          >
            <option value="all">Tất cả danh mục</option>
            <option value="study">Nghiên cứu / Học tập</option>
            <option value="work">Công việc</option>
            <option value="personal">Cá nhân</option>
            <option value="finance">Tài chính</option>
            <option value="health">Sức khỏe</option>
          </select>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-xl px-3 py-1.5 text-slate-700 dark:text-slate-300 outline-none"
          >
            <option value="all">Tất cả độ ưu tiên</option>
            <option value="urgent">Gấp (Urgent)</option>
            <option value="high">Cao (High)</option>
            <option value="medium">Trung bình</option>
            <option value="low">Thấp</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-xl px-3 py-1.5 text-slate-700 dark:text-slate-300 outline-none"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="todo">Cần làm (Todo)</option>
            <option value="in_progress">Đang thực hiện</option>
            <option value="completed">Đã hoàn thành</option>
          </select>
        </div>
      </div>

      {/* VIEW MODE 1: LIST VIEW */}
      {viewMode === 'list' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50/50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-500 grid grid-cols-12 gap-2">
            <span className="col-span-6 sm:col-span-5">Tên công việc</span>
            <span className="col-span-2 hidden sm:block">Danh mục</span>
            <span className="col-span-3 sm:col-span-2">Hạn chót</span>
            <span className="col-span-3 sm:col-span-2 text-right">Ưu tiên &amp; Thao tác</span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredTasks.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs">Không tìm thấy công việc phù hợp.</div>
            ) : (
              filteredTasks.map(t => {
                const isDone = t.status === 'completed';
                return (
                  <div
                    key={t.id}
                    className={`p-4 grid grid-cols-12 gap-2 items-center hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors text-xs ${isDone ? 'opacity-60 bg-slate-50/30' : ''}`}
                  >
                    <div className="col-span-6 sm:col-span-5 flex items-center space-x-3">
                      <button
                        onClick={() => toggleTaskComplete(t.id)}
                        className="text-indigo-600 dark:text-indigo-400 shrink-0"
                      >
                        {isDone ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Circle className="w-5 h-5 text-slate-400" />}
                      </button>
                      <div className="min-w-0">
                        <p className={`font-semibold ${isDone ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                          {t.title}
                        </p>
                        {t.description && (
                          <p className="text-[11px] text-slate-400 truncate">{t.description}</p>
                        )}
                        {t.subtasks.length > 0 && (
                          <div className="flex items-center space-x-2 mt-1">
                            <div className="w-16 bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-indigo-600 h-full" style={{ width: `${t.progress}%` }} />
                            </div>
                            <span className="text-[10px] text-slate-400">{t.progress}%</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="col-span-2 hidden sm:block">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium text-[11px] capitalize">
                        {t.category}
                      </span>
                    </div>

                    <div className="col-span-3 sm:col-span-2 text-slate-600 dark:text-slate-300 font-mono text-[11px]">
                      {t.dueDate}
                    </div>

                    <div className="col-span-3 sm:col-span-2 flex items-center justify-end space-x-2">
                      <span className={`
                        text-[10px] font-bold uppercase px-2 py-0.5 rounded
                        ${t.priority === 'urgent' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' :
                          t.priority === 'high' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' :
                          'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}
                      `}>
                        {t.priority}
                      </span>

                      <button
                        onClick={() => openModalForEdit(t)}
                        className="p-1 text-slate-400 hover:text-indigo-600"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => deleteTask(t.id)}
                        className="p-1 text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* VIEW MODE 2: KANBAN BOARD */}
      {viewMode === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Todo Column */}
          <div className="p-4 bg-slate-100/70 dark:bg-slate-900/60 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-xs uppercase text-slate-600 dark:text-slate-300 flex items-center">
                <Circle className="w-3.5 h-3.5 mr-1.5 text-slate-400" /> Cần Làm ({todoTasks.length})
              </h3>
            </div>
            <div className="space-y-3">
              {todoTasks.map(t => (
                <div key={t.id} className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="font-semibold text-xs text-slate-900 dark:text-white">{t.title}</span>
                    <button onClick={() => updateTask(t.id, { status: 'in_progress' })} className="text-[10px] text-indigo-600 font-bold hover:underline">
                      → Tiến hành
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-2">{t.description}</p>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-700">
                    <span>Hạn: {t.dueDate}</span>
                    <span className="font-bold text-amber-600 uppercase">{t.priority}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* In Progress Column */}
          <div className="p-4 bg-indigo-50/50 dark:bg-indigo-950/20 rounded-3xl border border-indigo-100 dark:border-indigo-900/40 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-indigo-200 dark:border-indigo-900/60">
              <h3 className="font-bold text-xs uppercase text-indigo-700 dark:text-indigo-300 flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1.5 text-indigo-500" /> Đang Thực Hiện ({inProgressTasks.length})
              </h3>
            </div>
            <div className="space-y-3">
              {inProgressTasks.map(t => (
                <div key={t.id} className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-900/60 shadow-xs space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="font-semibold text-xs text-slate-900 dark:text-white">{t.title}</span>
                    <button onClick={() => updateTask(t.id, { status: 'completed', progress: 100 })} className="text-[10px] text-emerald-600 font-bold hover:underline">
                      ✓ Hoàn thành
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-2">{t.description}</p>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-700">
                    <span>Hạn: {t.dueDate}</span>
                    <span className="font-bold text-rose-600 uppercase">{t.priority}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Completed Column */}
          <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-3xl border border-emerald-100 dark:border-emerald-900/40 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-emerald-200 dark:border-emerald-900/60">
              <h3 className="font-bold text-xs uppercase text-emerald-700 dark:text-emerald-300 flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1.5 text-emerald-500" /> Đã Hoàn Thành ({completedTasks.length})
              </h3>
            </div>
            <div className="space-y-3">
              {completedTasks.map(t => (
                <div key={t.id} className="p-4 rounded-2xl bg-white/70 dark:bg-slate-800/60 border border-emerald-100 dark:border-emerald-900/40 opacity-70 space-y-1">
                  <span className="font-semibold text-xs text-slate-700 dark:text-slate-300 line-through">{t.title}</span>
                  <p className="text-[10px] text-slate-400">Tất cả checklist đã hoàn tất</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TASK CREATION & EDIT MODAL */}
      {showTaskModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {editingTask ? 'Chỉnh Sửa Task' : 'Tạo Task Mới'}
              </h3>
              <button onClick={() => setShowTaskModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveTask} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Tên công việc (*)</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ví dụ: Hoàn thành Chương 4 Báo cáo SmartPLS"
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Mô tả chi tiết</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Nhập nội dung cần lưu ý..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Độ ưu tiên</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as Priority)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none"
                  >
                    <option value="low">Thấp (Low)</option>
                    <option value="medium">Trung bình (Medium)</option>
                    <option value="high">Cao (High)</option>
                    <option value="urgent">Khẩn cấp (Urgent)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Danh mục</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as TaskCategory)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none"
                  >
                    <option value="study">Nghiên cứu / Học tập</option>
                    <option value="work">Công việc</option>
                    <option value="personal">Cá nhân</option>
                    <option value="finance">Tài chính</option>
                    <option value="health">Sức khỏe</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Hạn chót (Due Date)</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none"
                />
              </div>

              {/* Subtasks Section for editingTask */}
              {editingTask && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold">Subtasks Checklist</label>
                  <div className="space-y-1">
                    {editingTask.subtasks.map(s => (
                      <div key={s.id} className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-800 p-2 rounded-lg">
                        <input
                          type="checkbox"
                          checked={s.completed}
                          onChange={() => toggleSubTask(editingTask.id, s.id)}
                          className="rounded text-indigo-600"
                        />
                        <span className={`text-xs ${s.completed ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-200'}`}>
                          {s.title}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex space-x-2 pt-1">
                    <input
                      type="text"
                      value={newSubtaskTitle}
                      onChange={(e) => setNewSubtaskTitle(e.target.value)}
                      placeholder="Thêm subtask mới..."
                      className="flex-1 p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (newSubtaskTitle.trim()) {
                          addSubTask(editingTask.id, newSubtaskTitle.trim());
                          setNewSubtaskTitle('');
                        }
                      }}
                      className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg font-semibold text-xs"
                    >
                      Thêm
                    </button>
                  </div>
                </div>
              )}

              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowTaskModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-medium"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-md"
                >
                  {editingTask ? 'Cập Nhật' : 'Lưu Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
