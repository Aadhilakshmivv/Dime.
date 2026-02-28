import React from 'react';
import { Wallet } from 'lucide-react';

/* 🛑 FIX: We set defaults (= 0) so the app doesn't crash if data is missing */
export default function BalanceCard({ balance = 0, income = 0, expenses = 0 }) {
  return (
    <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
      <div className="relative z-10">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Total Balance</p>
        {/* We use (balance || 0) as a double-safety measure */}
        <h2 className="text-5xl font-black italic">₹{(balance || 0).toLocaleString('en-IN')}</h2>
      </div>
      <Wallet className="absolute right-[-5%] bottom-[-5%] size-48 text-white/5 rotate-12" />
    </div>
  );
}