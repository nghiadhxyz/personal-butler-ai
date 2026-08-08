import {
  Task, CalendarEvent, Goal, Subject, Assignment,
  Income, Expense, Debt, Note, Folder, DocumentItem,
  Reminder, UserProfile, Budget
} from '../types';

export const initialUserProfile: UserProfile = {
  id: 'usr_001',
  name: 'Nghĩa',
  email: 'nghia@student.hcmute.edu.vn',
  currency: 'VND',
  timezone: 'Asia/Ho_Chi_Minh',
  language: 'vi',
};

export const initialBudget: Budget = {
  monthlyBudget: 0,
  currency: 'VND',
};

export const initialTasks: Task[] = [
  {
    id: 'task_1',
    title: 'Hoàn thành Chương 4 Báo cáo Nghiên cứu khoa học',
    description: 'Phân tích kết quả mô hình SmartPLS và thảo luận các chỉ số Cronbach Alpha, CR, AVE',
    status: 'in_progress',
    priority: 'urgent',
    category: 'research',
    dueDate: '2026-08-09',
    tags: ['Research', 'SmartPLS', 'Chapter4'],
    subtasks: [
      { id: 'st_1', title: 'Chạy lại bootstrap 5000 sample', completed: true },
      { id: 'st_2', title: 'Viết diễn giải kết quả R-squared', completed: true },
      { id: 'st_3', title: 'So sánh với các nghiên cứu trước', completed: false }
    ],
    progress: 70,
    createdAt: '2026-08-01T08:00:00Z',
  },
  {
    id: 'task_2',
    title: 'Chuẩn bị Slide thuyết trình môn Luận văn',
    description: 'Tạo 15 slide trình bày bố cục tổng quan, phương pháp và kết quả chính',
    status: 'todo',
    priority: 'high',
    category: 'study',
    dueDate: '2026-08-10',
    tags: ['Presentation', 'Slide', 'Graduation'],
    subtasks: [
      { id: 'st_4', title: 'Chọn template slide tối giản', completed: false },
      { id: 'st_5', title: 'Tóm tắt nội dung chương 1-3', completed: false }
    ],
    progress: 20,
    createdAt: '2026-08-02T10:00:00Z',
  },
  {
    id: 'task_3',
    title: 'Học Python & Thực hành Data Analytics',
    description: 'Luyện tập thư viện Pandas, Seaborn và Scikit-Learn trên Kaggle dataset',
    status: 'in_progress',
    priority: 'medium',
    category: 'study',
    dueDate: '2026-08-12',
    tags: ['Python', 'DataAnalytics', 'Coding'],
    subtasks: [
      { id: 'st_6', title: 'Xử lý dữ liệu khuyết (Missing values)', completed: true },
      { id: 'st_7', title: 'Vẽ biểu đồ correlation heatmap', completed: false }
    ],
    progress: 50,
    createdAt: '2026-08-03T09:00:00Z',
  },
  {
    id: 'task_4',
    title: 'Kiểm tra email & Phản hồi giảng viên hướng dẫn',
    description: 'Gửi bản thảo bài báo cho Thầy Dũng duyệt nội dung lần cuối',
    status: 'completed',
    priority: 'high',
    category: 'work',
    dueDate: '2026-08-08',
    tags: ['Email', 'Research'],
    subtasks: [],
    progress: 100,
    createdAt: '2026-08-05T07:30:00Z',
  },
  {
    id: 'task_5',
    title: 'Nộp tiền học phí học kỳ mới',
    description: 'Thanh toán qua tài khoản ngân hàng Vietcombank',
    status: 'completed',
    priority: 'urgent',
    category: 'finance',
    dueDate: '2026-08-07',
    tags: ['Finance', 'Tuition'],
    subtasks: [],
    progress: 100,
    createdAt: '2026-08-04T12:00:00Z',
  },
  {
    id: 'task_6',
    title: 'Đọc tài liệu môn Quản trị Chuỗi cung ứng',
    description: 'Đọc chương 5 & 6 về Logistics điều phối tồn kho',
    status: 'todo',
    priority: 'low',
    category: 'study',
    dueDate: '2026-08-14',
    tags: ['Reading', 'SupplyChain'],
    subtasks: [],
    progress: 0,
    createdAt: '2026-08-06T14:00:00Z',
  },
  {
    id: 'task_7',
    title: 'Đặt lịch bảo dưỡng xe máy',
    description: 'Thay nhớt xe và kiểm tra phanh trước',
    status: 'todo',
    priority: 'medium',
    category: 'personal',
    dueDate: '2026-08-11',
    tags: ['Personal', 'Maintenance'],
    subtasks: [],
    progress: 0,
    createdAt: '2026-08-06T16:00:00Z',
  },
  {
    id: 'task_8',
    title: 'Luyện tập IELTS Speaking Part 2 & 3',
    description: 'Thực hành 3 chủ đề: Technology, Education, Environment',
    status: 'in_progress',
    priority: 'medium',
    category: 'personal',
    dueDate: '2026-08-15',
    tags: ['IELTS', 'Speaking'],
    subtasks: [
      { id: 'st_8', title: 'Thu âm thử 3 cue cards', completed: true }
    ],
    progress: 40,
    createdAt: '2026-08-05T19:00:00Z',
  },
  {
    id: 'task_9',
    title: 'Tổng hợp hóa đơn và xem xét chi tiêu tháng 8',
    description: 'Rà soát các khoản chi vượt hạn mức tháng',
    status: 'todo',
    priority: 'low',
    category: 'finance',
    dueDate: '2026-08-20',
    tags: ['Budget', 'Audit'],
    subtasks: [],
    progress: 0,
    createdAt: '2026-08-07T11:00:00Z',
  },
  {
    id: 'task_10',
    title: 'Đi chạy bộ công viên Gia Định 5km',
    description: 'Duy trì mục tiêu thể lực 3 buổi/tuần',
    status: 'completed',
    priority: 'medium',
    category: 'health',
    dueDate: '2026-08-08',
    tags: ['Fitness', 'Running'],
    subtasks: [],
    progress: 100,
    createdAt: '2026-08-08T06:00:00Z',
  },
];

