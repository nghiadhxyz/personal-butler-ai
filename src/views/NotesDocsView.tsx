import React, { useState } from 'react';
import { useButler } from '../context/ButlerContext';
import { Note, DocumentItem } from '../types';
import {
  FileText, Folder, Plus, Search, Tag, Pin, Trash2, Edit3,
  ExternalLink, Download, FileCode, BookOpen, Sparkles, X
} from 'lucide-react';

interface Props {
  initialTab?: 'notes' | 'documents';
}

export const NotesDocsView: React.FC<Props> = ({ initialTab = 'notes' }) => {
  const { notes, addNote, updateNote, deleteNote, togglePinNote, documents, addDocument, deleteDocument } = useButler();

  const [activeTab, setActiveTab] = useState<'notes' | 'documents'>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');

  // Note Modal State
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  // Form states for Note
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteCategory, setNoteCategory] = useState('Research');

  // Document Modal State
  const [showDocModal, setShowDocModal] = useState(false);
  const [docName, setDocName] = useState('');
  const [docCategory, setDocCategory] = useState('Luận Văn');
  const [docType, setDocType] = useState('pdf');

  const openNewNote = () => {
    setEditingNote(null);
    setNoteTitle('');
    setNoteContent('');
    setNoteCategory('Research');
    setShowNoteModal(true);
  };

  const openEditNote = (n: Note) => {
    setEditingNote(n);
    setNoteTitle(n.title);
    setNoteContent(n.content);
    setNoteCategory(n.category);
    setShowNoteModal(true);
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim()) return;

    if (editingNote) {
      updateNote(editingNote.id, {
        title: noteTitle,
        content: noteContent,
        category: noteCategory,
        updatedAt: new Date().toISOString().split('T')[0],
      });
    } else {
      addNote({
        title: noteTitle,
        content: noteContent,
        category: noteCategory,
        tags: [noteCategory],
        isPinned: false,
        updatedAt: new Date().toISOString().split('T')[0],
      });
    }
    setShowNoteModal(false);
  };

  const handleSaveDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim()) return;
    addDocument({
      title: docName,
      category: docCategory,
      type: docType,
      size: '1.2 MB',
      uploadDate: new Date().toISOString().split('T')[0],
      url: '#',
    });
    setShowDocModal(false);
  };

  const filteredNotes = notes.filter(n =>
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredDocs = documents.filter(d =>
    d.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            {activeTab === 'notes' ? (
              <FileText className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            ) : (
              <Folder className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            )}
            <span>Quản Lý Knowledge &amp; Tài Liệu</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Lưu trữ ghi chú nghiên cứu, tổng hợp tài liệu học tập và dữ liệu quan trọng.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex items-center border border-slate-200 dark:border-slate-700 text-xs">
            <button
              onClick={() => setActiveTab('notes')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${activeTab === 'notes' ? 'bg-white dark:bg-slate-900 text-amber-600 shadow-xs' : 'text-slate-500'}`}
            >
              Ghi Chú ({notes.length})
            </button>
            <button
              onClick={() => setActiveTab('documents')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${activeTab === 'documents' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-xs' : 'text-slate-500'}`}
            >
              Tài Liệu File ({documents.length})
            </button>
          </div>

          {activeTab === 'notes' ? (
            <button
              onClick={openNewNote}
              className="flex items-center space-x-1.5 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Ghi Chú Mới</span>
            </button>
          ) : (
            <button
              onClick={() => setShowDocModal(true)}
              className="flex items-center space-x-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm Tài Liệu</span>
            </button>
          )}
        </div>
      </div>

      {/* Search Input */}
      <div className="relative w-full max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={activeTab === 'notes' ? 'Tìm tiêu đề, nội dung ghi chú...' : 'Tìm tên file tài liệu...'}
          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:border-amber-500"
        />
      </div>

      {/* TAB 1: NOTES GRID */}
      {activeTab === 'notes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredNotes.map(n => (
            <div
              key={n.id}
              className={`p-5 rounded-3xl bg-white dark:bg-slate-900 border transition-all space-y-3 flex flex-col justify-between ${n.isPinned ? 'border-amber-300 dark:border-amber-800 shadow-md ring-1 ring-amber-400/30' : 'border-slate-200/80 dark:border-slate-800 shadow-sm'}`}
            >
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                    {n.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    <button onClick={() => togglePinNote(n.id)} className={`p-1 ${n.isPinned ? 'text-amber-500' : 'text-slate-300'}`}>
                      <Pin className="w-4 h-4" />
                    </button>
                    <button onClick={() => openEditNote(n)} className="p-1 text-slate-400 hover:text-amber-600">
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => deleteNote(n.id)} className="p-1 text-slate-400 hover:text-rose-600">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{n.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 whitespace-pre-wrap line-clamp-4 leading-relaxed">
                  {n.content}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-[10px] text-slate-400">
                <span>Cập nhật: {n.updatedAt}</span>
                <span className="font-medium">Markdown Ready</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: DOCUMENTS GRID */}
      {activeTab === 'documents' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
          {filteredDocs.map(d => (
            <div key={d.id} className="p-4 flex items-center justify-between text-xs hover:bg-slate-50 dark:hover:bg-slate-800/40">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-2xl bg-blue-50 dark:bg-blue-950 text-blue-600">
                  <Folder className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">{d.title}</p>
                  <p className="text-[11px] text-slate-400">Danh mục: {d.category} • Kích thước: {d.size} • Tải lên: {d.uploadDate}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => alert(`Đang tải file ${d.title}...`)}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải File</span>
                </button>
                <button onClick={() => deleteDocument(d.id)} className="p-1.5 text-slate-400 hover:text-rose-600">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* NOTE MODAL */}
      {showNoteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              {editingNote ? 'Chỉnh Sửa Ghi Chú' : 'Tạo Ghi Chú Mới'}
            </h3>
            <form onSubmit={handleSaveNote} className="space-y-3 text-xs">
              <input
                type="text"
                required
                value={noteTitle}
                onChange={e => setNoteTitle(e.target.value)}
                placeholder="Tiêu đề ghi chú (*)"
                className="w-full p-2.5 rounded-xl border text-slate-900 dark:text-white font-semibold"
              />
              <textarea
                rows={6}
                value={noteContent}
                onChange={e => setNoteContent(e.target.value)}
                placeholder="Nội dung ghi chú..."
                className="w-full p-3 rounded-xl border text-slate-900 dark:text-white"
              />
              <div className="flex justify-end space-x-2 pt-2">
                <button type="button" onClick={() => setShowNoteModal(false)} className="px-4 py-2 bg-slate-100 rounded-xl">Hủy</button>
                <button type="submit" className="px-4 py-2 bg-amber-600 text-white rounded-xl font-semibold">Lưu Ghi Chú</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DOCUMENT MODAL */}
      {showDocModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Thêm File Tài Liệu</h3>
            <form onSubmit={handleSaveDoc} className="space-y-3 text-xs">
              <input
                type="text"
                required
                value={docName}
                onChange={e => setDocName(e.target.value)}
                placeholder="Tên tài liệu (*)"
                className="w-full p-2.5 rounded-xl border"
              />
              <select value={docCategory} onChange={e => setDocCategory(e.target.value)} className="w-full p-2.5 rounded-xl border">
                <option value="Luận Văn">Luận Văn / Báo Cáo</option>
                <option value="Sách / Ebook">Sách / Ebook</option>
                <option value="Slide">Slide Thuyết Trình</option>
                <option value="Data">Tập Dữ Liệu Data</option>
              </select>
              <div className="flex justify-end space-x-2 pt-2">
                <button type="button" onClick={() => setShowDocModal(false)} className="px-4 py-2 bg-slate-100 rounded-xl">Hủy</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-xl font-semibold">Thêm File</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
