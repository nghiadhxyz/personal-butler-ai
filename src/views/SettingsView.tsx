import React, { useState } from 'react';
import { useButler } from '../context/ButlerContext';
import { Settings, User, Wallet, Layout, Moon, Sun, Check, Sparkles, Shield, Bell } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { user, setUser, budget, updateBudget, widgets, toggleWidget, isDarkMode, toggleDarkMode, clearFinancialData } = useButler();

  const [userName, setUserName] = useState(user.name);
  const [userEmail, setUserEmail] = useState(user.email);
  const [userGoal, setUserGoal] = useState(user.primaryGoal);
  const [monthlyBudgetInput, setMonthlyBudgetInput] = useState(budget.monthlyBudget ? budget.monthlyBudget.toString() : '0');

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUser(prev => ({
      ...prev,
      name: userName,
      email: userEmail,
      primaryGoal: userGoal,
    }));
    updateBudget(Number(monthlyBudgetInput) || 0);

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12 max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <Settings className="w-6 h-6 text-indigo-500" />
          <span>Hồ Sơ Cá Nhân &amp; Cấu Hình Hệ Thống</span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Tùy chỉnh thông tin cá nhân, hạn mức tài chính và hiển thị giao diện Quản gia AI.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs flex items-center space-x-2 animate-fadeIn">
          <Check className="w-4 h-4 text-emerald-500 shrink-0" />
          <span className="font-semibold">Đã lưu thông tin cài đặt thành công! Dữ liệu đã được đồng bộ với Quản gia AI.</span>
        </div>
      )}

      {/* User Profile & Budget Card */}
      <form onSubmit={handleSaveProfile} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 space-y-6">
        <div className="flex items-center space-x-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <User className="w-5 h-5 text-indigo-500" />
          <h3 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider">Thông Tin Cá Nhân</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block text-slate-500 mb-1">Tên hiển thị</label>
            <input
              type="text"
              value={userName}
              onChange={e => setUserName(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white font-semibold outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-slate-500 mb-1">Email liên hệ</label>
            <input
              type="email"
              value={userEmail}
              onChange={e => setUserEmail(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white font-semibold outline-none focus:border-indigo-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-slate-500 mb-1">Mục tiêu chính hiện tại</label>
            <input
              type="text"
              value={userGoal}
              onChange={e => setUserGoal(e.target.value)}
              placeholder="Ví dụ: Tốt nghiệp loại Giỏi, Nộp hồ sơ du học, Đạt 7.5 IELTS..."
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white font-semibold outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="flex items-center space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <Wallet className="w-5 h-5 text-emerald-500" />
          <h3 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider">Cấu Hình Tài Chính</h3>
        </div>

        <div className="text-xs">
          <label className="block text-slate-500 mb-1">Hạn mức chi tiêu hàng tháng (VND)</label>
          <input
            type="number"
            value={monthlyBudgetInput}
            onChange={e => setMonthlyBudgetInput(e.target.value)}
            className="w-full max-w-md p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-emerald-600 dark:text-emerald-400 font-bold text-sm outline-none focus:border-emerald-500"
          />
          <p className="text-[11px] text-slate-400 mt-1">
            Quản gia AI sẽ cảnh báo khi bạn dùng quá 80% hạn mức này trong tháng.
          </p>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-600/20 transition-all"
          >
            Lưu Thay Đổi
          </button>
        </div>
      </form>

      {/* Widget Customizer */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 space-y-4">
        <div className="flex items-center space-x-3 pb-2 border-b border-slate-100 dark:border-slate-800">
          <Layout className="w-5 h-5 text-purple-500" />
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider">Bật / Tắt Widgets Ở Trang Dashboard</h3>
            <p className="text-xs text-slate-400">Chọn các khối thông tin bạn muốn hiển thị trên trang chủ Dashboard.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {widgets.map(w => (
            <div
              key={w.id}
              onClick={() => toggleWidget(w.id)}
              className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                w.enabled
                  ? 'bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-200/60 dark:border-indigo-800/60 text-slate-900 dark:text-white'
                  : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-800 text-slate-400'
              }`}
            >
              <span className="text-xs font-semibold">{w.title}</span>
              <div className={`w-5 h-5 rounded-md flex items-center justify-center text-white ${w.enabled ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700'}`}>
                {w.enabled && <Check className="w-3.5 h-3.5" />}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System Theme Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {isDarkMode ? <Moon className="w-5 h-5 text-amber-400" /> : <Sun className="w-5 h-5 text-slate-600" />}
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Chế Độ Giao Diện (Theme)</h3>
            <p className="text-xs text-slate-400">
              Đang sử dụng giao diện: <span className="font-semibold text-indigo-500">{isDarkMode ? 'Tối (Dark Mode)' : 'Sáng (Light Mode)'}</span>
            </p>
          </div>
        </div>

        <button
          onClick={toggleDarkMode}
          className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition-colors"
        >
          Đổi Chế Độ
        </button>
      </div>
    </div>
  );
};
