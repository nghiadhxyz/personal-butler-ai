import React from 'react';
import { useButler } from '../context/ButlerContext';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';
import { BarChart3, TrendingUp, CheckSquare, DollarSign, Clock, Sparkles } from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const { tasks, expenses, studySessions, goals } = useButler();

  // Task Velocity Data
  const taskData = [
    { day: 'Thứ 2', completed: 4, pending: 2 },
    { day: 'Thứ 3', completed: 5, pending: 1 },
    { day: 'Thứ 4', completed: 3, pending: 3 },
    { day: 'Thứ 5', completed: 6, pending: 0 },
    { day: 'Thứ 6', completed: 4, pending: 2 },
    { day: 'Thứ 7', completed: 7, pending: 1 },
    { day: 'CN', completed: 2, pending: 1 },
  ];

  // Expense Category Data
  const expenseMap: Record<string, number> = {};
  expenses.forEach(e => {
    expenseMap[e.category] = (expenseMap[e.category] || 0) + e.amount;
  });
  const expenseData = Object.keys(expenseMap).map(cat => ({
    name: cat,
    value: expenseMap[cat]
  }));

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  // Study Progression
  const studyData = [
    { day: 'T2', hours: 2.5 },
    { day: 'T3', hours: 3.0 },
    { day: 'T4', hours: 1.5 },
    { day: 'T5', hours: 4.0 },
    { day: 'T6', hours: 3.5 },
    { day: 'T7', hours: 5.0 },
    { day: 'CN', hours: 2.0 },
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <BarChart3 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span>Phân Tích Hiệu Suất Cá Nhân (Analytics Dashboard)</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Trực quan hóa xu hướng hoàn thành công việc, phân bổ tài chính và thời gian nghiên cứu.
          </p>
        </div>
      </div>

      {/* CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CHART 1: TASK VELOCITY */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
              <CheckSquare className="w-4 h-4 text-indigo-600" />
              <span>Tốc Độ Hoàn Thành Tasks Tuần Này</span>
            </h3>
          </div>

          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={taskData}>
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="completed" fill="#6366f1" radius={[6, 6, 0, 0]} name="Đã xong" />
                <Bar dataKey="pending" fill="#e2e8f0" radius={[6, 6, 0, 0]} name="Đang chờ" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 2: EXPENSE BREAKDOWN */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
              <DollarSign className="w-4 h-4 text-emerald-600" />
              <span>Phân Bổ Chi Tiêu Theo Danh Mục</span>
            </h3>
          </div>

          <div className="h-64 w-full text-xs flex items-center justify-center">
            {expenseData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={expenseData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                    {expenseData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => `${value.toLocaleString('vi-VN')} VND`} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center text-slate-400 space-y-1">
                <p className="font-semibold text-slate-500 dark:text-slate-400">Chưa có dữ liệu chi tiêu</p>
                <p className="text-[11px]">Bắt đầu cập nhật trong mục Quản Lý Tài Chính để xem biểu đồ phân tích.</p>
              </div>
            )}
          </div>
        </div>

        {/* CHART 3: STUDY HOURS PROGRESSION */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
              <Clock className="w-4 h-4 text-purple-600" />
              <span>Tiến Độ Số Giờ Tự Học / Nghiên Cứu Tuần Qua</span>
            </h3>
          </div>

          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={studyData}>
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip formatter={(val: number) => `${val} Giờ`} />
                <Area type="monotone" dataKey="hours" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.2} name="Số giờ" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