export const initialEvents: CalendarEvent[] = [
  {
    id: 'evt_1',
    title: '📚 Học SmartPLS & Xử lý dữ liệu',
    startTime: '2026-08-08T08:00:00',
    endTime: '2026-08-08T10:00:00',
    location: 'Thư viện HCMUTE - Phòng 302',
    description: 'Chạy phân tích nhân tố khẳng định CFA và PLS-SEM',
    category: 'Study',
    color: '#3b82f6',
  },
  {
    id: 'evt_2',
    title: '💻 Họp nhóm Project AI Butler',
    startTime: '2026-08-08T10:30:00',
    endTime: '2026-08-08T12:00:00',
    location: 'Google Meet',
    description: 'Thảo luận giao diện Dashboard và tích hợp Gemini API',
    category: 'Project',
    color: '#8b5cf6',
  },
  {
    id: 'evt_3',
    title: '📊 Thảo luận Nghiên cứu với Giảng viên',
    startTime: '2026-08-08T14:00:00',
    endTime: '2026-08-08T15:30:00',
    location: 'Văn phòng Khoa',
    description: 'Nộp bản thảo Chương 4 và nghe phản hồi từ Thầy Dũng',
    category: 'Research',
    color: '#ec4899',
  },
  {
    id: 'evt_4',
    title: '🎓 Lớp Học Quản trị Chuỗi Cung ứng',
    startTime: '2026-08-08T19:00:00',
    endTime: '2026-08-08T21:00:00',
    location: 'Phòng A2-201',
    description: 'Bài giảng chuyên đề: Chuỗi cung ứng toàn cầu',
    category: 'Class',
    color: '#10b981',
  },
  {
    id: 'evt_5',
    title: '📝 Báo cáo Chuyên đề Phương pháp Nghiên cứu',
    startTime: '2026-08-10T09:00:00',
    endTime: '2026-08-10T11:30:00',
    location: 'Hội trường B',
    description: 'Thuyết trình đề tài nghiên cứu tốt nghiệp trước hội đồng',
    category: 'Exam',
    color: '#f59e0b',
  },
];

