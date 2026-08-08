import React, { useState, useRef, useEffect } from 'react';
import { useButler } from '../context/ButlerContext';
import { AIActionProposal } from '../types';
import { Bot, Send, Sparkles, User, Loader2, CheckCircle2, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';

interface Props {
  onSelectProposal: (proposal: AIActionProposal) => void;
}

interface Message {
  id: string;
  sender: 'user' | 'butler';
  text: string;
  timestamp: string;
  proposals?: AIActionProposal[];
}

export const AiButlerChatView: React.FC<Props> = ({ onSelectProposal }) => {
  const { user, tasks, events, expenses, budget, goals, subjects } = useButler();
  
  const todayStr = new Date().toISOString().split('T')[0];
  const urgentTasks = tasks.filter(t => t.priority === 'urgent' && t.status !== 'completed');
  const todayEvents = events.filter(e => e.startTime.startsWith(todayStr));
  const currentMonth = todayStr.slice(0, 7);
  const spentMonth = expenses.filter(e => e.date.startsWith(currentMonth)).reduce((sum, e) => sum + e.amount, 0);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'butler',
      text: `Xin chào ${user.name}! Tôi là Quản gia Cá nhân AI (Personal Butler AI) của bạn.\n\nHôm nay bạn có ${tasks.filter(t => t.status !== 'completed').length} công việc cần hoàn thành và ${todayEvents.length} lịch trình. Tôi luôn sẵn sàng giúp bạn phân tích dữ liệu, lên lịch trình học tập, quản lý chi tiêu và đưa ra đề xuất tối ưu nhất. Bạn cần tôi trợ giúp gì hôm nay?`,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isLoading) return;

    const userMsg: Message = {
      id: `msg_${Date.now()}`,
      sender: 'user',
      text: query.trim(),
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query.trim(),
          context: {
            todayTasksCount: tasks.filter(t => t.status !== 'completed').length,
            urgentTasks: urgentTasks.map(t => t.title),
            todayEvents: todayEvents.map(e => ({ title: e.title, time: e.startTime })),
            spentMonth,
            budgetMonth: budget.monthlyBudget,
            goals: goals.map(g => g.title),
            subjects: subjects.map(s => s.name),
          },
        }),
      });

      const data = await res.json();
      if (data.success) {
        const butlerMsg: Message = {
          id: `msg_b_${Date.now()}`,
          sender: 'butler',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
          proposals: data.proposals || [],
        };
        setMessages(prev => [...prev, butlerMsg]);
      }
    } catch (err) {
      console.error('Chat error:', err);
      const fallbackMsg: Message = {
        id: `msg_err_${Date.now()}`,
        sender: 'butler',
        text: `Dựa trên dữ liệu hệ thống: Bạn đang có ${tasks.filter(t => t.status !== 'completed').length} việc cần làm. Bạn nên hoàn thành ưu tiên cao trước 12h trưa hôm nay.`,
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col space-y-4 animate-fadeIn">
      {/* Top Header */}
      <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-0.5 shadow-md shadow-indigo-500/20">
            <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white text-base flex items-center space-x-2">
              <span>Trợ Lý Quản Gia AI</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold border border-emerald-500/20 flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse" /> Live Context Sync
              </span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Được kết nối trực tiếp dữ liệu Task, Lịch, Chi tiêu và Mục tiêu của bạn
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setMessages([{
              id: 'm_reset',
              sender: 'butler',
              text: `Hội thoại đã được làm mới. Tôi sẵn sàng tiếp nhận câu hỏi của bạn!`,
              timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
            }]);
          }}
          className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
          title="Làm mới hội thoại"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-4 overflow-y-auto space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start space-x-3 ${m.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-xs ${m.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-indigo-400 border border-slate-800'}`}>
              {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className={`max-w-[80%] sm:max-w-[70%] space-y-2 ${m.sender === 'user' ? 'text-right' : ''}`}>
              <div
                className={`p-4 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                  m.sender === 'user'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border border-slate-200/50 dark:border-slate-700/50'
                }`}
              >
                {m.text}
              </div>

              {/* Proposals if present */}
              {m.proposals && m.proposals.length > 0 && (
                <div className="space-y-2 text-left pt-1">
                  <p className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider flex items-center">
                    <Sparkles className="w-3 h-3 mr-1" /> Đề xuất hành động từ Quản gia:
                  </p>
                  {m.proposals.map((prop, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl border border-indigo-200/60 dark:border-indigo-800/60 flex items-center justify-between"
                    >
                      <span className="text-xs font-semibold text-indigo-900 dark:text-indigo-200">{prop.title}</span>
                      <button
                        onClick={() => onSelectProposal(prop)}
                        className="px-3 py-1 bg-indigo-600 text-white text-[11px] font-bold rounded-lg hover:bg-indigo-700 transition-colors"
                      >
                        Thực hiện
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <p className="text-[10px] text-slate-400 px-1">{m.timestamp}</p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center space-x-2 text-slate-400 text-xs p-3 bg-slate-100 dark:bg-slate-800/50 rounded-2xl w-fit animate-pulse">
            <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
            <span>Quản gia AI đang phân tích dữ liệu và suy nghĩ...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompts */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 shrink-0 scrollbar-none">
        {[
          'Tóm tắt các việc cần ưu tiên hôm nay',
          'Đánh giá tình hình chi tiêu tháng này',
          'Tạo kế hoạch học tập môn Luận văn',
          'Nhắc tôi uống nước và giải lao lúc 15:00',
        ].map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            className="px-3 py-1.5 bg-white dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-600 dark:text-slate-300 font-medium whitespace-nowrap transition-colors shrink-0 flex items-center space-x-1"
          >
            <Sparkles className="w-3 h-3 text-indigo-500" />
            <span>{prompt}</span>
          </button>
        ))}
      </div>

      {/* Input Form */}
      <div className="bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-md flex items-center space-x-2 shrink-0">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Hỏi Quản gia AI bất kỳ điều gì (ví dụ: 'Hãy gợi ý cách quản lý thời gian hiệu quả cho tuần tới')..."
          className="flex-1 bg-transparent px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 outline-none"
        />
        <button
          onClick={() => handleSend()}
          disabled={!input.trim() || isLoading}
          className="p-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl shadow-sm transition-colors shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
