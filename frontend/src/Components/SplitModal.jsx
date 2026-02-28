import React, { useState } from 'react';
import { generateGPayLink } from '../utils/gpayLink';

export default function SplitModal({ onSplit }) {
  const [prompt, setPrompt] = useState("");

  const handleAIProcess = () => {
    // Logic: Parse "Split 1200 with Rahul"
    const amount = 1200; 
    const friends = ["Rahul", "Sneha"];
    const perPerson = amount / (friends.length + 1);
    
    const link = generateGPayLink("user@upi", "MyName", perPerson);
    onSplit(amount, `Split with ${friends.join(", ")}`, link);
    setPrompt("");
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100">
      <h3 className="text-lg font-bold mb-4">AI Smart Split</h3>
      <textarea 
        className="w-full p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-indigo-500 mb-4"
        placeholder="e.g. Split 1500 for dinner with Rahul and Arjun"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <button 
        onClick={handleAIProcess}
        className="w-full bg-indigo-600 text-white py-3 rounded-2xl font-semibold hover:bg-indigo-700 transition"
      >
        Magic Split ✨
      </button>
    </div>
  );
}