export const initialGoals: Goal[] = [
  {
    id: 'goal_1',
    title: '🎓 Tốt nghiệp ĐH loại Giỏi - GPA 3.7+',
    description: 'Hoàn thành xuất sắc khóa luận tốt nghiệp và duy trì thành tích học tập cao',
    category: 'Academic',
    startDate: '2026-01-01',
    deadline: '2026-12-31',
    progress: 72,
    milestones: [
      { id: 'm_1', title: 'Hoàn thành đề cương nghiên cứu', completed: true, dueDate: '2026-03-31' },
      { id: 'm_2', title: 'Hoàn thành chương 1-3 tổng quan lý thuyết', completed: true, dueDate: '2026-05-30' },
      { id: 'm_3', title: 'Chạy phân tích dữ liệu SmartPLS & viết Chương 4', completed: true, dueDate: '2026-08-15' },
      { id: 'm_4', title: 'Hoàn thành Slide & bảo vệ Luận văn', completed: false, dueDate: '2026-10-30' },
      { id: 'm_5', title: 'Hoàn thành đợt thực tập tốt nghiệp Internship', completed: false, dueDate: '2026-11-30' },
    ]
  },
  {
    id: 'goal_2',
    title: '🌍 Đạt chứng chỉ IELTS 7.5 Overall',
    description: 'Nâng cao kỹ năng Speaking & Writing để đăng ký học bổng thạc sĩ',
    category: 'Personal Development',
    startDate: '2026-03-01',
    deadline: '2026-09-30',
    progress: 60,
    milestones: [
      { id: 'm_6', title: 'Giải 10 bộ đề Cam 17 & 18 Listening/Reading', completed: true },
      { id: 'm_7', title: 'Viết 20 bài Task 2 & nhờ AI/Giáo viên chấm', completed: true },
      { id: 'm_8', title: 'Luyện 50 chủ đề Speaking Part 2', completed: false },
      { id: 'm_9', title: 'Thi thử Mock test tại trung tâm', completed: false },
    ]
  },
  {
    id: 'goal_3',
    title: '💰 Quản lý tài chính cá nhân & Tích lũy tiết kiệm',
    description: 'Tối ưu hóa các khoản chi tiêu hàng tháng và tự thiết lập ngân sách sinh hoạt',
    category: 'Finance',
    startDate: '2026-01-01',
    deadline: '2026-12-31',
    progress: 0,
    milestones: [
      { id: 'm_10', title: 'Tự cập nhật danh sách thu nhập & chi tiêu hàng ngày', completed: false },
      { id: 'm_11', title: 'Xây dựng hạn mức chi tiêu hàng tháng phù hợp', completed: false },
      { id: 'm_12', title: 'Tích lũy quỹ dự phòng cá nhân', completed: false },
    ]
  }
];

export const initialSubjects: Subject[] = [
  {
    id: 'sub_1',
    name: 'Phương pháp Nghiên cứu Khoa học',
    lecturer: 'TS. Nguyễn Văn Dũng',
    credits: 3,
    schedule: 'Thứ 2, 08:00 - 11:30',
    room: 'A2-302',
    notes: 'Trọng tâm môn học là ứng dụng SmartPLS & SPSS trong phân tích dữ liệu',
    color: '#3b82f6',
  },
  {
    id: 'sub_2',
    name: 'Quản trị Chuỗi cung ứng',
    lecturer: 'ThS. Trần Thị Mai',
    credits: 3,
    schedule: 'Thứ 4, 13:00 - 16:30',
    room: 'B1-105',
    notes: 'Chuẩn bị làm bài tập nhóm bài tập tình huống Wal-Mart & Amazon',
    color: '#10b981',
  },
  {
    id: 'sub_3',
    name: 'Phân tích Dữ liệu Kinh doanh (Data Analytics)',
    lecturer: 'TS. Lê Hoàng Nam',
    credits: 4,
    schedule: 'Thứ 6, 08:00 - 11:30',
    room: 'Phòng Máy 04',
    notes: 'Thực hành Python, Pandas, PowerBI và xây dựng dashboard',
    color: '#8b5cf6',
  },
  {
    id: 'sub_4',
    name: 'Tiếng Anh Chuyên ngành Kinh tế',
    lecturer: 'Cô Hoàng Lê Chi',
    credits: 2,
    schedule: 'Thứ 7, 09:00 - 11:00',
    room: 'C3-201',
    notes: 'Luyện đọc báo chí Financial Times và viết báo cáo bằng tiếng Anh',
    color: '#f59e0b',
  },
];

