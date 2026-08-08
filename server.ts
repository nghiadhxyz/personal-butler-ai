import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client server-side
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not set. Fallback rule-based engine will be used.');
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// --- API ROUTES ---

// 1. Natural Language Command Parser Endpoint
app.post('/api/ai/command', async (req, res) => {
  const { command, currentDate } = req.body;
  if (!command) {
    return res.status(400).json({ error: 'Command is required' });
  }

  const todayStr = currentDate || new Date().toISOString().split('T')[0];

  const ai = getGeminiClient();
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Bạn là trợ lý Quản gia Cá nhân (Personal Butler AI). 
Hãy phân tích câu lệnh tiếng Việt sau của người dùng: "${command}"
Ngày hôm nay là: ${todayStr}.

Hãy trả về một JSON Object chứa action proposal phù hợp nhất.
Action types có thể là:
- "create_task": Nếu liên quan đến công việc, bài tập, deadline, task cần hoàn thành.
- "create_event": Nếu liên quan đến lịch trình, thời gian học, cuộc họp, sự kiện với giờ bắt đầu/kết thúc.
- "create_expense": Nếu liên quan đến chi tiêu, tiền bạc, mua sắm.
- "create_reminder": Nếu là nhắc nhở chung.
- "generate_plan": Nếu yêu cầu lập kế hoạch tuần hay tháng.

Ví dụ Output format:
{
  "type": "create_event" | "create_task" | "create_expense" | "create_reminder" | "generate_plan",
  "title": "Mô tả ngắn gọn về hành động",
  "data": {
    // Với create_task: title, category, priority ("low"|"medium"|"high"|"urgent"), dueDate (YYYY-MM-DD), description
    // Với create_event: title, startTime (YYYY-MM-DDTHH:mm), endTime (YYYY-MM-DDTHH:mm), location, category
    // Với create_expense: amount (number), category ("Food"|"Transport"|"Education"|"Shopping"|"Entertainment"|"Bills"|"Health"|"Other"), paymentMethod ("Cash"|"Bank Transfer"|"E-Wallet"|"Credit Card"), note
    // Với create_reminder: title, type ("task"|"event"|"study"|"payment"|"custom"), date (YYYY-MM-DD), time (HH:mm)
  },
  "explanation": "Lời giải thích ngắn gọn thân thiện bằng tiếng Việt cho người dùng"
}`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              type: { type: Type.STRING },
              title: { type: Type.STRING },
              explanation: { type: Type.STRING },
              data: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  category: { type: Type.STRING },
                  priority: { type: Type.STRING },
                  dueDate: { type: Type.STRING },
                  description: { type: Type.STRING },
                  startTime: { type: Type.STRING },
                  endTime: { type: Type.STRING },
                  location: { type: Type.STRING },
                  amount: { type: Type.NUMBER },
                  paymentMethod: { type: Type.STRING },
                  note: { type: Type.STRING },
                  type: { type: Type.STRING },
                  date: { type: Type.STRING },
                  time: { type: Type.STRING },
                },
              },
            },
            required: ['type', 'title', 'explanation', 'data'],
          },
        },
      });

      if (response.text) {
        const result = JSON.parse(response.text.trim());
        return res.json({ success: true, result });
      }
    } catch (err: any) {
      console.error('Gemini command parser error:', err.message);
    }
  }

  // Fallback Rule-based Parser (Smart Pattern Matching for Vietnamese)
  const lower = command.toLowerCase();
  
  // Expense detection
  if (lower.includes('chi') || lower.includes('tiền') || lower.includes('mua') || lower.includes('trả') || lower.includes('vnd') || lower.includes('k ')) {
    const amountMatch = command.match(/(\d+[\d\.,]*)\s*(k|ngàn|nghìn|tr|triệu|đ|vnd)?/i);
    let amount = 50000;
    if (amountMatch) {
      let rawNum = parseFloat(amountMatch[1].replace(/\./g, '').replace(',', '.'));
      const unit = (amountMatch[2] || '').toLowerCase();
      if (unit === 'k' || unit === 'ngàn' || unit === 'nghìn') rawNum *= 1000;
      else if (unit === 'tr' || unit === 'triệu') rawNum *= 1000000;
      amount = rawNum;
    }

    let category = 'Food';
    if (lower.includes('xe') || lower.includes('xăng') || lower.includes('grab')) category = 'Transport';
    else if (lower.includes('học') || lower.includes('sách') || lower.includes('in')) category = 'Education';
    else if (lower.includes('áo') || lower.includes('quần') || lower.includes('mua')) category = 'Shopping';
    else if (lower.includes('phim') || lower.includes('chơi')) category = 'Entertainment';
    else if (lower.includes('điện') || lower.includes('mạng') || lower.includes('net')) category = 'Bills';

    return res.json({
      success: true,
      result: {
        type: 'create_expense',
        title: `Tạo chi tiêu: ${amount.toLocaleString('vi-VN')} VND`,
        explanation: `Đã tự động nhận diện khoản chi tiêu ${amount.toLocaleString('vi-VN')} VND cho ${category}.`,
        data: {
          amount,
          category,
          paymentMethod: 'E-Wallet',
          note: command,
          date: todayStr,
        },
      },
    });
  }

  // Event detection (e.g. "8 giờ", "sáng", "lịch", "học")
  if (lower.includes('giờ') || lower.includes('h ') || lower.includes('sáng') || lower.includes('chiều') || lower.includes('tối') || lower.includes('lịch')) {
    const timeMatch = command.match(/(\d{1,2})\s*(g|giờ|h)/i);
    let hour = 8;
    if (timeMatch) hour = parseInt(timeMatch[1], 10);
    if (lower.includes('chiều') && hour < 12) hour += 12;
    if (lower.includes('tối') && hour < 12) hour += 12;

    const startFormatted = `${todayStr}T${hour.toString().padStart(2, '0')}:00`;
    const endFormatted = `${todayStr}T${(hour + 2).toString().padStart(2, '0')}:00`;

    return res.json({
      success: true,
      result: {
        type: 'create_event',
        title: `Tạo sự kiện: ${command}`,
        explanation: `Đã tạo lịch trình lúc ${hour}:00 cho sự kiện của bạn.`,
        data: {
          title: command,
          startTime: startFormatted,
          endTime: endFormatted,
          category: lower.includes('học') ? 'Study' : 'Personal',
          location: 'Cá nhân',
        },
      },
    });
  }

  // Task / Deadline detection
  return res.json({
    success: true,
    result: {
      type: 'create_task',
      title: `Tạo Task: ${command}`,
      explanation: `Đã chuyển đổi câu lệnh thành Task mới với hạn chót sắp tới.`,
      data: {
        title: command,
        priority: lower.includes('gấp') || lower.includes('deadline') ? 'urgent' : 'high',
        dueDate: todayStr,
        category: 'work',
        description: `Tạo tự động từ câu lệnh tự nhiên: "${command}"`,
      },
    },
  });
});

// 2. AI Butler Chat Endpoint
app.post('/api/ai/chat', async (req, res) => {
  const { message, context } = req.body;
  if (!message) return res.status(400).json({ error: 'Message required' });

  const ai = getGeminiClient();
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Bạn là Quản gia Cá nhân AI (Personal Butler AI) thông minh, tận tâm và tinh tế của người dùng Nghĩa.
Ngôn ngữ trả lời: Tiếng Việt.
Văn phong: Lịch sự, chuyên nghiệp, chu đáo như một quản gia cao cấp.

Thông tin dữ liệu hiện tại của người dùng Nghĩa:
- Số công việc hôm nay: ${context?.todayTasksCount || 0}
- Công việc ưu tiên cao/gấp: ${JSON.stringify(context?.urgentTasks || [])}
- Lịch trình hôm nay: ${JSON.stringify(context?.todayEvents || [])}
- Tổng chi tiêu tháng này: ${context?.spentMonth || 0} / Ngân sách ${context?.budgetMonth || 5000000} VND
- Mục tiêu chính: ${JSON.stringify(context?.goals || [])}
- Môn học hiện tại: ${JSON.stringify(context?.subjects || [])}

Câu hỏi/Yêu cầu của người dùng: "${message}"

Hãy trả lời chi tiết, súc tích và đưa ra giải pháp/đề xuất cụ thể cho Nghĩa.
Nếu cần tạo Task/Sự kiện/Chi tiêu mới để giúp Nghĩa, bạn có thể đính kèm proposals array trong JSON nếu tiện.
Chỉ trả về JSON format sau:
{
  "reply": "Nội dung phản hồi chi tiết bằng tiếng Việt",
  "proposals": [
    // optional proposal object nếu có action đề xuất
  ]
}`,
        config: {
          responseMimeType: 'application/json',
        },
      });

      if (response.text) {
        const parsed = JSON.parse(response.text.trim());
        return res.json({ success: true, reply: parsed.reply, proposals: parsed.proposals || [] });
      }
    } catch (err: any) {
      console.error('Gemini chat error:', err.message);
    }
  }

  // Fallback Chat Response
  return res.json({
    success: true,
    reply: `Xin chào Nghĩa, tôi là Quản gia AI của bạn. Hiện tại bạn có ${context?.todayTasksCount || 4} công việc cần hoàn thành hôm nay, trong đó có nhiệm vụ gấp liên quan đến "Hoàn thành Chương 4 Báo cáo Nghiên cứu". 

Tôi đề xuất bạn nên bắt đầu tập trung 90 phút cho công việc này trước 11:00 sáng nay, sau đó tiến hành ôn tập môn Quản trị Chuỗi cung ứng vào buổi tối. Bạn có cần tôi lập kế hoạch chi tiết cho từng khung giờ không?`,
    proposals: [],
  });
});

