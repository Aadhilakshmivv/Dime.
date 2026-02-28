import React from 'react';
import { Zap, Activity, AlertTriangle } from 'lucide-react';

export default function SpendingInsights({ history = [] }) {
  const expenses = history.filter(item => item.type !== 'income');
  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amt, 0);

  const categoryCounts = expenses.reduce((acc, curr) => {
    acc[curr.cat] = (acc[curr.cat] || 0) + 1;
    return acc;
  }, {});
  
  const topCat = Object.keys(categoryCounts).length > 0 
    ? Object.keys(categoryCounts).reduce((a, b) => categoryCounts[a] > categoryCounts[b] ? a : b)
    : "None";

  const avgSpend = expenses.length > 0 ? (totalSpent / expenses.length).toFixed(0) : 0;

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-slate-900 rounded-[2rem] p-5 text-white shadow-xl">
        <div className="flex items-center gap-2 mb-3 text-slate-400">
          <Activity size={16} />
          <span className="text-[10px] font-black uppercase tracking-widest">Velocity</span>
        </div>
        <p className="text-2xl font-black">₹{avgSpend}</p>
        <p className="text-[10px] text-slate-500 font-bold mt-1">Avg / Transaction</p>
      </div>

      <div className="bg-white border-2 border-slate-100 rounded-[2rem] p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3 text-emerald-600">
          <Zap size={16} />
          <span className="text-[10px] font-black uppercase tracking-widest">Top Pick</span>
        </div>
        <p className="text-xl font-black text-slate-800 truncate">{topCat}</p>
        <p className="text-[10px] text-slate-400 font-bold mt-1">Used {categoryCounts[topCat] || 0} times</p>
      </div>
    </div>
  );
}