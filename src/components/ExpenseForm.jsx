import React, { useState } from 'react';
import { Plus, Calendar, Tag, CreditCard, Notebook } from 'lucide-react';
import { motion } from 'framer-motion';

const ExpenseForm = ({ onAdd, categories }) => {
  const [formData, setFormData] = useState({
    amount: '',
    category: categories[0].id,
    date: new Date().toISOString().split('T')[0],
    note: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.note) return;
    onAdd(formData);
    setFormData({
      ...formData,
      amount: '',
      note: ''
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-6 rounded-3xl"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-indigo-500/10 rounded-xl">
          <CreditCard className="text-indigo-500" size={24} />
        </div>
        <h2 className="text-xl font-bold">New Entry</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
              <Tag size={14} /> Amount
            </label>
            <input
              type="number"
              required
              placeholder="0.00"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="input-field"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
              <Calendar size={14} /> Date
            </label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
            <Tag size={14} /> Category
          </label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="input-field appearance-none cursor-pointer"
          >
            {categories.map(cat => (
              <option key={cat.id} value={cat.id} className="bg-slate-900 text-white">
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
            <Notebook size={14} /> Note
          </label>
          <input
            type="text"
            placeholder="What was this for?"
            required
            value={formData.note}
            onChange={(e) => setFormData({ ...formData, note: e.target.value })}
            className="input-field"
          />
        </div>

        <button type="submit" className="button-primary w-full flex items-center justify-center gap-2 mt-2">
          <Plus size={20} />
          Add Expense
        </button>
      </form>
    </motion.div>
  );
};

export default ExpenseForm;
