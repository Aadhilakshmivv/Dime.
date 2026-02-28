import React, { useState } from 'react';
import { Plus } from 'lucide-react';

export default function ExpenseForm({ onAddExpense }) {
  const [amount, setAmount] = useState('');
  const [selectedCat, setSelectedCat] = useState('Food');
  const [manualCat, setManualCat] = useState('');

  // 1. Updated handleSubmit to work without fetch
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount) return;
    
    // Determine the category based on selection
    const finalCategory = selectedCat === 'Other' ? (manualCat || 'Other') : selectedCat;
    
    // 2. Direct call to update parent state
    onAddExpense(parseFloat(amount), finalCategory);
    
    // 3. Clear the form
    setAmount('');
    setManualCat('');
  };

  return (
    <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
      <h3 className="text-lg font-black text-slate-800 mb-6 px-1">Quick Log</h3>
      
      {/* Category Selection Grid */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {['Food', 'Clothes', 'Travel', 'Other'].map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setSelectedCat(id)}
            className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all ${
              selectedCat === id ? 'ring-2 ring-emerald-500 bg-emerald-50' : 'bg-slate-50'
            }`}
          >
            <span className="text-[10px] font-black uppercase tracking-tighter">{id}</span>
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Manual Category Input (Only visible if 'Other' is selected) */}
        {selectedCat === 'Other' && (
          <input 
            type="text"
            placeholder="Enter category (e.g., Gym, Rent)"
            className="w-full bg-slate-50 border-none rounded-2xl py-3 px-4 text-sm font-bold focus:ring-2 focus:ring-emerald-500 animate-in slide-in-from-top-2"
            value={manualCat}
            onChange={(e) => setManualCat(e.target.value)}
            required
          />
        )}

        <div className="relative">
          <input 
            type="number"
            placeholder="0.00"
            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-10 pr-4 text-xl font-black focus:ring-2 focus:ring-emerald-500"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-slate-900 text-white p-2 rounded-xl shadow-lg hover:bg-emerald-600 transition-colors">
            <Plus size={24} />
          </button>
        </div>
      </form>
    </div>
  );
}