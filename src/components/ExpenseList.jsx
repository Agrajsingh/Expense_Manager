import React from 'react';
import { Trash2, Calendar, ShoppingBag, Utensils, Plane, ReceiptText, HeartPulse, Gamepad2, MoreHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';

const ICON_MAP = {
  Utensils, Plane, ReceiptText, HeartPulse, Gamepad2, ShoppingBag, MoreHorizontal
};

const ExpenseList = ({ expenses, categories, onDelete }) => {
  return (
    <div className="space-y-4">
      <AnimatePresence mode="popLayout">
        {expenses.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 glass-panel rounded-3xl"
          >
            <p className="text-slate-400 font-light italic">No expenses recorded yet. Start tracking to see them here.</p>
          </motion.div>
        ) : (
          expenses.map((expense) => {
            const category = categories.find(c => c.id === expense.category);
            const Icon = ICON_MAP[category?.icon] || MoreHorizontal;

            return (
              <motion.div
                key={expense.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                layout
                className="glass-card p-4 rounded-2xl flex items-center gap-4 group"
              >
                <div 
                  className="p-3 rounded-xl shrink-0"
                  style={{ backgroundColor: `${category?.color}20`, color: category?.color }}
                >
                  <Icon size={24} />
                </div>

                <div className="grow">
                  <h3 className="font-bold text-slate-100">{expense.note}</h3>
                  <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {format(new Date(expense.date), 'MMM dd, yyyy')}
                    </span>
                    <span className="px-2 py-0.5 bg-slate-800 rounded-full border border-white/5 uppercase tracking-wider scale-90">
                      {category?.name}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-bold text-lg text-slate-50">
                    -${expense.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </div>
                  <button
                    onClick={() => onDelete(expense.id)}
                    className="mt-1 p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.div>
            );
          })
        )}
      </AnimatePresence>
    </div>
  );
};

export default ExpenseList;