export const initialAssignments: Assignment[] = [
  {
    id: 'asg_1',
    name: 'Bài tập Phân tích nhân tố CFA bằng SmartPLS',
    subjectId: 'sub_1',
    subjectName: 'Phương pháp Nghiên cứu Khoa học',
    deadline: '2026-08-11',
    priority: 'urgent',
    status: 'in_progress',
    score: undefined,
  },
  {
    id: 'asg_2',
    name: 'Slide thuyết trình Đề tài Nhóm Chuỗi cung ứng',
    subjectId: 'sub_2',
    subjectName: 'Quản trị Chuỗi cung ứng',
    deadline: '2026-08-15',
    priority: 'high',
    status: 'pending',
  },
  {
    id: 'asg_3',
    name: 'Xây dựng Dashboard phân tích doanh số với Python',
    subjectId: 'sub_3',
    subjectName: 'Phân tích Dữ liệu Kinh doanh',
    deadline: '2026-08-18',
    priority: 'medium',
    status: 'pending',
  },
  {
    id: 'asg_4',
    name: 'Viết Executive Summary bài báo Kinh tế',
    subjectId: 'sub_4',
    subjectName: 'Tiếng Anh Chuyên ngành Kinh tế',
    deadline: '2026-08-05',
    priority: 'medium',
    status: 'graded',
    score: 9.2,
  },
  {
    id: 'asg_5',
    name: 'Bài tiểu luận Tổng quan tài liệu (Literature Review)',
    subjectId: 'sub_1',
    subjectName: 'Phương pháp Nghiên cứu Khoa học',
    deadline: '2026-07-28',
    priority: 'high',
    status: 'submitted',
    score: 9.0,
  },
  {
    id: 'asg_6',
    name: 'Case Study: Quản trị tồn kho tại chuỗi Bách Hóa Xanh',
    subjectId: 'sub_2',
    subjectName: 'Quản trị Chuỗi cung ứng',
    deadline: '2026-07-20',
    priority: 'medium',
    status: 'graded',
    score: 8.5,
  },
  {
    id: 'asg_7',
    name: 'Bài kiểm tra SQL & Relational Query',
    subjectId: 'sub_3',
    subjectName: 'Phân tích Dữ liệu Kinh doanh',
    deadline: '2026-07-15',
    priority: 'high',
    status: 'graded',
    score: 9.5,
  },
  {
    id: 'asg_8',
    name: 'Báo cáo từ vựng chuyên ngành Supply Chain Management',
    subjectId: 'sub_4',
    subjectName: 'Tiếng Anh Chuyên ngành Kinh tế',
    deadline: '2026-08-22',
    priority: 'low',
    status: 'pending',
  },
];

export const initialIncomes: Income[] = [];

export const initialExpenses: Expense[] = [];

export const initialDebts: Debt[] = [];

export const initialNotes: Note[] = [
  {
    id: 'note_1',
    title: '💡 Ý tưởng Đề tài Nghiên cứu NCKH 2026',
    content: `# Ý tưởng NCKH - Ứng dụng AI trong Chuỗi cung ứng

## 1. Tính cấp thiết
- Sự phát triển nhanh chóng của các mô hình LLM và Generative AI.
- Nhu cầu dự báo nhu cầu tồn kho theo thời gian thực tại các doanh nghiệp bán lẻ Việt Nam.

## 2. Mô hình nghiên cứu đề xuất
- **Biến độc lập:** AI Adoption Rate, Data Infrastructure, Employee Capability.
- **Biến trung gian:** Operational Agility.
- **Biến phụ thuộc:** Supply Chain Performance.

## 3. Công cụ phân tích
- Sử dụng **SmartPLS 4** để đánh giá mô hình đo lường và cấu trúc.`,
    category: 'Research',
    tags: ['Research', 'AI', 'SmartPLS'],
    pinned: true,
    updatedAt: '2026-08-07T15:30:00Z',
  },
  {
    id: 'note_2',
    title: '📝 Cheatsheet Python Pandas & Data Wrangling',
    content: `# Pandas Quick Reference

\`\`\`python
import pandas as pd
import numpy as np

# Doc file csv
df = pd.read_csv('data.csv')

# Loc du lieu va xu ly NaN
df_clean = df.dropna(subset=['target_col'])
df['numeric_col'] = df['numeric_col'].fillna(df['numeric_col'].median())

# Groupby va aggregation
summary = df.groupby('category').agg({'sales': 'sum', 'rating': 'mean'})
print(summary)
\`\`\`
- Nhớ dùng **loc** cho label-based indexing và **iloc** cho integer position!`,
    category: 'Programming',
    tags: ['Python', 'Pandas', 'Cheatsheet'],
    pinned: true,
    updatedAt: '2026-08-06T10:15:00Z',
  },
  {
    id: 'note_3',
    title: '🎓 Ghi chú bài giảng Quản trị Chuỗi cung ứng',
    content: `### Buổi 4: Mô hình Quản lý Tồn kho EOQ (Economic Order Quantity)
- EOQ giúp tối thiểu hóa tổng chi phí đặt hàng (Ordering cost) và chi phí lưu kho (Holding cost).
- Công thức: $EOQ = \\sqrt{\\frac{2DS}{H}}$
- Trong đó:
  - D: Nhu cầu hàng năm
  - S: Chi phí cố định cho mỗi đơn hàng
  - H: Chi phí lưu kho cho 1 đơn vị hàng/năm.`,
    category: 'Study',
    tags: ['SupplyChain', 'EOQ', 'Lecture'],
    pinned: false,
    updatedAt: '2026-08-04T16:00:00Z',
  },
  {
    id: 'note_4',
    title: '📚 Từ vựng IELTS Speaking Part 3 - Topic Technology',
    content: `- **Technological breakthrough**: Bước đột phá công nghệ
- **Automate routine tasks**: Tự động hóa các công việc lặp đi lặp lại
- **Double-edged sword**: Con dao hai lưỡi
- **Bridge the geographical gap**: Xóa bỏ khoảng cách địa lý
- **Cognitive overload**: Quá tải nhận thức`,
    category: 'Personal',
    tags: ['IELTS', 'Speaking', 'Vocabulary'],
    pinned: false,
    updatedAt: '2026-08-03T18:45:00Z',
  },
  {
    id: 'note_5',
    title: '📌 Kế hoạch cá nhân Quý 3/2026',
    content: `1. Hoàn thành toàn bộ các học phần năm cuối.
2. Nộp bài báo NCKH cho tạp chí hội nghị sinh viên.
3. Tham gia đợt tuyển dụng Management Trainee hoặc Data Analyst Intern.
4. Đọc ít nhất 3 cuốn sách về kỹ năng quản lý thời gian và tài chính.`,
    category: 'Personal',
    tags: ['Planning', 'Goals'],
    pinned: false,
    updatedAt: '2026-08-01T09:00:00Z',
  },
];

