import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import BalanceCard from './BalanceCard';
import ExpenseForm from './ExpenseForm';
import FriendList from './FriendList';
import SpendingInsights from './SpendingInsight';
import SplitModal from './SplitModal';
import ChatBox from './Chatbox';

export default function Dashboard({ user, onLogout }) {
  // --- LOCAL STATE ---
  const [history, setHistory] = useState([
    { id: 1, amt: 350, cat: 'Food', date: new Date().toISOString() },
    { id: 2, amt: 1200, cat: 'Travel', date: new Date().toISOString() }
  ]);
  const [friends, setFriends] = useState([
    { name: "Rahul", amount: 450, owes: true }
  ]);
  const [messages, setMessages] = useState([
    { from: 'Rahul', text: 'Hey, did you get the split notification?', time: '9:41 AM' }
  ]);
  
  const [showAllHistory, setShowAllHistory] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // --- LOGIC: ADD EXPENSE ---
  const handleAddExpense = (amount, category) => {
    const newTx = {
      id: Date.now(),
      amt: amount,
      cat: category,
      date: new Date().toISOString()
    };
    setHistory(prev => [newTx, ...prev]);
  };

  // --- LOGIC: MULTI-FRIEND SPLIT ---
  const handleAISplit = (totalAmount, prompt) => {
    const lowerPrompt = prompt.toLowerCase();
    const potentialFriends = ["arjun", "rahul", "sneha", "vishu"]; 
    const mentioned = potentialFriends.filter(f => lowerPrompt.includes(f));
    
    if (mentioned.length === 0) return;
    
    // Split the amount among you + the friends mentioned
    const share = totalAmount / (mentioned.length + 1);

    const newEntries = mentioned.map(name => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      amount: share,
      owes: true,
      status: "AI Split"
    }));

    const newMsgs = mentioned.map(name => ({
      from: name.charAt(0).toUpperCase() + name.slice(1),
      text: `₹${share.toFixed(0)} split received!`,
      time: "Just now"
    }));

    setFriends(prev => [...newEntries, ...prev]);
    setMessages(prev => [...prev, ...newMsgs]);
  };

  const visibleHistory = showAllHistory ? history : history.slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50 relative pb-20">
      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Passing history so BalanceCard can calculate the total */}
          <BalanceCard history={history} />

          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <h3 className="text-lg font-black text-slate-800 mb-6 px-1">Recent Activity</h3>
            <div className="space-y-4">
              {visibleHistory.length > 0 ? visibleHistory.map((tx) => (
                <div key={tx.id} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl animate-in fade-in slide-in-from-left-2">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-700">{tx.cat}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">
                      {new Date(tx.date).toLocaleDateString()}
                    </span>
                  </div>
                  <span className="font-black text-rose-500">- ₹{tx.amt}</span>
                </div>
              )) : (
                <p className="text-center py-4 text-slate-400 italic text-sm">No activity recorded yet.</p>
              )}
            </div>
            {history.length > 3 && (
              <button 
                onClick={() => setShowAllHistory(!showAllHistory)}
                className="w-full mt-6 py-3 text-xs font-black text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2 hover:text-emerald-500 transition-colors"
              >
                {showAllHistory ? <>See Less <ChevronUp size={14}/></> : <>See More <ChevronDown size={14}/></>}
              </button>
            )}
          </div>
          
          <ExpenseForm onAddExpense={handleAddExpense} />
        </div>
        
        <div className="space-y-8">
          <SpendingInsights history={history} />
          <SplitModal onSplit={handleAISplit} />
          <FriendList friends={friends} />
        </div>
      </main>

      <button 
        onClick={() => setIsChatOpen(!isChatOpen)} 
        className="fixed bottom-8 right-8 w-16 h-16 bg-slate-900 text-white rounded-3xl shadow-2xl flex items-center justify-center hover:bg-emerald-500 transition-all z-[110]"
      >
        <MessageSquare size={32} />
      </button>

      {isChatOpen && (
        <ChatBox 
          messages={messages} 
          onClose={() => setIsChatOpen(false)} 
          onSendMessage={(t) => setMessages(p => [...p, {from: 'You', text: t, time: 'Now'}])} 
        />
      )}
    </div>
  );
}