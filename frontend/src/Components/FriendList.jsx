import React from 'react';
import { UserPlus } from 'lucide-react';

/* Ensure friends defaults to an empty array */
export default function FriendList({ friends = [] }) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-black text-slate-800 tracking-tight">Active Splits</h3>
        <button className="p-2 bg-emerald-50 text-emerald-600 rounded-xl"><UserPlus size={18} /></button>
      </div>
      <div className="space-y-3">
        {friends.length > 0 ? friends.map((friend, i) => (
          <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-bold text-slate-400 italic">{friend.name?.[0]}</div>
              <p className="text-sm font-bold text-slate-800">{friend.name}</p>
            </div>
            <p className={`text-sm font-black ${friend.owes ? 'text-rose-500' : 'text-emerald-500'}`}>
              ₹{friend.amount}
            </p>
          </div>
        )) : (
          <p className="text-center py-4 text-xs font-bold text-slate-300 uppercase italic">No active friends</p>
        )}
      </div>
    </div>
  );
}