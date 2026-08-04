import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, HeartPulse, AlertOctagon, Sparkles, BookOpen, Headphones } from 'lucide-react';
import Link from 'next/link';
import { apiClient } from '../utils/api';

export default function TherapistChat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'assistant',
      message: "Hello! I am Sereni, your AI Mental Wellness companion. I'm here to offer empathetic listening, guide 4-7-8 breathing exercises, and help quiet overactive thoughts. How are you feeling right now?",
      suggested_action: "none"
    }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [isSending, setIsSending] = useState(false);
  const chatEndRef = useRef(null);

  const QUICK_PROMPTS = [
    "I am feeling overwhelmed with work deadlines.",
    "Can we do a 2-minute breathing exercise?",
    "I'm having trouble falling asleep tonight.",
    "What are some mindfulness habits for stress?"
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendTextMessage = async (textToSend) => {
    if (!textToSend.trim() || isSending) return;

    const userText = textToSend;
    setInputMsg('');
    
    const userMsgObj = { id: Date.now(), sender: 'user', message: userText };
    setMessages((prev) => [...prev, userMsgObj]);
    setIsSending(true);

    try {
      const res = await apiClient.post('/therapist/chat', { message: userText });
      setMessages((prev) => [...prev, res.data]);
    } catch (err) {
      let replyText = "I hear how much weight you're carrying. Taking a slow, soft breath together can help bring a sense of grounding.";
      let action = "breathing";
      let crisis = "normal";

      if (userText.toLowerCase().includes("kill") || userText.toLowerCase().includes("suicide")) {
        crisis = "crisis_referral";
        replyText = "🆘 If you are in distress or need immediate help, please call or text 988 (Suicide & Crisis Lifeline) or text HOME to 741741. You are not alone and help is available 24/7.";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'assistant',
          message: replyText,
          suggested_action: action,
          crisis_flag: crisis
        }
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    sendTextMessage(inputMsg);
  };

  return (
    <div className="flex flex-col h-[560px] rounded-2xl glass-panel border border-slate-800/80 overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl border border-teal-400/40 overflow-hidden shrink-0 shadow-md shadow-teal-500/20">
            <img src="/images/avatar.jpg" alt="Sereni AI Avatar" className="w-full h-full object-cover" />
          </div>
          <div>
            <h3 className="text-xs font-semibold text-slate-100 flex items-center gap-1.5">
              Sereni AI <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            </h3>
            <p className="text-[10px] text-slate-400">Empathetic Companion • Non-Medical AI</p>
          </div>
        </div>

        <span className="text-[10px] px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
          24/7 Available
        </span>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((m) => {
          const isUser = m.sender === 'user';
          const isCrisis = m.crisis_flag === 'crisis_referral';

          return (
            <div key={m.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex items-start space-x-2.5 max-w-[84%] ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                    isUser ? 'bg-indigo-600/30 text-indigo-300' : isCrisis ? 'bg-rose-500/30 text-rose-300' : 'bg-teal-600/30 text-teal-300'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : isCrisis ? <AlertOctagon className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                    isUser
                      ? 'bg-gradient-to-r from-teal-600 to-indigo-600 text-white shadow-md'
                      : isCrisis
                      ? 'bg-rose-950/80 border border-rose-500/50 text-rose-200'
                      : 'bg-slate-900/95 border border-slate-800 text-slate-200 shadow-sm'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{m.message}</p>

                  {/* Interactive Sereni Action Shortcuts */}
                  {!isUser && m.suggested_action === 'breathing' && (
                    <div className="mt-2.5 pt-2 border-t border-slate-800 flex items-center gap-2">
                      <Link href="/recommendations" className="px-3 py-1 rounded-lg bg-teal-500/20 text-teal-300 hover:bg-teal-500/30 text-[11px] font-semibold flex items-center gap-1">
                        <HeartPulse className="w-3.5 h-3.5" /> Start 4-7-8 Breathing
                      </Link>
                    </div>
                  )}

                  {!isUser && m.suggested_action === 'journal' && (
                    <div className="mt-2.5 pt-2 border-t border-slate-800 flex items-center gap-2">
                      <Link href="/journal" className="px-3 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30 text-[11px] font-semibold flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5" /> Open MindSeren Journal
                      </Link>
                    </div>
                  )}

                  {!isUser && m.suggested_action === 'meditation' && (
                    <div className="mt-2.5 pt-2 border-t border-slate-800 flex items-center gap-2">
                      <Link href="/meditation" className="px-3 py-1 rounded-lg bg-teal-500/20 text-teal-300 hover:bg-teal-500/30 text-[11px] font-semibold flex items-center gap-1">
                        <Headphones className="w-3.5 h-3.5" /> Guided Sleep Meditation
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {isSending && (
          <div className="flex items-center space-x-2 text-slate-400 text-xs italic">
            <Sparkles className="w-3.5 h-3.5 animate-spin text-teal-400" />
            <span>Sereni is typing...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompts Bar */}
      <div className="px-3 py-2 bg-slate-950/60 border-t border-slate-800/80 flex items-center gap-1.5 overflow-x-auto">
        <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold shrink-0">Prompts:</span>
        {QUICK_PROMPTS.map((promptText, idx) => (
          <button
            key={idx}
            onClick={() => sendTextMessage(promptText)}
            className="text-[10px] px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:border-teal-500/40 hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
          >
            {promptText}
          </button>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2">
        <input
          type="text"
          placeholder="Share your thoughts with Sereni..."
          value={inputMsg}
          onChange={(e) => setInputMsg(e.target.value)}
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-teal-500 text-xs"
        />
        <button
          type="submit"
          disabled={!inputMsg.trim() || isSending}
          className="p-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-white disabled:opacity-50 transition-all shadow-md"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
