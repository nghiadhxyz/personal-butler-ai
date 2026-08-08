import React, { useState, useEffect, useRef } from 'react';
import { useButler } from '../context/ButlerContext';
import { AIActionProposal } from '../types';
import {
  Search, Sparkles, CheckSquare, Calendar, FileText, Folder,
  Target, BookOpen, ArrowRight, Loader2, X, CornerDownLeft
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSelectProposal: (proposal: AIActionProposal) => void;
  onNavigateTab: (tab: string) => void;
}

export const CommandPalette: React.FC<Props> = ({
  isOpen, onClose, onSelectProposal, onNavigateTab
}) => {
  const { tasks, notes, documents, events, goals, subjects } = useButler();
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Filter local items
  const filteredTasks = tasks.filter(t => t.title.toLowerCase().includes(query.toLowerCase()));
  const filteredNotes = notes.filter(n => n.title.toLowerCase().includes(query.toLowerCase()) || n.content.toLowerCase().includes(query.toLowerCase()));
  const filteredDocs = documents.filter(d => d.name.toLowerCase().includes(query.toLowerCase()));
  const filteredEvents = events.filter(e => e.title.toLowerCase().includes(query.toLowerCase()));
  const filteredGoals = goals.filter(g => g.title.toLowerCase().includes(query.toLowerCase()));
  const filteredSubjects = subjects.filter(s => s.name.toLowerCase().includes(query.toLowerCase()));

  const hasSearchMatches = query.trim().length > 0 && (
    filteredTasks.length > 0 || filteredNotes.length > 0 ||
    filteredDocs.length > 0 || filteredEvents.length > 0 ||
    filteredGoals.length > 0 || filteredSubjects.length > 0
  );

  // Trigger AI Command Parsing
  const handleAiCommand = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    try {
      const res = await fetch('/api/ai/command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: query.trim() }),
      });
      const data = await res.json();
      if (data.success && data.result) {
        const proposal: AIActionProposal = {
          id: `prop_${Date.now()}`,
          type: data.result.type,
          title: data.result.title,
          data: data.result.data,
        };
        onClose();
        onSelectProposal(proposal);
      }
    } catch (err) {
      console.error('Command parse error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && query.trim()) {
      handleAiCommand();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[80vh]">
        {/* Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mr-3 animate-pulse" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Nhập câu lệnh tự nhiên (ví dụ: 'Chi 45k ăn trưa', 'Ngày mai 8h học Python') hoặc tìm kiếm..."
            className="w-full bg-transparent border-none outline-none text-slate-900 dark:text-white placeholder-slate-400 text-sm"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={handleAiCommand}
            disabled={!query.trim() || isLoading}
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded-xl transition-all shrink-0 shadow-sm"
          >
            {isLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <>
                <span>AI Butler Execute</span>
                <CornerDownLeft className="w-3 h-3" />
              </>
            )}
          </button>
        </div>

        {/* Command Helper Banner */}
        <div className="bg-slate-50 dark:bg-slate-800/40 px-4 py-2 border-b border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>💡 Gõ tiếng Việt tự nhiên để Quản gia AI tự động tạo Task, Lịch, Chi tiêu, Nhắc nhở</span>
          <span className="hidden sm:inline font-mono text-[10px] bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded">
            Enter để chạy
          </span>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-4 space-y-4">
          {/* Quick AI Suggestions when query is empty */}
          {!query.trim() && (
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Gợi Ý Câu Lệnh Tự Nhiên Dành Cho Nghĩa
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  'Ngày mai 8 giờ sáng học SmartPLS trong 2 tiếng',
                  'Tôi vừa chi 45.000 tiền ăn cơm tấm',
                  'Deadline báo cáo nghiên cứu là ngày 15/08',
                  'Lập kế hoạch học tập cho tuần này',
                ].map((promptText, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setQuery(promptText);
                    }}
                    className="p-3 text-left rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border border-slate-200/60 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 flex items-center justify-between transition-colors group"
                  >
                    <span>“{promptText}”</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search Matches */}
          {hasSearchMatches && (
            <div className="space-y-4">
              {filteredTasks.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 flex items-center">
                    <CheckSquare className="w-3.5 h-3.5 mr-1.5" /> Công Việc (Tasks)
                  </h4>
                  <div className="space-y-1">
                    {filteredTasks.slice(0, 4).map(t => (
                      <div
                        key={t.id}
                        onClick={() => { onNavigateTab('tasks'); onClose(); }}
                        className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <span className="text-xs font-medium text-slate-800 dark:text-slate-200">{t.title}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-medium">
                          {t.dueDate}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {filteredEvents.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1.5" /> Lịch Trình (Events)
                  </h4>
                  <div className="space-y-1">
                    {filteredEvents.slice(0, 3).map(e => (
                      <div
                        key={e.id}
                        onClick={() => { onNavigateTab('calendar'); onClose(); }}
                        className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <span className="text-xs font-medium text-slate-800 dark:text-slate-200">{e.title}</span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400">
                          {e.startTime.replace('T', ' ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {filteredNotes.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 flex items-center">
                    <FileText className="w-3.5 h-3.5 mr-1.5" /> Ghi Chú (Notes)
                  </h4>
                  <div className="space-y-1">
                    {filteredNotes.slice(0, 3).map(n => (
                      <div
                        key={n.id}
                        onClick={() => { onNavigateTab('notes'); onClose(); }}
                        className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <span className="text-xs font-medium text-slate-800 dark:text-slate-200">{n.title}</span>
                        <span className="text-[10px] text-slate-400">{n.category}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {filteredDocs.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 flex items-center">
                    <Folder className="w-3.5 h-3.5 mr-1.5" /> Tài Liệu (Documents)
                  </h4>
                  <div className="space-y-1">
                    {filteredDocs.slice(0, 3).map(d => (
                      <div
                        key={d.id}
                        onClick={() => { onNavigateTab('documents'); onClose(); }}
                        className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <span className="text-xs font-medium text-slate-800 dark:text-slate-200">{d.name}</span>
                        <span className="text-[10px] text-slate-400">{d.size}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {query.trim().length > 0 && !hasSearchMatches && (
            <div className="text-center py-6">
              <Sparkles className="w-8 h-8 mx-auto text-indigo-500/60 mb-2 animate-bounce" />
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                Sẵn sàng xử lý bằng AI Butler: “{query}”
              </p>
              <p className="text-[11px] text-slate-400 mt-1">
                Bấm nút <span className="font-semibold text-indigo-600 dark:text-indigo-400">AI Butler Execute</span> hoặc ấn Enter để phân tích.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
