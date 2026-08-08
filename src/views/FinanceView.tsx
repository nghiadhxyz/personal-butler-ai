import React, { useState } from 'react';
import { useButler } from '../context/ButlerContext';
import { Expense, Income, Debt, DebtType } from '../types';
import {
  Wallet, DollarSign, ArrowUpRight, ArrowDownRight, Plus,
  TrendingUp, AlertTriangle, PieChart, Calendar, Trash2, X,
  HandCoins, CheckCircle2, Clock, User, ShieldAlert
} from 'lucide-react';

export const FinanceView: React.FC = () => {
  const {
    incomes, expenses, debts, budget, addIncome, deleteIncome,
    addExpense, deleteExpense, addDebt, deleteDebt, toggleDebtStatus,
    setMonthlyBudget, clearFinancialData
  } = useButler();

  const [activeTab, setActiveTab] = useState<'expenses' | 'incomes' | 'debts'>('expenses');

  // Modal State
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [showIncomeModal, setShowIncomeModal] = useState(false);
  const [showDebtModal, setShowDebtModal] = useState(false);

  // Expense & Income Form states
  const [amount, setAmount] = useState<number>(50000);
  const [category, setCategory] = useState<string>('Ăn uống');
  const [note, setNote] = useState<string>('');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Debt Form states
  const [personName, setPersonName] = useState<string>('');
  const [debtAmount, setDebtAmount] = useState<number>(100000);
  const [debtType, setDebtType] = useState<DebtType>('borrow'); // borrow = tôi đi vay, lend = cho vay
  const [dueDate, setDueDate] = useState<string>('');
  const [debtNote, setDebtNote] = useState<string>('');
  const [debtFilter, setDebtFilter] = useState<'all' | 'pending' | 'paid'>('pending');

  // Budget state editing
  const [editingBudget, setEditingBudget] = useState<number>(budget.monthlyBudget);

  const currentMonthStr = new Date().toISOString().slice(0, 7);

  const monthExpenses = expenses.filter(e => e.date.startsWith(currentMonthStr));
  const totalMonthSpent = monthExpenses.reduce((sum, e) => sum + e.amount, 0);

  const monthIncomes = incomes.filter(i => i.date.startsWith(currentMonthStr));
  const totalMonthIncome = monthIncomes.reduce((sum, i) => sum + i.amount, 0);

  const remainingBudget = budget.monthlyBudget - totalMonthSpent;
  const budgetPercentage = budget.monthlyBudget > 0 ? Math.round((totalMonthSpent / budget.monthlyBudget) * 100) : 0;

  // Debt Calculations
  const totalBorrowedPending = debts.filter(d => d.type === 'borrow' && d.status === 'pending').reduce((sum, d) => sum + d.amount, 0);
  const totalLentPending = debts.filter(d => d.type === 'lend' && d.status === 'pending').reduce((sum, d) => sum + d.amount, 0);

  const handleSaveExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;
    addExpense({
      amount: Number(amount),
      category,
      date,
      note: note || category,
    });
    setShowExpenseModal(false);
    setAmount(50000);
    setNote('');
  };

  const handleSaveIncome = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;
    addIncome({
      amount: Number(amount),
      source: category,
      date,
      note: note || category,
    });
    setShowIncomeModal(false);
    setAmount(1000000);
    setNote('');
  };

  const handleSaveDebt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personName.trim() || !debtAmount) return;
    addDebt({
      personName: personName.trim(),
      amount: Number(debtAmount),
      type: debtType,
      dueDate: dueDate || undefined,
      note: debtNote,
    });
    setShowDebtModal(false);
    setPersonName('');
    setDebtAmount(100000);
    setDebtNote('');
    setDueDate('');
    setActiveTab('debts');
  };

  const handleUpdateBudget = (e: React.FormEvent) => {
    e.preventDefault();
    setMonthlyBudget(Number(editingBudget));
    alert('Đã cập nhật hạn mức ngân sách hàng tháng thành công!');
  };

  const filteredDebts = debts.filter(d => {
    if (debtFilter === 'pending') return d.status === 'pending';
    if (debtFilter === 'paid') return d.status === 'paid';
    return true;
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Wallet className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <span>Quản Lý Tài Chính & Sổ Nợ</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Theo dõi chi tiêu, thu nhập, ghi chú các khoản nợ / cho vay và quản lý ngân sách sinh hoạt.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0 flex-wrap gap-2">
          <button
            onClick={() => { setAmount(50000); setShowExpenseModal(true); }}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold shadow-md shrink-0 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm Chi Tiêu</span>
          </button>

          <button
            onClick={() => { setAmount(1000000); setShowIncomeModal(true); }}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-md shrink-0 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm Thu Nhập</span>
          </button>

          <button
            onClick={() => setShowDebtModal(true)}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-semibold shadow-md shrink-0 transition-colors"
          >
            <HandCoins className="w-4 h-4" />
            <span>Thêm Ghi Chú Nợ</span>
          </button>

          <button
            onClick={() => {
              if (confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử thu chi & sổ nợ và đưa ngân sách về 0?')) {
                clearFinancialData();
              }
            }}
            className="flex items-center space-x-1 px-3 py-2 bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 dark:bg-slate-800 dark:hover:bg-rose-950/40 dark:text-slate-300 dark:hover:text-rose-400 rounded-xl text-xs font-medium transition-colors border border-slate-200 dark:border-slate-700 shrink-0"
            title="Xóa tất cả thu chi & sổ nợ về 0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Xóa Dữ Liệu</span>
          </button>
        </div>
      </div>

      {/* STATS OVERVIEW CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-slate-500">Thu Nhập Tháng Này</span>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-bold text-slate-900 dark:text-white">
            {totalMonthIncome.toLocaleString('vi-VN')} VND
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-slate-500">Đã Chi Tiêu Tháng Này</span>
            <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950 text-rose-600">
              <ArrowDownRight className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-bold text-slate-900 dark:text-white">
            {totalMonthSpent.toLocaleString('vi-VN')} VND
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-slate-500">Tôi Nợ Người Khác</span>
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-bold text-amber-600 dark:text-amber-400">
            {totalBorrowedPending.toLocaleString('vi-VN')} VND
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-slate-500">Người Khác Nợ Tôi</span>
            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600">
              <HandCoins className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-bold text-purple-600 dark:text-purple-400">
            {totalLentPending.toLocaleString('vi-VN')} VND
          </p>
        </div>
      </div>

      {/* BUDGET PROGRESS BAR & WARNING */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
        <div className="flex justify-between items-center text-xs">
          <span className="font-bold text-slate-900 dark:text-white">
            Hạn Mức Chi Tiêu Tháng ({budget.monthlyBudget > 0 ? `${budgetPercentage}% Đã Dùng` : 'Tự Đặt Ngân Sách'})
          </span>
          <span className="font-mono text-slate-500">
            {totalMonthSpent.toLocaleString('vi-VN')} / {budget.monthlyBudget.toLocaleString('vi-VN')} VND
          </span>
        </div>

        <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${budgetPercentage > 80 ? 'bg-rose-500 animate-pulse' : 'bg-emerald-500'}`}
            style={{ width: `${Math.min(100, budgetPercentage)}%` }}
          />
        </div>

        {budget.monthlyBudget === 0 && (
          <form onSubmit={handleUpdateBudget} className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/60 dark:border-indigo-800/60 text-xs text-indigo-900 dark:text-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="font-bold">Bạn chưa thiết lập hạn mức ngân sách tháng!</p>
              <p className="text-[11px] text-indigo-700 dark:text-indigo-300">Hãy tự nhập số tiền hạn mức để Quản gia theo dõi và hỗ trợ bạn.</p>
            </div>
            <div className="flex items-center space-x-2 shrink-0">
              <input
                type="number"
                step={100000}
                value={editingBudget || ''}
                onChange={e => setEditingBudget(Number(e.target.value))}
                placeholder="VD: 3000000"
                className="p-2 rounded-xl border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono font-bold w-36 outline-none"
              />
              <button
                type="submit"
                className="px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-xs"
              >
                Cập nhật
              </button>
            </div>
          </form>
        )}

        {budgetPercentage > 80 && budget.monthlyBudget > 0 && (
          <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200/50 text-xs text-amber-800 dark:text-amber-200 flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Quản gia cảnh báo: Bạn đã chi tiêu vượt quá 80% hạn mức ngân sách tháng! Hãy thắt chặt các khoản không thiết yếu.</span>
          </div>
        )}
      </div>

      {/* TABS NAVIGATION & CONTENT AREA */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 gap-3">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center space-x-2">
            <span>Chi Tiết Quản Lý Tài Chính</span>
          </h3>

          <div className="flex space-x-2 text-xs">
            <button
              onClick={() => setActiveTab('expenses')}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-colors ${activeTab === 'expenses' ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Chi Tiêu ({expenses.length})
            </button>
            <button
              onClick={() => setActiveTab('incomes')}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-colors ${activeTab === 'incomes' ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Thu Nhập ({incomes.length})
            </button>
            <button
              onClick={() => setActiveTab('debts')}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-colors ${activeTab === 'debts' ? 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Ghi Chú Nợ ({debts.length})
            </button>
          </div>
        </div>

        {/* TAB EXPENSES */}
        {activeTab === 'expenses' && (
          expenses.length > 0 ? (
            <div className="space-y-2">
              {expenses.map(e => (
                <div key={e.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-900 dark:text-white">{e.note || e.category}</p>
                    <p className="text-[10px] text-slate-400">{e.date} • Danh mục: {e.category}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="font-bold text-rose-600 dark:text-rose-400">
                      - {e.amount.toLocaleString('vi-VN')} VND
                    </span>
                    <button onClick={() => deleteExpense(e.id)} className="p-1 text-slate-400 hover:text-rose-600">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-slate-400 text-xs space-y-2">
              <p className="font-semibold text-slate-600 dark:text-slate-300">Chưa có khoản chi tiêu nào được ghi nhận</p>
              <p>Bấm "Thêm Chi Tiêu" để tự nhập danh sách các khoản bạn đã mua sắm, ăn uống, sinh hoạt.</p>
            </div>
          )
        )}

        {/* TAB INCOMES */}
        {activeTab === 'incomes' && (
          incomes.length > 0 ? (
            <div className="space-y-2">
              {incomes.map(i => (
                <div key={i.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-900 dark:text-white">{i.note || i.source}</p>
                    <p className="text-[10px] text-slate-400">{i.date} • Nguồn: {i.source}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      + {i.amount.toLocaleString('vi-VN')} VND
                    </span>
                    <button onClick={() => deleteIncome(i.id)} className="p-1 text-slate-400 hover:text-rose-600">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-slate-400 text-xs space-y-2">
              <p className="font-semibold text-slate-600 dark:text-slate-300">Chưa có khoản thu nhập nào được ghi nhận</p>
              <p>Bấm "Thêm Thu Nhập" để tự cập nhật các nguồn thu (Lương, Học bổng, Thưởng, Trợ cấp...).</p>
            </div>
          )
        )}

        {/* TAB DEBTS */}
        {activeTab === 'debts' && (
          <div className="space-y-4">
            {/* Filter Sub-bar */}
            <div className="flex items-center justify-between text-xs bg-slate-50 dark:bg-slate-800/40 p-2.5 rounded-2xl border border-slate-200/60 dark:border-slate-800">
              <span className="font-semibold text-slate-600 dark:text-slate-300 flex items-center space-x-1.5">
                <HandCoins className="w-4 h-4 text-purple-500" />
                <span>Sổ Nhắc Nợ &amp; Cho Vay</span>
              </span>

              <div className="flex items-center space-x-1">
                <button
                  onClick={() => setDebtFilter('pending')}
                  className={`px-3 py-1 rounded-lg font-medium text-[11px] ${debtFilter === 'pending' ? 'bg-white dark:bg-slate-900 text-purple-600 shadow-xs' : 'text-slate-500'}`}
                >
                  Chưa Trả ({debts.filter(d => d.status === 'pending').length})
                </button>
                <button
                  onClick={() => setDebtFilter('paid')}
                  className={`px-3 py-1 rounded-lg font-medium text-[11px] ${debtFilter === 'paid' ? 'bg-white dark:bg-slate-900 text-emerald-600 shadow-xs' : 'text-slate-500'}`}
                >
                  Đã Xong ({debts.filter(d => d.status === 'paid').length})
                </button>
                <button
                  onClick={() => setDebtFilter('all')}
                  className={`px-3 py-1 rounded-lg font-medium text-[11px] ${debtFilter === 'all' ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 shadow-xs' : 'text-slate-500'}`}
                >
                  Tất Cả
                </button>
              </div>
            </div>

            {/* List */}
            {filteredDebts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredDebts.map(d => {
                  const isPaid = d.status === 'paid';
                  const isBorrow = d.type === 'borrow';

                  return (
                    <div
                      key={d.id}
                      className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
                        isPaid
                          ? 'bg-slate-50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-800 opacity-70'
                          : isBorrow
                            ? 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-200/80 dark:border-amber-900/40'
                            : 'bg-purple-50/40 dark:bg-purple-950/20 border-purple-200/80 dark:border-purple-900/40'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider mb-1 ${
                            isBorrow
                              ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                              : 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300'
                          }`}>
                            {isBorrow ? 'Tôi nợ người khác' : 'Người khác nợ tôi'}
                          </span>
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-1.5">
                            <User className="w-3.5 h-3.5 text-slate-400" />
                            <span>{d.personName}</span>
                          </h4>
                          {d.note && (
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{d.note}</p>
                          )}
                        </div>

                        <div className="text-right">
                          <p className={`font-mono font-bold text-base ${isBorrow ? 'text-amber-600 dark:text-amber-400' : 'text-purple-600 dark:text-purple-400'}`}>
                            {d.amount.toLocaleString('vi-VN')} VND
                          </p>
                          {d.dueDate && (
                            <p className="text-[10px] text-slate-400 flex items-center justify-end space-x-1 mt-0.5">
                              <Calendar className="w-3 h-3" />
                              <span>Hạn: {d.dueDate}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-200/50 dark:border-slate-800 flex items-center justify-between text-xs">
                        <button
                          onClick={() => toggleDebtStatus(d.id)}
                          className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg font-semibold text-[11px] transition-colors ${
                            isPaid
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                              : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-emerald-500 hover:text-white'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isPaid ? 'Đã Thanh Toán' : 'Đánh dấu đã xong'}</span>
                        </button>

                        <button
                          onClick={() => deleteDebt(d.id)}
                          className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                          title="Xóa khoản nợ này"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-10 text-slate-400 text-xs space-y-2">
                <HandCoins className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600" />
                <p className="font-semibold text-slate-600 dark:text-slate-300">Chưa có ghi chú nợ nào trong mục này</p>
                <p>Bấm nút "Thêm Ghi Chú Nợ" ở góc trên để theo dõi các khoản mượn / cho vay cá nhân.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* EXPENSE MODAL */}
      {showExpenseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fadeIn">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Thêm Chi Tiêu Mới</h3>
            <form onSubmit={handleSaveExpense} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-500 mb-1">Số tiền (VND) (*)</label>
                <input
                  type="number"
                  required
                  step={1000}
                  value={amount}
                  onChange={e => setAmount(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white font-mono font-bold text-sm"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Danh mục</label>
                <select value={category} onChange={e => setCategory(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white">
                  <option value="Ăn uống">Ăn uống / Cà phê</option>
                  <option value="Học tập">Sách / Giáo trình / Học phí</option>
                  <option value="Di chuyển">Xăng xe / Grab</option>
                  <option value="Nhà cửa">Tiền nhà / Điện nước</option>
                  <option value="Mua sắm">Giải trí / Mua sắm</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Ghi chú chi tiết</label>
                <input type="text" value={note} onChange={e => setNote(e.target.value)} placeholder="Ví dụ: Cơm trưa + Nước mía" className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white" />
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Ngày thực hiện</label>
                <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white" />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button type="button" onClick={() => setShowExpenseModal(false)} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl">Hủy</button>
                <button type="submit" className="px-4 py-2 bg-rose-600 text-white rounded-xl font-semibold">Lưu Chi Tiêu</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* INCOME MODAL */}
      {showIncomeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fadeIn">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Thêm Thu Nhập Mới</h3>
            <form onSubmit={handleSaveIncome} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-500 mb-1">Số tiền (VND) (*)</label>
                <input
                  type="number"
                  required
                  step={10000}
                  value={amount}
                  onChange={e => setAmount(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white font-mono font-bold text-sm"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Nguồn thu nhập</label>
                <select value={category} onChange={e => setCategory(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white">
                  <option value="Trợ cấp">Trợ cấp gia đình</option>
                  <option value="Học bổng">Học bổng</option>
                  <option value="Lương">Lương trợ giảng / Lương Part-time</option>
                  <option value="Freelance">Thu nhập Freelance</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Ghi chú</label>
                <input type="text" value={note} onChange={e => setNote(e.target.value)} placeholder="Chi tiết nguồn nhận..." className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white" />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button type="button" onClick={() => setShowIncomeModal(false)} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl">Hủy</button>
                <button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-semibold">Lưu Thu Nhập</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DEBT MODAL */}
      {showDebtModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fadeIn">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center space-x-2">
              <HandCoins className="w-5 h-5 text-purple-500" />
              <span>Thêm Ghi Chú Nợ Mới</span>
            </h3>

            <form onSubmit={handleSaveDebt} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-500 mb-1">Tên người vay / cho vay (*)</label>
                <input
                  type="text"
                  required
                  value={personName}
                  onChange={e => setPersonName(e.target.value)}
                  placeholder="Ví dụ: Nam, Anh Hoàng, Chị Mai..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-500 mb-1">Loại ghi chú (*)</label>
                  <select
                    value={debtType}
                    onChange={e => setDebtType(e.target.value as DebtType)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white font-medium"
                  >
                    <option value="borrow">Tôi đi vay (Tôi nợ)</option>
                    <option value="lend">Tôi cho vay (Người khác nợ)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-500 mb-1">Số tiền (VND) (*)</label>
                  <input
                    type="number"
                    required
                    step={10000}
                    value={debtAmount}
                    onChange={e => setDebtAmount(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Hạn thanh toán (nếu có)</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={e => setDueDate(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Ghi chú nội dung</label>
                <input
                  type="text"
                  value={debtNote}
                  onChange={e => setDebtNote(e.target.value)}
                  placeholder="Ví dụ: Vay mượn mua sách giáo trình, mượn tiền cơm..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowDebtModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold"
                >
                  Thêm Ghi Chú
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