export const initialFolders: Folder[] = [
  { id: 'fld_1', name: 'Research' },
  { id: 'fld_2', name: 'University' },
  { id: 'fld_3', name: 'Certificates & CV' },
];

export const initialDocuments: DocumentItem[] = [
  { id: 'doc_1', name: 'Questionnaire_SmartPLS_Survey.pdf', folderId: 'fld_1', size: '2.4 MB', type: 'pdf', uploadDate: '2026-08-01' },
  { id: 'doc_2', name: 'SmartPLS_Data_Analysis_Results.xlsx', folderId: 'fld_1', size: '1.8 MB', type: 'xlsx', uploadDate: '2026-08-05' },
  { id: 'doc_3', name: 'Research_Paper_Chapter4_Draft.docx', folderId: 'fld_1', size: '850 KB', type: 'docx', uploadDate: '2026-08-07' },
  { id: 'doc_4', name: 'Schedule_Semester2_2026.pdf', folderId: 'fld_2', size: '1.1 MB', type: 'pdf', uploadDate: '2026-07-25' },
  { id: 'doc_5', name: 'Assignment_SupplyChain_CaseStudy.docx', folderId: 'fld_2', size: '620 KB', type: 'docx', uploadDate: '2026-07-28' },
  { id: 'doc_6', name: 'CV_DataAnalyst_Nghia.pdf', folderId: 'fld_3', size: '1.5 MB', type: 'pdf', uploadDate: '2026-08-02' },
];

export const initialReminders: Reminder[] = [
  {
    id: 'rem_1',
    title: 'Deadline Nộp Báo cáo Chương 4 cho Giảng viên',
    type: 'task',
    date: '2026-08-09',
    time: '17:00',
    repeat: 'none',
    status: 'active',
  },
  {
    id: 'rem_2',
    title: 'Thuyết trình Đề tài Nhóm Chuỗi cung ứng',
    type: 'event',
    date: '2026-08-10',
    time: '09:00',
    repeat: 'none',
    status: 'active',
  },
  {
    id: 'rem_3',
    title: 'Học Python Data Analytics 90 phút',
    type: 'study',
    date: '2026-08-08',
    time: '20:00',
    repeat: 'daily',
    status: 'active',
  },
  {
    id: 'rem_4',
    title: 'Thanh toán Hóa đơn Điện nước & Tiền phòng',
    type: 'payment',
    date: '2026-08-15',
    time: '10:00',
    repeat: 'monthly',
    status: 'active',
  },
  {
    id: 'rem_5',
    title: 'Uống Nước & Tập Giãn Cơ Sau 2 Tiếng Làm Việc',
    type: 'custom',
    date: '2026-08-08',
    time: '15:00',
    repeat: 'daily',
    status: 'active',
  },
];
