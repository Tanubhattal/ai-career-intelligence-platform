import React, { useState } from 'react';
import { MessageSquare, Send, Sparkles, BookOpen, ShieldCheck, Loader2, Trash2 } from 'lucide-react';
import api from '../utils/api';

export default function CareerAssistantChat() {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hello! I am your Retrieval-Augmented Generation (RAG) Career Assistant. I retrieve live context from your uploaded resume, target job description, and Data Analytics / AI Engineering playbooks with inline source citations.',
      citations: []
    }
  ]);

  const handleSend = async (customPrompt) => {
    const textToSend = (customPrompt || question).trim();
    if (!textToSend || loading) return;

    const userMsg = { role: 'user', content: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setQuestion('');
    setLoading(true);

    try {
      let resId = 1;
      let jobId = 1;
      if (typeof window !== 'undefined') {
        resId = Number(localStorage.getItem('active_resume_id')) || 1;
        jobId = Number(localStorage.getItem('active_job_id')) || 1;
      }

      const res = await api.post('/chat/', {
        question: textToSend,
        resume_id: resId,
        job_id: jobId
      });
      const assistantMsg = {
        role: 'assistant',
        content: res.data.answer,
        citations: res.data.citations || [],
        retrieval_score: res.data.retrieval_score
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: err.response?.data?.detail || 'Unable to reach RAG assistant endpoint. Please verify the backend API is running.',
          citations: []
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setMessages([
      {
        role: 'assistant',
        content: 'Conversation cleared. Ask any question about your skills, match score, SQL/Power BI/Python interview prep, or missing gaps.',
        citations: []
      }
    ]);
  };

  const quickPrompts = [
    'What skills am I missing for this job?',
    'Why is my score at this level and how can I improve it?',
    'How should I prepare for a Data Analyst SQL & Power BI interview?',
    'Which projects from my resume are most relevant?'
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col h-[calc(100vh-140px)]">
      <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center space-x-2">
            <MessageSquare className="w-6 h-6 text-indigo-400" />
            <span>RAG Career Assistant</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Grounded vector context retrieval with inline citations & prompt injection protection
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Prompt Guardrails Active</span>
          </div>
          <button
            onClick={handleClear}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
            title="Clear Chat"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-2 mb-4">
        {quickPrompts.map((qp) => (
          <button
            key={qp}
            onClick={() => handleSend(qp)}
            disabled={loading}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-slate-900 border border-slate-800 hover:border-indigo-500/60 text-slate-300 hover:text-white transition"
          >
            <Sparkles className="w-3 h-3 inline mr-1.5 text-indigo-400" />
            {qp}
          </button>
        ))}
      </div>

      {/* Chat Messages Area */}
      <div className="flex-grow overflow-y-auto space-y-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 mb-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-sm'
                  : 'bg-slate-800 text-slate-200 rounded-bl-sm border border-slate-700'
              }`}
            >
              {msg.content}
            </div>

            {msg.role === 'assistant' && msg.citations && msg.citations.length > 0 && (
              <div className="mt-2 max-w-[85%] space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1">
                  <BookOpen className="w-3 h-3 text-indigo-400" />
                  <span>Retrieved Knowledge Citations (Avg Cosine Score: {msg.retrieval_score})</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {msg.citations.map((cit, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400">
                      <span className="font-semibold text-indigo-400">{cit.source_title}</span> ({cit.relevance_score}): "{cit.chunk_snippet}"
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
            <span>Retrieving context chunks & synthesizing grounded answer...</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex space-x-2"
      >
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask about your Data Analyst skills, match score, or interview prep..."
          className="flex-grow px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition flex items-center space-x-2"
        >
          <Send className="w-4 h-4" />
          <span>Ask</span>
        </button>
      </form>
    </div>
  );
}
