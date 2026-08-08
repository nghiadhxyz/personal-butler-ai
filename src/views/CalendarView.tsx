import React, { useState } from 'react';
import { useButler } from '../context/ButlerContext';
import { CalendarEvent } from '../types';
import {
  Calendar as CalendarIcon, Plus, ChevronLeft, ChevronRight,
  Clock, MapPin, Tag, Trash2, Edit3, X, Sparkles
} from 'lucide-react';

export const CalendarView: React.FC = () => {
  const { events, addEvent, updateEvent, deleteEvent } = useButler();

  const [calendarMode, setCalendarMode] = useState<'month' | 'week' | 'day'>('month');
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-08');

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [startTime, setStartTime] = useState('2026-08-08T08:00');
  const [endTime, setEndTime] = useState('2026-08-08T10:00');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Study');

  const openNewModal = () => {
    setEditingEvent(null);
    setTitle('');
    setStartTime(`${selectedDate}T09:00`);
    setEndTime(`${selectedDate}T10:30`);
    setLocation('');
    setDescription('');
    setCategory('Study');
    setShowModal(true);
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingEvent) {
      updateEvent(editingEvent.id, {
        title, startTime, endTime, location, description, category
      });
    } else {
      addEvent({
        title, startTime, endTime, location, description, category, color: '#3b82f6'
      });
    }
    setShowModal(false);
  };

  // Generate 31 days for August 2026 grid
  const monthDays = Array.from({ length: 31 }, (_, i) => {
    const dayNum = i + 1;
    const dayStr = `2026-08-${dayNum.toString().padStart(2, '0')}`;
    const dayEvents = events.filter(e => e.startTime.startsWith(dayStr));
    return { dayNum, dayStr, dayEvents };
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <CalendarIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span>Lịch Cá Nhân (Calendar)</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Quản lý thời gian biểu, lịch học, họp nhóm và các mốc sự kiện quan trọng.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex items-center border border-slate-200 dark:border-slate-700 text-xs">
            {(['month', 'week', 'day'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => setCalendarMode(mode)}
                className={`px-3 py-1.5 rounded-lg capitalize font-medium transition-colors ${calendarMode === mode ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs' : 'text-slate-500'}`}
              >
                {mode === 'month' ? 'Tháng 8' : mode === 'week' ? 'Tuần' : 'Ngày'}
              </button>
            ))}
          </div>

          <button
            onClick={openNewModal}
            className="flex items-center space-x-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-blue-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm Sự Kiện</span>
          </button>
        </div>
      </div>

      {/* CALENDAR MONTH GRID */}
      {calendarMode === 'month' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Tháng 08, 2026</h3>
            <span className="text-xs font-medium text-slate-500">Múi giờ: Asia/Ho_Chi_Minh</span>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-slate-400 py-2">
            <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {monthDays.map(item => {
              const isToday = item.dayStr === '2026-08-08';
              const isSelected = item.dayStr === selectedDate;
              return (
                <div
                  key={item.dayNum}
                  onClick={() => setSelectedDate(item.dayStr)}
                  className={`
                    min-h-[85px] p-2 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between
                    ${isSelected ? 'ring-2 ring-blue-500 border-blue-500 bg-blue-50/40 dark:bg-blue-950/20' : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'}
                  `}
                >
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center ${isToday ? 'bg-blue-600 text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                      {item.dayNum}
                    </span>
                    {item.dayEvents.length > 0 && (
                      <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-950 px-1.5 py-0.2 rounded">
                        {item.dayEvents.length}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1 overflow-hidden">
                    {item.dayEvents.slice(0, 2).map(e => (
                      <div
                        key={e.id}
                        className="text-[10px] font-medium p-1 rounded bg-blue-500/10 text-blue-700 dark:text-blue-300 truncate"
                      >
                        {e.title}
                      </div>
                    ))}
                    {item.dayEvents.length > 2 && (
                      <p className="text-[9px] text-slate-400">+ {item.dayEvents.length - 2} sự kiện nữa</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SELECTED DAY EVENTS TIMELINE */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
          <span>Lịch trình chi tiết ngày:</span>
          <span className="font-mono text-blue-600 dark:text-blue-400">{selectedDate}</span>
        </h3>

        <div className="space-y-3">
          {events.filter(e => e.startTime.startsWith(selectedDate)).length === 0 ? (
            <p className="text-xs text-slate-400 py-6 text-center">Không có sự kiện nào đặt trong ngày này.</p>
          ) : (
            events.filter(e => e.startTime.startsWith(selectedDate)).map(e => (
              <div key={e.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{e.title}</span>
                  <div className="flex items-center space-x-3 text-xs text-slate-500">
                    <span className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1" /> {e.startTime.replace('T', ' ')} - {e.endTime.split('T')[1]}</span>
                    {e.location && <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1" /> {e.location}</span>}
                  </div>
                  {e.description && <p className="text-[11px] text-slate-400">{e.description}</p>}
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <button onClick={() => deleteEvent(e.id)} className="p-1.5 text-slate-400 hover:text-rose-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* EVENT MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Tạo Sự Kiện Mới</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleSaveEvent} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 font-semibold mb-1">Tiêu đề sự kiện (*)</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ví dụ: Lớp học Quản trị Chuỗi cung ứng"
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Bắt đầu</label>
                  <input
                    type="datetime-local"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Kết thúc</label>
                  <input
                    type="datetime-local"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">Địa điểm</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Thư viện, Google Meet, Phòng A2-201..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-semibold mb-1">Ghi chú</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Nội dung thảo luận..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 rounded-xl font-medium">Hủy</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-xl font-semibold shadow-md">Lưu Sự Kiện</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
