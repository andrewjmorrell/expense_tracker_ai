'use client';

import React, { useState } from 'react';
import { Layout } from '@/components/Layout';
import { SummaryCards } from '@/components/SummaryCards';
import { CategoryBreakdown } from '@/components/CategoryBreakdown';
import { RecentExpenses } from '@/components/RecentExpenses';
import { ExpenseChart } from '@/components/ExpenseChart';
import { ExpenseForm } from '@/components/ExpenseForm';
import { ExpenseFilters } from '@/components/ExpenseFilters';
import { ExpenseList } from '@/components/ExpenseList';
import { useExpenses } from '@/contexts/ExpenseContext';
import { Expense } from '@/types/expense';

type View = 'dashboard' | 'expenses' | 'add-expense';

export default function Home() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const { loading } = useExpenses();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your expenses...</p>
        </div>
      </div>
    );
  }

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setCurrentView('add-expense');
  };

  const handleFormSuccess = () => {
    setEditingExpense(null);
    setCurrentView('expenses');
  };

  const handleFormCancel = () => {
    setEditingExpense(null);
    setCurrentView('expenses');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">Overview of your spending habits</p>
            </div>
            
            <SummaryCards />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CategoryBreakdown />
              <RecentExpenses />
            </div>
            
            <ExpenseChart />
          </div>
        );

      case 'expenses':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
              <p className="text-gray-600">View and manage all your expenses</p>
            </div>
            
            <ExpenseFilters />
            <ExpenseList onEditExpense={handleEditExpense} />
          </div>
        );

      case 'add-expense':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {editingExpense ? 'Edit Expense' : 'Add Expense'}
              </h1>
              <p className="text-gray-600">
                {editingExpense 
                  ? 'Update your expense details' 
                  : 'Record a new expense'
                }
              </p>
            </div>
            
            <ExpenseForm
              expense={editingExpense || undefined}
              onSuccess={handleFormSuccess}
              onCancel={editingExpense ? handleFormCancel : undefined}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Layout currentView={currentView} onViewChange={setCurrentView}>
      {renderContent()}
    </Layout>
  );
}