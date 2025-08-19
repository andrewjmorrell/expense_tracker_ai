'use client';

import React from 'react';
import { useExpenses } from '@/contexts/ExpenseContext';
import { formatCurrency } from '@/utils/formatting';
import { DollarSign, Calendar, TrendingUp, CreditCard } from 'lucide-react';

export const SummaryCards: React.FC = () => {
  const { expenses } = useExpenses();
  const summary = useExpenses().getSummary();

  const now = new Date();
  const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
  const endOfWeek = new Date(now.setDate(startOfWeek.getDate() + 6));
  
  const weeklyExpenses = expenses.filter(expense => 
    expense.date >= startOfWeek && expense.date <= endOfWeek
  );
  const weeklySpent = weeklyExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  const averageExpense = expenses.length > 0 
    ? summary.totalSpent / expenses.length 
    : 0;

  const cards = [
    {
      title: 'Total Spent',
      value: formatCurrency(summary.totalSpent),
      description: 'All time expenses',
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'This Month',
      value: formatCurrency(summary.monthlySpent),
      description: `${new Date().toLocaleString('default', { month: 'long' })} spending`,
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'This Week',
      value: formatCurrency(weeklySpent),
      description: 'Weekly spending',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Average Expense',
      value: formatCurrency(averageExpense),
      description: `From ${expenses.length} expenses`,
      icon: CreditCard,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {cards.map((card) => {
        const Icon = card.icon;
        
        return (
          <div key={card.title} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">
                  {card.title}
                </p>
                <p className="text-2xl font-bold text-gray-900 mb-1">
                  {card.value}
                </p>
                <p className="text-sm text-gray-500">
                  {card.description}
                </p>
              </div>
              <div className={`${card.bgColor} ${card.color} p-3 rounded-lg`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};