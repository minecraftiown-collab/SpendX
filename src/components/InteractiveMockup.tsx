import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Plus, 
  TrendingUp, 
  Sparkles, 
  ArrowUpRight, 
  Check, 
  Trash2, 
  Coffee, 
  BookOpen, 
  Bus, 
  Gamepad2, 
  Wallet,
  Wifi,
  Battery
} from "lucide-react";

interface Transaction {
  id: string;
  title: string;
  amount: number;
  category: "food" | "study" | "transport" | "fun";
  time: string;
}

const CATEGORY_MAP = {
  food: { label: "Food & Boba", color: "bg-orange-50 text-orange-600 border-orange-100", icon: Coffee },
  study: { label: "Books & Study", color: "bg-indigo-50 text-indigo-600 border-indigo-100", icon: BookOpen },
  transport: { label: "Transit & Travel", color: "bg-blue-50 text-blue-600 border-blue-100", icon: Bus },
  fun: { label: "Games & Fun", color: "bg-pink-50 text-pink-600 border-pink-100", icon: Gamepad2 },
};

export const InteractiveMockup: React.FC = () => {
  // Budget values
  const monthlyAllowance = 250;
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: "1", title: "Brown Sugar Boba", amount: 6.50, category: "food", time: "10:30 AM" },
    { id: "2", title: "Calculus Textbook", amount: 48.00, category: "study", time: "Yesterday" },
    { id: "3", title: "Metro Ride", amount: 2.75, category: "transport", time: "Yesterday" },
    { id: "4", title: "Cinema Ticket", amount: 14.50, category: "fun", time: "2 days ago" },
  ]);

  // Form states
  const [newTitle, setNewTitle] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newCategory, setNewCategory] = useState<"food" | "study" | "transport" | "fun">("food");
  const [isAdding, setIsAdding] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  // Filter state
  const [activeFilter, setActiveFilter] = useState<"all" | "food" | "study" | "transport" | "fun">("all");

  const totalSpent = transactions.reduce((acc, t) => acc + t.amount, 0);
  const currentBalance = monthlyAllowance - totalSpent;
  const percentSpent = Math.min(100, Math.round((totalSpent / monthlyAllowance) * 100));

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(newAmount);
    if (!newTitle.trim() || isNaN(amountNum) || amountNum <= 0) return;

    const newTx: Transaction = {
      id: Date.now().toString(),
      title: newTitle,
      amount: amountNum,
      category: newCategory,
      time: "Just now",
    };

    setTransactions([newTx, ...transactions]);
    setNewTitle("");
    setNewAmount("");
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 2000);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const filteredTransactions = activeFilter === "all" 
    ? transactions 
    : transactions.filter(t => t.category === activeFilter);

  return (
    <div className="relative mx-auto w-full max-w-[340px] md:max-w-[360px]" id="phone-mockup-wrapper">
      {/* Decorative ambient glowing backdrops matching the lavender theme */}
      <div className="absolute -inset-10 bg-gradient-to-tr from-purple-300 via-fuchsia-200 to-indigo-200 rounded-[50px] blur-3xl opacity-55 -z-10 animate-pulse duration-10000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-white/40 border border-purple-100/50 rounded-[42px] backdrop-blur-md -z-10" />

      {/* Smartphone Outer Container */}
      <div className="relative bg-[#1E152A] rounded-[44px] p-3.5 shadow-[0_25px_60px_-15px_rgba(88,28,135,0.25)] border-[5px] border-[#2C1E3C]">
        
        {/* Dynamic Island / Notch */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#120B1C] rounded-full z-30 flex items-center justify-center">
          <div className="w-2.5 h-2.5 bg-[#251A33] rounded-full mr-2" />
          <div className="w-1.5 h-1.5 bg-[#1F152B] rounded-full" />
        </div>

        {/* Phone Speaker Slot */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/10 rounded-full z-30" />

        {/* Screen Area */}
        <div className="relative bg-[#FAF6FF] rounded-[32px] overflow-hidden flex flex-col h-[580px] text-[#1E152A] font-sans">
          
          {/* Top Status Bar */}
          <div className="pt-3 px-6 pb-2 flex justify-between items-center text-[11px] font-semibold text-gray-500 bg-[#FAF6FF] z-20">
            <span>10:10</span>
            <div className="flex items-center gap-1.5">
              <Wifi size={11} className="text-gray-500" />
              <div className="text-[9px] font-bold">5G</div>
              <Battery size={13} className="text-gray-500" />
            </div>
          </div>

          {/* Mini App Header */}
          <div className="px-5 py-2 flex justify-between items-center bg-[#FAF6FF] border-b border-purple-50">
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded-md bg-purple-600 flex items-center justify-center text-white font-black text-xs">X</div>
              <span className="font-extrabold text-[13px] tracking-wider text-purple-950">SpendX</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="px-2 py-0.5 rounded-full text-[9px] bg-purple-100 text-purple-700 font-bold flex items-center gap-0.5">
                <Sparkles size={8} /> Beta
              </div>
            </div>
          </div>

          {/* Screen Content - Scrollable list */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
            
            {/* Pocket Money Balance Card */}
            <div className="bg-gradient-to-br from-[#4C1D95] to-[#6D28D9] rounded-2xl p-4 text-white shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-8 -mt-8" />
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full -ml-8 -mb-8" />
              
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-purple-200 uppercase tracking-widest font-semibold flex items-center gap-1">
                  <Wallet size={10} /> Pocket Balance
                </span>
                <span className="text-[10px] bg-purple-500/30 text-purple-100 px-2 py-0.5 rounded-full font-bold">
                  July Allowance
                </span>
              </div>
              
              <div className="mt-2 flex items-baseline justify-between">
                <div>
                  <h3 className="text-2xl font-black tracking-tight">
                    ${currentBalance.toFixed(2)}
                  </h3>
                  <p className="text-[9px] text-purple-200 mt-0.5">
                    Remaining out of ${monthlyAllowance}
                  </p>
                </div>
                
                {/* Visual Circular/Compact progress */}
                <div className="flex flex-col items-center">
                  <div className="relative flex items-center justify-center w-12 h-12">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="24"
                        cy="24"
                        r="18"
                        className="stroke-purple-800"
                        strokeWidth="3.5"
                        fill="transparent"
                      />
                      <circle
                        cx="24"
                        cy="24"
                        r="18"
                        className="stroke-white transition-all duration-500"
                        strokeWidth="3.5"
                        fill="transparent"
                        strokeDasharray={113}
                        strokeDashoffset={113 - (113 * percentSpent) / 100}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-[9px] font-bold">{percentSpent}%</span>
                  </div>
                  <span className="text-[8px] text-purple-200 mt-1">Spent</span>
                </div>
              </div>
            </div>

            {/* Quick Analytics Summary */}
            <div className="grid grid-cols-2 gap-2 bg-white p-2.5 rounded-xl border border-purple-50 shadow-xs">
              <div className="border-r border-purple-50 pr-2">
                <div className="text-[9px] text-gray-400 font-semibold uppercase">Total spent</div>
                <div className="text-xs font-bold text-gray-700 mt-0.5 flex items-center gap-1">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400" />
                  ${totalSpent.toFixed(2)}
                </div>
              </div>
              <div className="pl-1">
                <div className="text-[9px] text-gray-400 font-semibold uppercase">Daily Limit</div>
                <div className="text-xs font-bold text-purple-700 mt-0.5 flex items-center gap-1">
                  <TrendingUp size={10} className="text-purple-600" />
                  $8.30 / day
                </div>
              </div>
            </div>

            {/* Simulated Live Transaction Insertion Panel */}
            <div className="bg-white rounded-xl border border-purple-100 p-3 shadow-xs">
              <button
                onClick={() => setIsAdding(!isAdding)}
                className="w-full flex items-center justify-between text-xs font-bold text-purple-700"
              >
                <span className="flex items-center gap-1">
                  <span className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center">
                    <Plus size={12} />
                  </span>
                  Test Adding an Expense
                </span>
                <span className="text-[10px] text-purple-400 font-normal">
                  {isAdding ? "Close" : "Try It Live!"}
                </span>
              </button>

              <AnimatePresence>
                {isAdding && (
                  <motion.form
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleAddTransaction}
                    className="overflow-hidden mt-3 pt-3 border-t border-purple-50 space-y-2.5"
                  >
                    <div>
                      <label className="block text-[9px] font-semibold text-gray-500 uppercase">Item Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Ramen, Bus Ticket"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        className="mt-0.5 w-full text-xs px-2.5 py-1.5 rounded-md bg-purple-50 border border-purple-100 focus:outline-none focus:border-purple-400 focus:bg-white text-gray-800"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[9px] font-semibold text-gray-500 uppercase">Price ($)</label>
                        <input
                          type="number"
                          step="0.01"
                          placeholder="4.50"
                          value={newAmount}
                          onChange={(e) => setNewAmount(e.target.value)}
                          className="mt-0.5 w-full text-xs px-2.5 py-1.5 rounded-md bg-purple-50 border border-purple-100 focus:outline-none focus:border-purple-400 focus:bg-white text-gray-800"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-semibold text-gray-500 uppercase">Category</label>
                        <select
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value as any)}
                          className="mt-0.5 w-full text-xs px-2.5 py-1.5 rounded-md bg-purple-50 border border-purple-100 focus:outline-none focus:border-purple-400 focus:bg-white text-gray-800"
                        >
                          <option value="food">🍱 Food</option>
                          <option value="study">📚 Study</option>
                          <option value="transport">🚌 Transit</option>
                          <option value="fun">🎮 Fun</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-1.5 rounded-md text-xs transition duration-200 flex items-center justify-center gap-1"
                    >
                      Add to Phone Screen <ArrowUpRight size={12} />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {successMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[10px] text-green-600 font-medium text-center mt-2 flex items-center justify-center gap-1 bg-green-50 py-1 rounded-md"
                  >
                    <Check size={11} /> Transaction added! Ledger updated.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Category Filter Chips */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Categorized Logs</span>
              <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
                {(["all", "food", "study", "transport", "fun"] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`text-[9px] px-2 py-1 rounded-full border shrink-0 transition-all font-medium ${
                      activeFilter === filter
                        ? "bg-[#1E152A] text-white border-[#1E152A]"
                        : "bg-white text-gray-500 border-purple-50 hover:border-purple-200"
                    }`}
                  >
                    {filter === "all" ? "All" : filter.charAt(0).toUpperCase() + filter.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Transactions Ledger */}
            <div className="space-y-1.5">
              <AnimatePresence initial={false}>
                {filteredTransactions.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-6 bg-white rounded-xl border border-purple-50 text-[11px] text-gray-400 font-medium"
                  >
                    No transactions found in this category.
                  </motion.div>
                ) : (
                  filteredTransactions.map((tx) => {
                    const catObj = CATEGORY_MAP[tx.category];
                    const IconComp = catObj.icon;
                    return (
                      <motion.div
                        layout
                        key={tx.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-white p-2.5 rounded-xl border border-purple-50/50 flex items-center justify-between group shadow-xs"
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${catObj.color.split(" ")[0]} ${catObj.color.split(" ")[1]}`}>
                            <IconComp size={14} />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-gray-700 line-clamp-1">{tx.title}</h4>
                            <p className="text-[8px] text-gray-400 font-medium">{tx.time} • {catObj.label}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-gray-800">
                            -${tx.amount.toFixed(2)}
                          </span>
                          <button
                            onClick={() => handleDeleteTransaction(tx.id)}
                            className="text-gray-300 hover:text-red-500 transition opacity-0 group-hover:opacity-100 focus:opacity-100 p-0.5"
                            title="Delete transaction"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Bottom Interactive Notice */}
          <div className="p-3 bg-purple-50 border-t border-purple-100 text-center text-[10px] text-purple-700 font-semibold flex items-center justify-center gap-1">
            <Sparkles size={11} className="text-purple-600 shrink-0" />
            Designed exclusively for students
          </div>

        </div>
      </div>
    </div>
  );
};
