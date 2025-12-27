import { useState, useEffect, useMemo } from "react";

export const CATEGORIES = [
  { id: "food", name: "Food", color: "#f87171", icon: "Utensils" },
  { id: "travel", name: "Travel", color: "#60a5fa", icon: "Plane" },
  { id: "bills", name: "Bills", color: "#facc15", icon: "ReceiptText" },
  { id: "health", name: "Healthcare", color: "#4ade80", icon: "HeartPulse" },
  {
    id: "entertainment",
    name: "Entertainment",
    color: "#c084fc",
    icon: "Gamepad2",
  },
  { id: "shopping", name: "Shopping", color: "#fb923c", icon: "ShoppingBag" },
  { id: "others", name: "Others", color: "#94a3b8", icon: "MoreHorizontal" },
];

export const useExpenses = () => {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("smart-expenses");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("smart-expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: crypto.randomUUID(),
      amount: parseFloat(expense.amount),
      date: expense.date || new Date().toISOString(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const categoryTotals = useMemo(() => {
    const totals = {};
    expenses.forEach((e) => {
      totals[e.category] = (totals[e.category] || 0) + e.amount;
    });
    return CATEGORIES.map((cat) => ({
      ...cat,
      value: totals[cat.id] || 0,
    })).filter((cat) => cat.value > 0);
  }, [expenses]);

  const totalSpent = useMemo(() => {
    return expenses.reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  return {
    expenses,
    addExpense,
    deleteExpense,
    categoryTotals,
    totalSpent,
    CATEGORIES,
  };
};
