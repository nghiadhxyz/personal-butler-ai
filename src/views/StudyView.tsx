import React, { useState } from 'react';
import { useButler } from '../context/ButlerContext';
import { Subject, Assignment, StudySession } from '../types';
import {
  GraduationCap, BookOpen, Clock, Plus, CheckCircle2, Circle,
  MapPin, User, Award, Calendar, BarChart3, Trash2, Edit3, X
} from 'lucide-react';

export const StudyView: React.FC = () => {
  const {
    subjects, addSubject, updateSubject, deleteSubject,
    assignments, addAssignment, updateAssignment, deleteAssignment,
    studySessions, addStudySession
  } = useButler();

  const [activeTab, setActiveTab] = useState<'subjects' | 'assignments' | 'sessions'>('subjects');

  // Modal State
  const [showSubjectModal, setShowSubjectModal] = useState(false);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [showSessionModal, setShowSessionModal] = useState(false);

  // Form states for Subject
  const [subjName, setSubjName] = useState('');
  const [lecturer, setLecturer] = useState('');
  const [credits, setCredits] = useState(3);
  const [schedule, setSchedule] = useState('');
  const [room, setRoom] = useState('');

  // Form states for Assignment
  const [asgName, setAsgName] = useState('');
  const [selectedSubjId, setSelectedSubjId] = useState(subjects[0]?.id || '');
  const [asgDeadline, setAsgDeadline] = useState(new Date().toISOString().split('T')[0]);

  // Form states for Session
  const [sessionMinutes, setSessionMinutes] = useState(90);

  const handleSaveSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjName.trim()) return;
    addSubject({
      name: subjName,
      lecturer,
      credits,
      schedule,
      room,
      color: '#3b82f6',
    });
    setShowSubjectModal(false);
  };

  const handleSaveAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!asgName.trim()) return;
    const subj = subjects.find(s => s.id === selectedSubjId);
    addAssignment({
      name: asgName,
      subjectId: selectedSubjId,
      subjectName: subj?.name || 'Môn học',
      deadline: asgDeadline,
      priority: 'high',
      status: 'pending',
    });
    setShowAssignmentModal(false);
  };

  const handleSaveSession = (e: React.FormEvent) => {
    e.preventDefault();
    const subj = subjects.find(s => s.id === selectedSubjId);
    addStudySession({
      subjectId: selectedSubjId,
      subjectName: subj?.name || 'Môn học',
      durationMinutes: Number(sessionMinutes),
      date: new Date().toISOString().split('T')[0],
      notes: 'Thực hành bài tập & ghi chú bài giảng',
    });
    setShowSessionModal(false);
  };

  const totalCompletedAssignments = assignments.filter(a => a.status === 'graded' || a.status === 'submitted').length;

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <GraduationCap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span>Quản Lý Học Tập (Study Management)</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Theo dõi môn học, thời khóa biểu, bài tập lớn (assignments) và thời gian tự học.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex items-center border text-xs">
            <button
              onClick={() => setActiveTab('subjects')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${activeTab === 'subjects' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-500'}`}
            >
              Môn Học ({subjects.length})
            </button>
            <button
              onClick={() => setActiveTab('assignments')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${activeTab === 'assignments' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-500'}`}
            >
              Bài Tập ({assignments.length})
            </button>
            <button
              onClick={() => setActiveTab('sessions')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${activeTab === 'sessions' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-500'}`}
            >
              Nhật Ký Học
            </button>
          </div>
        </div>
      </div>

      {/* STATS OVERVIEW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Tổng Số Môn Học</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white">{subjects.length} Môn</p>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Tiến Độ Assignments</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white">
              {totalCompletedAssignments} / {assignments.length} Hoàn tất
            </p>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-purple-50 dark:bg-purple-950 text-purple-600">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Thời Gian Tự Học Đã Ghi</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white">
              {studySessions.reduce((sum, s) => sum + s.durationMinutes, 180)} Phút
            </p>
          </div>
        </div>
      </div>

      {/* TAB 1: SUBJECTS */}
      {activeTab === 'subjects' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Danh Sách Môn Học</h3>
            <button
              onClick={() => setShowSubjectModal(true)}
              className="flex items-center space-x-1.5 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm Môn Học</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subjects.map(s => (
              <div key={s.id} className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-base text-slate-900 dark:text-white">{s.name}</h4>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">👨‍🏫 {s.lecturer}</p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                    {s.credits} Tín chỉ
                  </span>
                </div>

                <div className="space-y-1 text-xs text-slate-500">
                  <p>📅 Lịch học: <strong className="text-slate-800 dark:text-slate-200">{s.schedule}</strong></p>
                  <p>📍 Phòng: <strong className="text-slate-800 dark:text-slate-200">{s.room}</strong></p>
                </div>

                {s.notes && (
                  <p className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300 italic border border-slate-100 dark:border-slate-800">
                    "{s.notes}"
                  </p>
                )}

                <div className="pt-2 flex justify-end">
                  <button onClick={() => deleteSubject(s.id)} className="p-1 text-slate-400 hover:text-rose-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: ASSIGNMENTS */}
      {activeTab === 'assignments' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Bảng Bài Tập &amp; Báo Cáo</h3>
            <button
              onClick={() => setShowAssignmentModal(true)}
              className="flex items-center space-x-1.5 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm Assignment</span>
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
            {assignments.map(a => (
              <div key={a.id} className="p-4 flex items-center justify-between text-xs hover:bg-slate-50 dark:hover:bg-slate-800/40">
                <div className="space-y-1">
                  <p className="font-bold text-slate-900 dark:text-white text-sm">{a.name}</p>
                  <p className="text-slate-400">Môn: {a.subjectName} • Deadline: {a.deadline}</p>
                </div>

                <div className="flex items-center space-x-3">
                  {a.score !== undefined ? (
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 text-sm bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-xl">
                      Điểm: {a.score}
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-700">
                      {a.status}
                    </span>
                  )}
                  <button onClick={() => deleteAssignment(a.id)} className="p-1 text-slate-400 hover:text-rose-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: STUDY SESSIONS */}
      {activeTab === 'sessions' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Nhật Ký Tự Học</h3>
            <button
              onClick={() => setShowSessionModal(true)}
              className="flex items-center space-x-1.5 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Ghi Học Tự Học</span>
            </button>
          </div>

          <div className="space-y-3">
            {studySessions.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-6">Chưa ghi nhận phiên tự học mới nào.</p>
            ) : (
              studySessions.map(s => (
                <div key={s.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">{s.subjectName}</p>
                    <p className="text-slate-400">{s.date} • {s.notes}</p>
                  </div>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-3 py-1 rounded-xl">
                    ⏱️ {s.durationMinutes} phút
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* SUBJECT MODAL */}
      {showSubjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Thêm Môn Học Mới</h3>
            <form onSubmit={handleSaveSubject} className="space-y-3 text-xs">
              <input type="text" required value={subjName} onChange={e => setSubjName(e.target.value)} placeholder="Tên môn học (*)" className="w-full p-2.5 rounded-xl border" />
              <input type="text" value={lecturer} onChange={e => setLecturer(e.target.value)} placeholder="Giảng viên" className="w-full p-2.5 rounded-xl border" />
              <div className="grid grid-cols-2 gap-2">
                <input type="text" value={schedule} onChange={e => setSchedule(e.target.value)} placeholder="Thứ 2, 08:00-11:30" className="w-full p-2.5 rounded-xl border" />
                <input type="text" value={room} onChange={e => setRoom(e.target.value)} placeholder="Phòng A2-302" className="w-full p-2.5 rounded-xl border" />
              </div>
              <div className="flex justify-end space-x-2 pt-2">
                <button type="button" onClick={() => setShowSubjectModal(false)} className="px-4 py-2 bg-slate-100 rounded-xl">Hủy</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-xl">Lưu Môn Học</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ASSIGNMENT MODAL */}
      {showAssignmentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Thêm Assignment Mới</h3>
            <form onSubmit={handleSaveAssignment} className="space-y-3 text-xs">
              <input type="text" required value={asgName} onChange={e => setAsgName(e.target.value)} placeholder="Tên bài tập (*)" className="w-full p-2.5 rounded-xl border" />
              <select value={selectedSubjId} onChange={e => setSelectedSubjId(e.target.value)} className="w-full p-2.5 rounded-xl border">
                {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              <input type="date" value={asgDeadline} onChange={e => setAsgDeadline(e.target.value)} className="w-full p-2.5 rounded-xl border" />
              <div className="flex justify-end space-x-2 pt-2">
                <button type="button" onClick={() => setShowAssignmentModal(false)} className="px-4 py-2 bg-slate-100 rounded-xl">Hủy</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-xl">Lưu Assignment</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SESSION MODAL */}
      {showSessionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Ghi Nhận Thời Gian Tự Học</h3>
            <form onSubmit={handleSaveSession} className="space-y-3 text-xs">
              <select value={selectedSubjId} onChange={e => setSelectedSubjId(e.target.value)} className="w-full p-2.5 rounded-xl border">
                {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              <input type="number" value={sessionMinutes} onChange={e => setSessionMinutes(Number(e.target.value))} placeholder="Số phút học (ví dụ: 90)" className="w-full p-2.5 rounded-xl border" />
              <div className="flex justify-end space-x-2 pt-2">
                <button type="button" onClick={() => setShowSessionModal(false)} className="px-4 py-2 bg-slate-100 rounded-xl">Hủy</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-xl">Ghi Nhận</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
