import React from 'react';
import { AIActionProposal } from '../types';
import { Check, X, AlertCircle, Calendar, DollarSign, CheckSquare, Bell, Sparkles } from 'lucide-react';

interface Props {
  proposal: AIActionProposal | null;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ActionConfirmModal: React.FC<Props> = ({ proposal, onConfirm, onCancel }) => {
  if (!proposal) return null;

  const renderIcon = () => {
    switch (proposal.type) {
      case 'create_task': return <CheckSquare className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />;
      case 'create_event': return <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
      case 'create_expense': return <DollarSign className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />;
      case 'create_reminder': return <Bell className="w-6 h-6 text-amber-600 dark:text-amber-400" />;
      default: return <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400" />;
    }
  };

  const getActionTitle = () => {
    switch (proposal.type) {
      case 'create_task': return 'Tạo Công Việc (Task)';
      case 'create_event': return 'Thêm Lịch Trình (Calendar Event)';
      case 'create_expense': return 'Ghi Nhận Chi Tiêu (Expense)';
      case 'create_reminder': return 'Tạo Nhắc Nhở (Reminder)';
      default: return 'Xác Nhận Hành Động AI';
    }
  };

  const d = proposal.data || {};

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800">
              {renderIcon()}
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white text-base">
                {getActionTitle()}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Xác nhận từ Quản gia AI
              </p>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body details */}
        <div className="p-6 space-y-4">
          <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/40 flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
              Quản gia AI yêu cầu sự xác nhận của bạn trước khi ghi nhận hoặc sửa đổi dữ liệu cá nhân.
            </p>
          </div>

          <div className="space-y-2.5 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl text-sm border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center pb-2 border-b border-slate-200/60 dark:border-slate-700/50">
              <span className="text-slate-500 dark:text-slate-400 text-xs">Nội dung:</span>
              <span className="font-medium text-slate-900 dark:text-white text-right">
                {d.title || proposal.title || 'Không có tiêu đề'}
              </span>
            </div>

            {d.dueDate && (
              <div className="flex justify-between items-center">
                <span className="text-slate-500 dark:text-slate-400 text-xs">Hạn chót:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{d.dueDate}</span>
              </div>
            )}

            {d.priority && (
              <div className="flex justify-between items-center">
                <span className="text-slate-500 dark:text-slate-400 text-xs">Độ ưu tiên:</span>
                <span className="font-semibold text-xs uppercase px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                  {d.priority}
                </span>
              </div>
            )}

            {d.startTime && (
              <div className="flex justify-between items-center">
                <span className="text-slate-500 dark:text-slate-400 text-xs">Thời gian bắt đầu:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{d.startTime.replace('T', ' ')}</span>
              </div>
            )}

            {d.amount !== undefined && (
              <div className="flex justify-between items-center">
                <span className="text-slate-500 dark:text-slate-400 text-xs">Số tiền chi tiêu:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400 text-base">
                  {Number(d.amount).toLocaleString('vi-VN')} VND
                </span>
              </div>
            )}

            {d.category && (
              <div className="flex justify-between items-center">
                <span className="text-slate-500 dark:text-slate-400 text-xs">Danh mục:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{d.category}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 rounded-xl transition-colors"
          >
            Hủy bỏ
          </button>
          <button
            onClick={onConfirm}
            className="flex items-center space-x-1.5 px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl shadow-md shadow-indigo-500/20 transition-colors"
          >
            <Check className="w-4 h-4" />
            <span>Xác nhận ngay</span>
          </button>
        </div>
      </div>
    </div>
  );
};
