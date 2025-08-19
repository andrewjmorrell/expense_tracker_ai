'use client';

import React from 'react';
import { useExpenses } from '@/contexts/ExpenseContext';
import { EXPENSE_CATEGORIES } from '@/constants/categories';
import { formatCurrency, formatDate } from '@/utils/formatting';
import { Calendar, DollarSign } from 'lucide-react';

export const RecentExpenses: React.FC = () => {
  const { getSummary } = useExpenses();
  const summary = getSummary();

  if (summary.recentExpenses.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Expenses
        </h3>
        <div className="text-center text-gray-500 py-8">
          <div className="text-gray-400 mb-4">
            <DollarSign className="w-12 h-12 mx-auto" />
          </div>
          <p>No recent expenses</p>
          <p className="text-sm">Your recent expenses will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Recent Expenses
      </h3>
      
      <div className="space-y-3">
        {summary.recentExpenses.map((expense) => {
          const category = EXPENSE_CATEGORIES[expense.category];
          
          return (
            <div
              key={expense.id}
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors"
            >
              <div className="text-xl">{category.emoji}</div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {expense.description}
                  </p>
                  <p className="text-sm font-semibold text-gray-900 ml-2">
                    {formatCurrency(expense.amount)}
                  </p>
                </div>
                
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className={`px-2 py-0.5 rounded-full border ${category.color}`}>
                    {category.label}
                  </span>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(expense.date)}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600 text-center">
          Showing {summary.recentExpenses.length} most recent expenses
        </p>
      </div>
    </div>
  );
};