// 3. AI Life Planner Endpoint
app.post('/api/ai/planner', async (req, res) => {
  const { goalsInput, tasksContext, calendarContext } = req.body;

  const ai = getGeminiClient();
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Bạn là Quản gia Lập kế hoạch (AI Life Planner).
Mục tiêu/Khối lượng công việc người dùng nhập: "${goalsInput}"
Danh sách công việc tồn đọng: ${JSON.stringify(tasksContext || [])}
Lịch đã có: ${JSON.stringify(calendarContext || [])}

Hãy phân tích và chia nhỏ thành Lịch Kế Hoạch Tuần (Weekly Schedule Plan) thông minh, phân bổ theo thời gian rảnh hợp lý.
Trả về định dạng JSON:
{
  "summary": "Tóm tắt phân tích khối lượng công việc ngắn gọn",
  "dailyPlans": [
    {
      "day": "Thứ Hai",
      "slots": [
        { "time": "08:00 - 10:00", "activity": "Nghiên cứu tài liệu SmartPLS", "category": "Research" },
        { "time": "14:00 - 15:30", "activity": "Học Python Data Analytics", "category": "Study" }
      ]
    },
    ...
  ],
  "proposedTasks": [
    { "title": "Tên task", "dueDate": "YYYY-MM-DD", "priority": "high", "category": "study" }
  ]
}`,
        config: {
          responseMimeType: 'application/json',
        },
      });

      if (response.text) {
        const parsed = JSON.parse(response.text.trim());
        return res.json({ success: true, plan: parsed });
      }
    } catch (err: any) {
      console.error('Gemini planner error:', err.message);
    }
  }

  // Fallback Planner
  return res.json({
    success: true,
    plan: {
      summary: 'Kế hoạch tối ưu tuần này dành cho Nghĩa dựa trên 3 deadline nghiên cứu & môn học.',
      dailyPlans: [
        {
          day: 'Thứ Hai',
          slots: [
            { time: '08:00 - 10:30', activity: 'Chạy phân tích dữ liệu SmartPLS Chương 4', category: 'Research' },
            { time: '14:00 - 16:00', activity: 'Chuẩn bị Slide Thuyết trình Luận văn', category: 'Study' },
          ],
        },
        {
          day: 'Thứ Ba',
          slots: [
            { time: '09:00 - 11:00', activity: 'Thực hành Python Pandas trên Kaggle', category: 'Study' },
            { time: '19:00 - 20:30', activity: 'Luyện IELTS Speaking Part 2', category: 'Personal' },
          ],
        },
        {
          day: 'Thứ Tư',
          slots: [
            { time: '08:30 - 11:30', activity: 'Họp nhóm Quản trị Chuỗi cung ứng', category: 'Study' },
            { time: '15:00 - 17:00', activity: 'Đọc tài liệu Logistics & EOQ', category: 'Reading' },
          ],
        },
      ],
      proposedTasks: [
        { title: 'Chạy mô hình SmartPLS Bootstrap 5000', dueDate: '2026-08-09', priority: 'urgent', category: 'research' },
        { title: 'Tạo 15 Slide Thuyết trình Luận văn', dueDate: '2026-08-10', priority: 'high', category: 'study' },
      ],
    },
  });
});

// --- VITE MIDDLEWARE SETUP ---
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
