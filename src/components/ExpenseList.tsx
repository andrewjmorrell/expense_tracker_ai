'use client';

import React, { useState } from 'react';
import { Expense } from '@/types/expense';
import { useExpenses } from '@/contexts/ExpenseContext';
import { EXPENSE_CATEGORIES } from '@/constants/categories';
import { formatCurrency, formatDate } from '@/utils/formatting';
import { Button } from '@/components/ui/Button';
import { Edit, Trash2, Calendar, DollarSign } from 'lucide-react';

interface ExpenseListProps {
  onEditExpense: (expense: Expense) => void;
}

export const ExpenseList: React.FC<ExpenseListProps> = ({ onEditExpense }) => {
  const { filteredExpenses, deleteExpense } = useExpenses();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (expense: Expense) => {
    if (confirm(`Are you sure you want to delete "${expense.description}"?`)) {
      try {
        setDeletingId(expense.id);
        await deleteExpense(expense.id);
      } catch (error) {
        console.error('Failed to delete expense:', error);
      } finally {
        setDeletingId(null);
      }
    }
  };

  if (filteredExpenses.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <div className="text-gray-400 mb-4">
          <DollarSign className="w-16 h-16 mx-auto" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No expenses found</h3>
        <p className="text-gray-500">
          Start by adding your first expense or adjust your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Recent Expenses</h2>
      </div>
      
      <div className="divide-y divide-gray-200">
        {filteredExpenses.map((expense) => {
          const category = EXPENSE_CATEGORIES[expense.category];
          
          return (
            <div
              key={expense.id}
              className="p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${category.color}`}
                    >
                      {category.emoji} {category.label}
                    </span>
                    <span className="text-lg font-semibold text-gray-900">
                      {formatCurrency(expense.amount)}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="font-medium">{expense.description}</span>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{formatDate(expense.date)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEditExpense(expense)}
                    className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(expense)}
                    disabled={deletingId === expense.id}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};