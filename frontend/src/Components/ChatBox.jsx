import React, { useState } from 'react';
import { Send, X } from 'lucide-react';

export default function ChatBox({ onClose, messages = [], onSendMessage }) {
  const [input, setInput] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!input) return;
    onSendMessage(input);
    setInput("");
  };

  return (
    <div className="fixed bottom-28 right-8 w-80 h-[450px] bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 flex flex-col overflow-hidden z-[100] animate-in slide-in-from-bottom-5">
      <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
        <h3 className="font-black text-lg tracking-tighter">Dime Social</h3>
        <button onClick={onClose}><X size={20}/></button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((m, i) => (
          <div key={i} className={`flex flex-col ${m.from === 'You' ? 'items-end' : 'items-start'}`}>
            <span className="text-[8px] font-black uppercase text-slate-400 mb-1">{m.from}</span>
            <p className={`p-3 rounded-2xl text-xs font-medium max-w-[85%] ${m.from === 'You' ? 'bg-emerald-500 text-white' : 'bg-white border border-slate-100 text-slate-700'}`}>
              {m.text}
            </p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-100 flex gap-2">
        <input 
          type="text" 
          placeholder="Message friends..."
          className="flex-1 bg-slate-50 border-none rounded-xl px-4 py-2 text-xs focus:ring-1 focus:ring-emerald-500"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="p-2 bg-slate-900 text-white rounded-xl hover:bg-emerald-600"><Send size={16}/></button>
      </form>
    </div>
  );
}