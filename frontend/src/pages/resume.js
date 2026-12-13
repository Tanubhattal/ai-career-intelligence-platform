import React, { useState, useRef, useEffect } from 'react';
import {
  Upload, FileText, CheckCircle2, User, GraduationCap,
  Briefcase, Code, Award, Loader2, AlertCircle, ClipboardPaste
} from 'lucide-react';
import api from '../utils/api';

export default function ResumeAnalyzer() {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('skills');
  const [uploadStatus, setUploadStatus] = useState({ type: '', message: '' });
  const [showPasteBox, setShowPasteBox] = useState(false);
  const [pastedText, setPastedText] = useState('');
  const [resumeData, setResumeData] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    async function initResume() {
      setLoading(true);
      try {
        const storedId = typeof window !== 'undefined' ? Number(localStorage.getItem('active_resume_id')) : 0;
        const res = await api.get('/resumes/');
        const list = res.data || [];
        let active = list.find((r) => r.id === storedId) || list[0];
        if (!active) {
          const sampleRes = await api.post('/resumes/sample/1');
          active = sampleRes.data;
        }
        setResumeData(active);
        if (typeof window !== 'undefined' && active) {
          localStorage.setItem('active_resume', JSON.stringify(active));
          localStorage.setItem('active_resume_id', String(active.id));
        }
      } catch (err) {
        setUploadStatus({ type: 'error', message: 'Unable to reach backend API to load resumes.' });
      } finally {
        setLoading(false);
      }
    }
    initResume();
  }, []);

  const persistActiveResume = (data) => {
    setResumeData(data);
    if (typeof window !== 'undefined' && data) {
      localStorage.setItem('active_resume', JSON.stringify(data));
      localStorage.setItem('active_resume_id', String(data.id));
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.pdf') && !file.name.toLowerCase().endsWith('.txt')) {
      setUploadStatus({ type: 'error', message: 'Only PDF and TXT files are supported.' });
      return;
    }

    setLoading(true);
    setUploadStatus({ type: 'info', message: `Extracting and parsing ${file.name}...` });

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await api.post('/resumes/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      persistActiveResume(response.data);
      setUploadStatus({
        type: 'success',
        message: `Resume '${file.name}' parsed successfully (${response.data.parsed_skills?.length || 0} canonical skills extracted)!`
      });
    } catch (err) {
      const detail = err.response?.data?.detail || 'Failed to upload and parse resume file.';
      setUploadStatus({ type: 'error', message: detail });
    } finally {
      setLoading(false);
    }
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
        filename: 'Custom_Pasted_Resume.txt',
        text: pastedText
      });
      persistActiveResume(res.data);
      setShowPasteBox(false);
      setUploadStatus({
        type: 'success',
        message: `Parsed custom resume text (${res.data.parsed_skills?.length || 0} canonical skills extracted)!`
      });
    } catch (err) {
      setUploadStatus({ type: 'error', message: err.response?.data?.detail || 'Failed to parse resume text.' });
    } finally {
      setLoading(false);
    }
  };

  const handleSampleSelect = async (sampleId, label) => {
    setLoading(true);
    setUploadStatus({ type: '', message: '' });
    try {
      const res = await api.post(`/resumes/sample/${sampleId}`);
      persistActiveResume(res.data);
      setUploadStatus({ type: 'success', message: `Loaded Sample Profile: ${label}` });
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
          <h1 className="text-3xl font-extrabold text-white">Resume Parser & Skill Extractor</h1>
          <p className="text-slate-400 mt-1">
            PyMuPDF & pdfplumber extraction, NLP section segmentation, and canonical skill normalization
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowPasteBox(!showPasteBox)}
          className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center space-x-2 self-start"
        >
          <ClipboardPaste className="w-4 h-4 text-indigo-400" />
          <span>{showPasteBox ? 'Hide Paste Editor' : 'Or Paste Resume Text'}</span>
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
          <h3 className="text-base font-bold text-white">Paste Full Resume Text</h3>
          <textarea
            rows={7}
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            placeholder="Paste your resume sections (Summary, Skills: SQL, Excel, Power BI, Tableau, Python..., Experience, Projects, Education)"
            className="w-full p-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-mono focus:outline-none focus:border-indigo-500"
          />
          <button
            type="button"
            onClick={handlePasteSubmit}
            disabled={loading}
            className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition"
          >
            Extract & Parse Resume Text
          </button>
        </div>
      )}

      {/* Upload Zone & Sample Picker */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div
          onClick={() => fileInputRef.current?.click()}
          className="md:col-span-2 p-6 rounded-2xl bg-slate-900 border border-slate-800 border-dashed hover:border-indigo-500/60 transition cursor-pointer flex flex-col items-center justify-center text-center group"
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".pdf,.txt"
            className="hidden"
          />
          <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-3 group-hover:scale-110 transition-transform">
            <Upload className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Upload PDF or TXT Resume</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-md">
            Click here to upload your resume (10MB max). Currently active: <span className="text-indigo-300 font-semibold">{resumeData?.filename || 'Loading...'}</span>
          </p>
          <button
            type="button"
            className="mt-4 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md transition flex items-center space-x-1.5"
          >
            {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileText className="w-3.5 h-3.5" />}
            <span>Browse Computer Files</span>
          </button>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white mb-2">Demo Candidate Profiles</h3>
            <p className="text-xs text-slate-400 mb-3">Load sample profiles to test parsing & matching:</p>
            <div className="space-y-2">
              <button
                onClick={() => handleSampleSelect(1, 'Data Analyst (SQL, Power BI, Tableau, Python)')}
                disabled={loading}
                className="w-full text-left p-2.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-xs font-semibold text-white flex items-center justify-between transition"
              >
                <span>1. Data Analyst Profile</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
              </button>
              <button
                onClick={() => handleSampleSelect(2, 'Senior AI/ML Engineer')}
                disabled={loading}
                className="w-full text-left p-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-xs font-semibold text-white flex items-center justify-between transition"
              >
                <span>2. Senior AI/ML Engineer</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
              </button>
              <button
                onClick={() => handleSampleSelect(3, 'Full-Stack SaaS Developer')}
                disabled={loading}
                className="w-full text-left p-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-xs font-semibold text-white flex items-center justify-between transition"
              >
                <span>3. Full-Stack SaaS Developer</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-pink-400" />
              </button>
              <button
                onClick={() => handleSampleSelect(4, 'Data & Pipeline Engineer')}
                disabled={loading}
                className="w-full text-left p-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-xs font-semibold text-white flex items-center justify-between transition"
              >
                <span>4. Data & Pipeline Engineer</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-800 mb-6 space-x-5 overflow-x-auto pb-1">
        {[
          { id: 'skills', name: `Canonical Skills (${data.skills?.length || 0})`, icon: Code },
          { id: 'experience', name: `Experience (${data.experience?.length || 0})`, icon: Briefcase },
          { id: 'education', name: `Education (${data.education?.length || 0})`, icon: GraduationCap },
          { id: 'projects', name: `Projects (${data.projects?.length || 0})`, icon: FileText },
          { id: 'certifications', name: `Certifications (${data.certifications?.length || 0})`, icon: Award },
          { id: 'personal', name: 'Personal Info', icon: User }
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
                  <div className="flex flex-wrap gap-2.5">
                    {data.skills?.map((s) => (
                      <span key={s} className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                        ✓ {s}
                      </span>
                    ))}
                  </div>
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
          </>
        )}
      </div>
    </div>
  );
}
