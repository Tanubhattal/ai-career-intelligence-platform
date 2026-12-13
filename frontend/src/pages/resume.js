import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  Upload, FileText, CheckCircle2, User, GraduationCap,
  Briefcase, Code, Award, Loader2, AlertCircle, ClipboardPaste,
  Trash2, ArrowRight, Eye
} from 'lucide-react';
import api from '../utils/api';

export default function ResumeAnalyzer() {
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [activeTab, setActiveTab] = useState('skills');
  const [uploadStatus, setUploadStatus] = useState({ type: '', message: '' });
  const [showPasteBox, setShowPasteBox] = useState(false);
  const [pastedText, setPastedText] = useState('');
  const [resumesList, setResumesList] = useState([]);
  const [resumeData, setResumeData] = useState(null);
  const fileInputRef = useRef(null);

  const persistActiveResume = (data) => {
    setResumeData(data);
    if (typeof window !== 'undefined' && data) {
      localStorage.setItem('active_resume', JSON.stringify(data));
      localStorage.setItem('active_resume_id', String(data.id));
    }
  };

  const refreshResumes = async (preferredId = null) => {
    const res = await api.get('/resumes/');
    const list = res.data || [];
    setResumesList(list);
    const storedId = preferredId || (typeof window !== 'undefined' ? Number(localStorage.getItem('active_resume_id')) : 0);
    let active = list.find((r) => r.id === storedId) || list[0];
    if (!active) {
      const sampleRes = await api.post('/resumes/sample/1');
      active = sampleRes.data;
      setResumesList([active]);
    }
    persistActiveResume(active);
  };

  useEffect(() => {
    async function initResume() {
      setLoading(true);
      try {
        await refreshResumes();
      } catch (err) {
        setUploadStatus({ type: 'error', message: 'Unable to reach backend API to load resumes.' });
      } finally {
        setLoading(false);
      }
    }
    initResume();
  }, []);

  const processFile = async (file) => {
    if (!file) return;
    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.pdf') && !lower.endsWith('.docx') && !lower.endsWith('.txt')) {
      setUploadStatus({ type: 'error', message: 'Only PDF, DOCX, and TXT files are supported.' });
      return;
    }

    setLoading(true);
    setUploadStatus({ type: 'info', message: `Extracting and parsing '${file.name}'...` });

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await api.post('/resumes/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      await refreshResumes(response.data.id);
      setUploadStatus({
        type: 'success',
        message: `Your resume '${file.name}' was parsed! Extracted ${response.data.parsed_skills?.length || 0} skills and indexed into RAG.`
      });
    } catch (err) {
      const detail = err.response?.data?.detail || 'Failed to upload and parse resume file.';
      setUploadStatus({ type: 'error', message: detail });
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0];
    await processFile(file);
    event.target.value = '';
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    const file = e.dataTransfer?.files?.[0];
    await processFile(file);
  };

  const handlePasteSubmit = async () => {
    if (!pastedText || pastedText.trim().length < 20) {
      setUploadStatus({ type: 'error', message: 'Please paste at least 20 characters of resume text.' });
      return;
    }
    setLoading(true);
    setUploadStatus({ type: 'info', message: 'Parsing pasted resume text...' });
    try {
      const res = await api.post('/resumes/parse-text', {
        filename: 'My_Resume_Pasted.txt',
        text: pastedText
      });
      await refreshResumes(res.data.id);
      setShowPasteBox(false);
      setUploadStatus({
        type: 'success',
        message: `Parsed your pasted resume (${res.data.parsed_skills?.length || 0} canonical skills extracted)!`
      });
    } catch (err) {
      setUploadStatus({ type: 'error', message: err.response?.data?.detail || 'Failed to parse resume text.' });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteResume = async (id) => {
    try {
      await api.delete(`/resumes/${id}`);
      await refreshResumes();
      setUploadStatus({ type: 'info', message: `Deleted resume #${id}.` });
    } catch (err) {
      setUploadStatus({ type: 'error', message: 'Failed to delete resume.' });
    }
  };

  const handleSampleSelect = async (sampleId, label) => {
    setLoading(true);
    setUploadStatus({ type: '', message: '' });
    try {
      const res = await api.post(`/resumes/sample/${sampleId}`);
      await refreshResumes(res.data.id);
      setUploadStatus({ type: 'success', message: `Loaded Demo Profile: ${label}` });
    } catch (err) {
      setUploadStatus({ type: 'error', message: err.response?.data?.detail || 'Failed to load sample resume.' });
    } finally {
      setLoading(false);
    }
  };

  const data = resumeData?.structured_data || {};
  const categorized = data.categorized_skills || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Upload & Parse Your Resume</h1>
          <p className="text-slate-400 mt-1">
            Drop any PDF, DOCX, or TXT resume (or paste text) — the entire platform automatically analyzes your profile
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowPasteBox(!showPasteBox)}
          className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center space-x-2 self-start"
        >
          <ClipboardPaste className="w-4 h-4 text-indigo-400" />
          <span>{showPasteBox ? 'Hide Paste Editor' : 'Paste Resume Text Instead'}</span>
        </button>
      </div>

      {uploadStatus.message && (
        <div className={`mb-6 p-4 rounded-xl text-xs font-semibold flex items-center space-x-2 border ${
          uploadStatus.type === 'error' ? 'bg-red-500/10 border-red-500/30 text-red-300' :
          uploadStatus.type === 'info' ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300' :
          'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
        }`}>
          {uploadStatus.type === 'error' ? <AlertCircle className="w-4 h-4 text-red-400" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
          <span>{uploadStatus.message}</span>
        </div>
      )}

      {showPasteBox && (
        <div className="mb-8 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white">Paste Your Complete Resume Text</h3>
          <textarea
            rows={8}
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            placeholder="Paste your resume (Name, Summary, Skills, Experience, Projects, Education, Certifications)..."
            className="w-full p-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-mono focus:outline-none focus:border-indigo-500"
          />
          <button
            type="button"
            onClick={handlePasteSubmit}
            disabled={loading}
            className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition"
          >
            Extract & Use My Resume
          </button>
        </div>
      )}

      {/* Drag & Drop Upload Zone + Saved Resumes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`lg:col-span-2 p-8 rounded-2xl bg-slate-900 border-2 border-dashed transition cursor-pointer flex flex-col items-center justify-center text-center group ${
            dragging ? 'border-indigo-400 bg-indigo-500/10' : 'border-slate-700 hover:border-indigo-500/60'
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".pdf,.docx,.txt"
            className="hidden"
          />
          <div className="w-14 h-14 rounded-full bg-indigo-500/15 flex items-center justify-center text-indigo-400 mb-3 group-hover:scale-110 transition-transform">
            <Upload className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-white">Drag & Drop or Upload Your Resume</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-md">
            Supports <strong className="text-slate-200">PDF, DOCX, and TXT</strong> files (up to 10MB).
          </p>
          <button
            type="button"
            className="mt-4 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md transition flex items-center space-x-1.5"
          >
            {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileText className="w-3.5 h-3.5" />}
            <span>Choose Resume File</span>
          </button>
        </div>

        {/* Uploaded Resumes Switcher + Demo Profiles */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
              Your Saved Resumes ({resumesList.length})
            </h3>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {resumesList.map((r) => {
                const isSelected = r.id === resumeData?.id;
                return (
                  <div
                    key={r.id}
                    className={`p-2.5 rounded-lg border text-xs flex items-center justify-between transition ${
                      isSelected
                        ? 'bg-indigo-500/15 border-indigo-500/40 text-white'
                        : 'bg-slate-800/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => persistActiveResume(r)}
                      className="text-left flex-1 truncate font-semibold"
                    >
                      #{r.id} {r.filename} ({r.parsed_skills?.length || 0} skills)
                    </button>
                    {resumesList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteResume(r.id)}
                        className="ml-2 text-slate-500 hover:text-red-400"
                        title="Delete resume"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800">
            <p className="text-[11px] font-semibold text-slate-400 mb-2">Or test with a Demo Profile:</p>
            <div className="grid grid-cols-2 gap-1.5">
              <button onClick={() => handleSampleSelect(1, 'Data Analyst')} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-indigo-300">
                Data Analyst
              </button>
              <button onClick={() => handleSampleSelect(2, 'AI/ML Engineer')} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-purple-300">
                AI/ML Eng
              </button>
              <button onClick={() => handleSampleSelect(3, 'Full-Stack Dev')} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-pink-300">
                Full-Stack
              </button>
              <button onClick={() => handleSampleSelect(4, 'Data Engineer')} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-emerald-300">
                Data Eng
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Next Step Workflow Actions for Active Resume */}
      {resumeData && (
        <div className="mb-6 p-4 rounded-2xl bg-slate-900/80 border border-indigo-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-xs text-slate-300">
            Active Resume: <span className="font-bold text-white">{resumeData.filename}</span> — ready to run across all tools:
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/job" className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white flex items-center space-x-1">
              <span>1. Set Target Job</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
            <Link href="/match" className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white flex items-center space-x-1">
              <span>2. View Match Score</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
            <Link href="/skills" className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-emerald-300">
              3. Skill Gaps
            </Link>
            <Link href="/improvement" className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-amber-300">
              4. Improve Bullets
            </Link>
            <Link href="/chat" className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-purple-300">
              5. Ask AI Chat
            </Link>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-800 mb-6 space-x-5 overflow-x-auto pb-1">
        {[
          { id: 'skills', name: `Skills (${data.skills?.length || 0})`, icon: Code },
          { id: 'experience', name: `Experience (${data.experience?.length || 0})`, icon: Briefcase },
          { id: 'education', name: `Education (${data.education?.length || 0})`, icon: GraduationCap },
          { id: 'projects', name: `Projects (${data.projects?.length || 0})`, icon: FileText },
          { id: 'certifications', name: `Certifications (${data.certifications?.length || 0})`, icon: Award },
          { id: 'personal', name: 'Personal Info', icon: User },
          { id: 'raw', name: 'Extracted Text', icon: Eye }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 pb-3 text-sm font-semibold border-b-2 transition whitespace-nowrap ${
                isActive ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 min-h-[300px]">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-3 text-slate-400 text-sm">
            <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
            <span>Parsing sections & extracting canonical skill taxonomy...</span>
          </div>
        ) : (
          <>
            {activeTab === 'skills' && (
              <div className="space-y-5">
                <h3 className="text-lg font-bold text-white">
                  Extracted & Normalized Skills ({data.skills?.length || 0})
                </h3>
                {Object.keys(categorized).length > 0 ? (
                  Object.entries(categorized).map(([cat, list]) => (
                    <div key={cat} className="p-4 rounded-xl bg-slate-800/40 border border-slate-800">
                      <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2.5">{cat}</div>
                      <div className="flex flex-wrap gap-2">
                        {list.map((s) => (
                          <span key={s} className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                            ✓ {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400">No canonical skills extracted from this text.</p>
                )}
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="space-y-4">
                {data.experience?.length ? data.experience.map((exp, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                    <div className="flex justify-between items-start">
                      <h4 className="text-base font-bold text-white">{exp.role}</h4>
                      <span className="text-xs text-indigo-400 font-semibold">{exp.duration}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{exp.company} • {exp.location}</p>
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                      {exp.highlights?.map((h, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-indigo-400">•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )) : <p className="text-xs text-slate-400">No work experience entries detected.</p>}
              </div>
            )}

            {activeTab === 'education' && (
              <div className="space-y-4">
                {data.education?.length ? data.education.map((edu, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                    <h4 className="text-base font-bold text-white">{edu.degree}</h4>
                    <p className="text-xs text-slate-400 mt-1">{edu.institution} • {edu.dates} • CGPA / Score: {edu.cgpa}</p>
                  </div>
                )) : <p className="text-xs text-slate-400">No education entries detected.</p>}
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-4">
                {data.projects?.length ? data.projects.map((proj, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                    <h4 className="text-base font-bold text-white">{proj.title}</h4>
                    <p className="text-xs text-slate-300 mt-1">{proj.description}</p>
                    {proj.highlights?.length > 0 && (
                      <ul className="mt-2 space-y-1 text-xs text-slate-400">
                        {proj.highlights.map((h, hIdx) => (
                          <li key={hIdx}>• {h}</li>
                        ))}
                      </ul>
                    )}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {proj.technologies?.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-700 text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )) : <p className="text-xs text-slate-400">No project entries detected.</p>}
              </div>
            )}

            {activeTab === 'certifications' && (
              <div className="space-y-2.5">
                {data.certifications?.length ? data.certifications.map((c, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/50 text-xs text-slate-200 flex items-center space-x-2">
                    <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{c}</span>
                  </div>
                )) : <p className="text-xs text-slate-400">No certifications listed in resume.</p>}
              </div>
            )}

            {activeTab === 'personal' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div><span className="text-slate-400">Full Name:</span> <span className="text-white font-semibold ml-2">{data.personal_info?.name}</span></div>
                <div><span className="text-slate-400">Email:</span> <span className="text-white font-semibold ml-2">{data.personal_info?.email || 'N/A'}</span></div>
                <div><span className="text-slate-400">Phone:</span> <span className="text-white font-semibold ml-2">{data.personal_info?.phone || 'N/A'}</span></div>
                <div><span className="text-slate-400">Location:</span> <span className="text-white font-semibold ml-2">{data.personal_info?.location || 'N/A'}</span></div>
                <div><span className="text-slate-400">LinkedIn:</span> <span className="text-indigo-400 font-semibold ml-2">{data.personal_info?.linkedin || 'N/A'}</span></div>
                <div><span className="text-slate-400">GitHub:</span> <span className="text-indigo-400 font-semibold ml-2">{data.personal_info?.github || 'N/A'}</span></div>
              </div>
            )}

            {activeTab === 'raw' && (
              <div>
                <p className="text-xs text-slate-400 mb-2">
                  Extracted & sanitized text ({data.raw_text_length || 0} characters):
                </p>
                <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono whitespace-pre-wrap max-h-96 overflow-y-auto">
                  {data.raw_text_preview || 'Raw text preview unavailable for this record.'}
                </pre>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
