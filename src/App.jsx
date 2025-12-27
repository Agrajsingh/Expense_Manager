import React, { useState, useMemo } from 'react';
import { Wallet, TrendingUp, Filter as FilterIcon, LogOut, Github } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useExpenses, CATEGORIES } from './hooks/useExpenses';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseChart from './components/ExpenseChart';
import Filters from './components/Filters';

function App() {
  const { 
    expenses, 
    addExpense, 
    deleteExpense, 
    categoryTotals, 
    totalSpent 
  } = useExpenses();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');

  const filteredExpenses = useMemo(() => {
    let result = [...expenses];

    // Search filter
    if (searchTerm) {
      result = result.filter(e => 
        e.note.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(e => e.category === selectedCategory);
    }

    // Sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'date-asc':
          return new Date(a.date) - new Date(b.date);
        case 'amount-desc':
          return b.amount - a.amount;
        case 'amount-asc':
          return a.amount - b.amount;
        case 'date-desc':
        default:
          return new Date(b.date) - new Date(a.date);
      }
    });

    return result;
  }, [expenses, searchTerm, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen custom-scrollbar selection:bg-indigo-500/30">
      <nav className="border-b border-white/5 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-linear-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Wallet className="text-white" size={22} />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Smart<span className="text-indigo-400">Expense</span>
            </span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-4 text-sm font-medium text-slate-400">
              <a href="#" className="hover:text-white transition-colors">Dashboard</a>
              <a href="#" className="hover:text-white transition-colors">Analytics</a>
            </div>
            <button className="p-2 text-slate-400 hover:text-white transition-colors">
              <Github size={20} />
            </button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-12">
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-6 rounded-3xl col-span-1 md:col-span-2 flex flex-col justify-center"
          >
            <div className="flex items-center gap-2 text-slate-400 text-sm font-medium mb-2">
              <TrendingUp size={16} className="text-indigo-400" />
              Total Spending
            </div>
            <div className="text-5xl md:text-6xl font-black text-slate-50 tracking-tight">
              ${totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </div>
            <div className="mt-4 text-sm text-slate-500 flex items-center gap-2">
              <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 rounded-full font-bold">LIVE</span>
              Tracking {expenses.length} transactions across {categoryTotals.length} categories
            </div>
          </motion.div>

          <div className="space-y-6">
            <ExpenseForm onAdd={addExpense} categories={CATEGORIES} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <FilterIcon size={20} className="text-slate-400" />
                <h2 className="text-2xl font-bold">History</h2>
              </div>
              <span className="text-sm text-slate-500 font-medium">
                Showing {filteredExpenses.length} entries
              </span>
            </div>

            <Filters 
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              sortBy={sortBy}
              onSortChange={setSortBy}
              categories={CATEGORIES}
            />

            <ExpenseList 
              expenses={filteredExpenses} 
              categories={CATEGORIES} 
              onDelete={deleteExpense} 
            />
          </div>

          {/* Sidebar Analytics */}
          <div className="lg:col-span-4 sticky top-30 space-y-6">
            <ExpenseChart data={categoryTotals} />
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel p-6 rounded-3xl"
            >
              <h3 className="font-bold mb-4">Quick Insights</h3>
              <div className="space-y-4">
                {categoryTotals.slice(0, 3).map((cat, i) => (
                  <div key={cat.id} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                      <span className="text-slate-400">{cat.name}</span>
                    </div>
                    <span className="font-bold text-slate-200">
                      {((cat.value / totalSpent) * 100).toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <footer className="py-12 border-t border-white/5 text-center text-slate-500 text-sm">
        <p>© 2025 SmartExpense Tracker. Crafted with React & Tailwind v4.</p>
      </footer>
    </div>
  );
}

export default App;
