'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Expense, ExpenseFormData, ExpenseFilters, ExpenseSummary, ExpenseCategory } from '@/types/expense';
import { storage } from '@/utils/storage';
import { generateId } from '@/utils/formatting';

interface ExpenseContextType {
  expenses: Expense[];
  filteredExpenses: Expense[];
  filters: ExpenseFilters;
  loading: boolean;
  error: string | null;
  addExpense: (data: ExpenseFormData) => Promise<void>;
  updateExpense: (id: string, data: ExpenseFormData) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  setFilters: (filters: ExpenseFilters) => void;
  getSummary: () => ExpenseSummary;
  exportExpenses: () => void;
  clearError: () => void;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return context;
};

export const ExpenseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filters, setFilters] = useState<ExpenseFilters>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadExpenses = async () => {
      try {
        setLoading(true);
        const savedExpenses = storage.getExpenses();
        setExpenses(savedExpenses);
      } catch (err) {
        setError('Failed to load expenses');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadExpenses();
  }, []);

  const addExpense = async (data: ExpenseFormData): Promise<void> => {
    try {
      const newExpense: Expense = {
        id: generateId(),
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      storage.addExpense(newExpense);
      setExpenses(prev => [...prev, newExpense]);
    } catch (err) {
      setError('Failed to add expense');
      throw err;
    }
  };

  const updateExpense = async (id: string, data: ExpenseFormData): Promise<void> => {
    try {
      const existingExpense = expenses.find(e => e.id === id);
      if (!existingExpense) {
        throw new Error('Expense not found');
      }

      const updatedExpense: Expense = {
        ...existingExpense,
        ...data,
        updatedAt: new Date(),
      };

      storage.updateExpense(updatedExpense);
      setExpenses(prev => prev.map(e => e.id === id ? updatedExpense : e));
    } catch (err) {
      setError('Failed to update expense');
      throw err;
    }
  };

  const deleteExpense = async (id: string): Promise<void> => {
    try {
      storage.deleteExpense(id);
      setExpenses(prev => prev.filter(e => e.id !== id));
    } catch (err) {
      setError('Failed to delete expense');
      throw err;
    }
  };

  const filteredExpenses = expenses.filter(expense => {
    if (filters.category && filters.category !== 'all' && expense.category !== filters.category) {
      return false;
    }

    if (filters.startDate && expense.date < filters.startDate) {
      return false;
    }

    if (filters.endDate && expense.date > filters.endDate) {
      return false;
    }

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      return expense.description.toLowerCase().includes(query) ||
             expense.category.toLowerCase().includes(query);
    }

    return true;
  });

  const getSummary = (): ExpenseSummary => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    const monthlyExpenses = expenses.filter(expense => 
      expense.date >= startOfMonth && expense.date <= endOfMonth
    );
    const monthlySpent = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);

    const categoryTotals = expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {} as Record<ExpenseCategory, number>);

    const topCategories = Object.entries(categoryTotals)
      .map(([category, amount]) => ({
        category: category as ExpenseCategory,
        amount,
        percentage: totalSpent > 0 ? (amount / totalSpent) * 100 : 0
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);

    const recentExpenses = [...expenses]
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 5);

    return {
      totalSpent,
      monthlySpent,
      topCategories,
      recentExpenses
    };
  };

  const exportExpenses = () => {
    const csvData = filteredExpenses.map(expense => ({
      Date: expense.date.toISOString().split('T')[0],
      Amount: expense.amount,
      Category: expense.category,
      Description: expense.description,
      'Created At': expense.createdAt.toISOString()
    }));

    const headers = Object.keys(csvData[0] || {});
    const csvContent = [
      headers.join(','),
      ...csvData.map(row => 
        headers.map(header => `"${String(row[header as keyof typeof row]).replace(/"/g, '""')}"`).join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `expenses-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const clearError = () => setError(null);

  return (
    <ExpenseContext.Provider value={{
      expenses,
      filteredExpenses,
      filters,
      loading,
      error,
      addExpense,
      updateExpense,
      deleteExpense,
      setFilters,
      getSummary,
      exportExpenses,
      clearError
    }}>
      {children}
    </ExpenseContext.Provider>
  );
};