import React, { useState } from 'react';
import { useButler } from '../context/ButlerContext';
import { Reminder } from '../types';
import { Bell, Plus, Trash2, CheckCircle2, Clock, Calendar, Sparkles, Filter } from 'lucide-react';

export const RemindersView: React.FC = () => {
  const { reminders, addReminder, deleteReminder, toggleReminder } = useButler();
  
  const [filter, setFilter] = useState<'all' | 'active' | 'dismissed'>('active');
  const [showModal, setShowModal] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [type, setType] = useState<Reminder['type']>('task');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('09:00');
  const [repeat, setRepeat] = useState<Reminder['repeat']>('none');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addReminder({
      title: title.trim(),
      type,
      date,
      time,
      repeat,
      status: 'active',
    });

    setTitle('');
    setShowModal(false);
  };

  const filteredReminders = reminders.filter(r => {
    if (filter === 'active') return r.status === 'active';
    if (filter === 'dismissed') return r.status === 'dismissed';
    return true;
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Bell className="w-6 h-6 text-amber-500" />
            <span>Trung Tâm Nhắc Nhở Thông Minh</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Đảm bảo bạn không bao giờ bỏ lỡ deadline, lịch họp hoặc các khoản thanh toán quan trọng.
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex items-center border border-slate-200 dark:border-slate-700 text-xs">
            <button
              onClick={() => setFilter('active')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${filter === 'active' ? 'bg-white dark:bg-slate-900 text-amber-600 shadow-xs' : 'text-slate-500'}`}
            >
              Đang Hoạt Động ({reminders.filter(r => r.status === 'active').length})
            </button>
            <button
              onClick={() => setFilter('dismissed')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${filter === 'dismissed' ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 shadow-xs' : 'text-slate-500'}`}
            >
              Đã Xong
            </button>
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${filter === 'all' ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 shadow-xs' : 'text-slate-500'}`}
            >
              Tất Cả
            </button>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center space-x-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-semibold shadow-md transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm Nhắc Nhở</span>
          </button>
        </div>
      </div>

      {/* Reminders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredReminders.map((r) => {
          const isDone = r.status === 'dismissed';
          return (
            <div
              key={r.id}
              className={`p-5 rounded-3xl bg-white dark:bg-slate-900 border transition-all space-y-3 flex flex-col justify-between ${
                isDone ? 'opacity-60 border-slate-200 dark:border-slate-800' : 'border-amber-200/80 dark:border-amber-800/60 shadow-sm'
              }`}
            >
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                    {r.type}
                  </span>
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => toggleReminder(r.id)}
                      className={`p-1 rounded-lg transition-colors ${isDone ? 'text-emerald-500' : 'text-slate-400 hover:text-emerald-600'}`}
                      title={isDone ? 'Mở lại nhắc nhở' : 'Hoàn thành nhắc nhở'}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteReminder(r.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className={`font-bold text-sm ${isDone ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                  {r.title}
                </h3>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-500" />
                  <span>{r.date}</span>
                </div>
                <div className="flex items-center space-x-1.5 font-semibold text-slate-800 dark:text-slate-200">
                  <Clock className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{r.time}</span>
                </div>
              </div>
            </div>
          );
        })}

        {filteredReminders.length === 0 && (
          <div className="col-span-full text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-8">
            <Bell className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Không có nhắc nhở nào trong mục này</p>
            <p className="text-xs text-slate-400 mt-1">Bấm "Thêm Nhắc Nhở" để thiết lập lời nhắc mới cho Quản gia.</p>
          </div>
        )}
      </div>

      {/* CREATE MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fadeIn">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>Tạo Lời Nhắc Nhở Mới</span>
            </h3>

            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-500 mb-1">Nội dung nhắc nhở (*)</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Ví dụ: Nộp học phí kỳ 2, Họp nhóm Luận văn..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-medium bg-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-500 mb-1">Loại nhắc nhở</label>
                  <select
                    value={type}
                    onChange={e => setType(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white"
                  >
                    <option value="task">Công việc (Task)</option>
                    <option value="event">Sự kiện (Event)</option>
                    <option value="study">Học tập (Study)</option>
                    <option value="payment">Thanh toán (Payment)</option>
                    <option value="custom">Khác (Custom)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-500 mb-1">Tần suất lặp</label>
                  <select
                    value={repeat}
                    onChange={e => setRepeat(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white"
                  >
                    <option value="none">Không lặp</option>
                    <option value="daily">Hàng ngày</option>
                    <option value="weekly">Hàng tuần</option>
                    <option value="monthly">Hàng tháng</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-500 mb-1">Ngày nhắc</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 mb-1">Giờ nhắc</label>
                  <input
                    type="time"
                    required
                    value={time}
                    onChange={e => setTime(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold"
                >
                  Tạo Nhắc Nhở
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
