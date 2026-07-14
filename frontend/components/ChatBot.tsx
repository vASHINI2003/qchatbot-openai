'use client';
import React, { useState, useRef, useEffect } from 'react';

export default function ChatBot({ onCodeGenerated }: { onCodeGenerated: (code: string) => void }) {
  const [messages, setMessages] = useState<any[]>([
    { role: 'assistant', content: "Hello! I'm here to help you with any questions you have about quantum computing, from basic concepts to circuit design. Feel free to ask anything you'd like to learn or clarify." }
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    try {
      const res = await fetch('http://127.0.0.1:8002/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input, history: messages.slice(-6) })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.explanation }]);
      if (data.qasm_code) onCodeGenerated(data.qasm_code);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I'm having trouble connecting to the quantum backend." }]);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Message Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white/50">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl text-[14px] leading-relaxed shadow-sm ${m.role === 'user'
                ? 'bg-[#007bff] text-white rounded-tr-none'
                : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none'
              }`}>
              {m.content}
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white border-t border-slate-200">
        <div className="flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            className="flex-1 bg-slate-50 border border-slate-300 rounded-full px-6 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            placeholder="Ask about quantum computing..."
          />
          <button onClick={sendMessage} className="bg-[#007bff] text-white px-8 py-3 rounded-full font-bold hover:bg-[#0056b3] transition-colors shadow-md">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}