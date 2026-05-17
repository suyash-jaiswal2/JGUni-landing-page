'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Minimize2 } from 'lucide-react';

const FAQ_RESPONSES = {
  admission: 'Admissions for 2025–26 are open! Apply online at our portal. Key deadlines: UG closes March 31, PG closes April 30. Required: 10+2 marksheets, entrance scores, and ID proof.',
  fee: 'Tuition fees vary by program: B.Tech ₹1.2L/year, MBA ₹1.8L/year, MBBS ₹4.5L/year. Merit scholarships can cover up to 100% of tuition.',
  placement: 'Our placement rate is 94%! Average package ₹8.5 LPA, highest ₹52 LPA. Top recruiters include Google, Amazon, TCS, Infosys, Deloitte and 300+ more companies.',
  hostel: 'We have separate hostels for boys and girls with 24/7 security, high-speed Wi-Fi, cafeteria, gym, and recreation rooms. Monthly fees from ₹6,000.',
  scholarship: 'Scholarships available for JEE/NEET rank holders, economically weaker sections, sports achievers, and first-generation learners. Apply during admissions.',
  course: 'We offer 100+ programs across Engineering, Medical, Management, Law, Sciences, Arts, Architecture, and more. Use our Program Finder to explore by interest.',
  campus: 'Our campus spans 120 acres with smart classrooms, research labs, sports complex, medical centre, food courts, and a dedicated startup incubator.',
  contact: 'Admissions: +91-98765-43210 | Email: admissions@jguni.in | Visit: Bahadurgarh, Haryana 124507',
};

function getResponse(message) {
  const m = message.toLowerCase();
  if (m.includes('admission') || m.includes('apply') || m.includes('enroll')) return FAQ_RESPONSES.admission;
  if (m.includes('fee') || m.includes('cost') || m.includes('tuition') || m.includes('price')) return FAQ_RESPONSES.fee;
  if (m.includes('placement') || m.includes('job') || m.includes('salary') || m.includes('package')) return FAQ_RESPONSES.placement;
  if (m.includes('hostel') || m.includes('dorm') || m.includes('accomod')) return FAQ_RESPONSES.hostel;
  if (m.includes('scholarship') || m.includes('financial') || m.includes('aid')) return FAQ_RESPONSES.scholarship;
  if (m.includes('course') || m.includes('program') || m.includes('degree') || m.includes('branch')) return FAQ_RESPONSES.course;
  if (m.includes('campus') || m.includes('facility') || m.includes('lab')) return FAQ_RESPONSES.campus;
  if (m.includes('contact') || m.includes('phone') || m.includes('email') || m.includes('address')) return FAQ_RESPONSES.contact;
  return "I'm here to help with any questions about JG University! You can ask me about admissions, fees, placements, hostels, scholarships, courses, campus facilities, and more. What would you like to know? 😊";
}

const QUICK = ['Admission process', 'Fee structure', 'Placement stats', 'Hostel info', 'Scholarships'];

export default function AIGuide() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! 👋 I\'m the JGU AI Campus Guide. Ask me anything about admissions, programs, placements, or campus life!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const send = async (text) => {
    const msg = (text || input).trim();
    if (!msg) return;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: msg }]);
    setLoading(true);

    // Simulate a short delay for realism
    await new Promise((r) => setTimeout(r, 700));
    const reply = getResponse(msg);
    setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    setLoading(false);
  };

  return (
    <>
      {/* Floating trigger button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full gradient-bg text-white shadow-xl shadow-orange-500/30 flex items-center justify-center"
          >
            <Bot className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="fixed bottom-6 right-6 z-50 w-80 sm:w-96 h-[520px] rounded-2xl shadow-2xl overflow-hidden flex flex-col bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800"
          >
            {/* Header */}
            <div className="gradient-bg p-4 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-heading font-bold text-white text-sm">JGU AI Guide</div>
                  <div className="text-white/70 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse" />
                    Always online
                  </div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white transition-colors p-1">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'gradient-bg text-white rounded-br-none'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-none'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 dark:bg-gray-800 px-4 py-3 rounded-2xl rounded-bl-none flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="w-2 h-2 rounded-full bg-orange-400 animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick replies */}
            {messages.length === 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="text-xs px-3 py-1.5 rounded-full border border-orange-200 dark:border-orange-900 text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/30 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-gray-100 dark:border-gray-800 flex gap-2 flex-shrink-0">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Ask anything..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-600 outline-none focus:border-orange-400 dark:focus:border-orange-600 transition-colors"
              />
              <button
                onClick={() => send()}
                disabled={!input.trim() || loading}
                className="w-10 h-10 rounded-xl gradient-bg text-white flex items-center justify-center disabled:opacity-40 hover:opacity-90 transition-all hover:scale-105"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}