import React from 'react';
import { Search, Filter, SortAsc, SortDesc } from 'lucide-react';

const Filters = ({ 
  searchTerm, 
  onSearchChange, 
  selectedCategory, 
  onCategoryChange,
  sortBy,
  onSortChange,
  categories 
}) => {
  return (
    <div className="glass-panel p-4 rounded-3xl flex flex-wrap gap-4 items-center mb-6">
      <div className="relative grow md:grow-0 md:w-64">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
        <input
          type="text"
          placeholder="Search notes..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="input-field pl-10 py-2.5 text-sm"
        />
      </div>

      <div className="flex gap-2 items-center text-sm font-medium text-slate-400">
        <Filter size={16} />
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="bg-slate-900/50 border border-white/10 rounded-xl px-3 py-2 focus:outline-hidden text-slate-200"
        >
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-2 items-center text-sm font-medium text-slate-400 ml-auto">
        <SortAsc size={16} />
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="bg-slate-900/50 border border-white/10 rounded-xl px-3 py-2 focus:outline-hidden text-slate-200"
        >
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Highest Amount</option>
          <option value="amount-asc">Lowest Amount</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
