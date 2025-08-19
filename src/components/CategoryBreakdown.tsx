'use client';

import React from 'react';
import { useExpenses } from '@/contexts/ExpenseContext';
import { EXPENSE_CATEGORIES } from '@/constants/categories';
import { formatCurrency } from '@/utils/formatting';

export const CategoryBreakdown: React.FC = () => {
  const { getSummary } = useExpenses();
  const summary = getSummary();

  if (summary.topCategories.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Spending by Category
        </h3>
        <div className="text-center text-gray-500 py-8">
          <p>No expenses to display</p>
          <p className="text-sm">Add some expenses to see the breakdown</p>
        </div>
      </div>
    );
  }

  const maxAmount = Math.max(...summary.topCategories.map(cat => cat.amount));

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Spending by Category
      </h3>
      
      <div className="space-y-4">
        {summary.topCategories.map((categoryData) => {
          const category = EXPENSE_CATEGORIES[categoryData.category];
          const barWidth = maxAmount > 0 ? (categoryData.amount / maxAmount) * 100 : 0;
          
          return (
            <div key={categoryData.category} className="flex items-center gap-4">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span className="text-lg">{category.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900">
                      {category.label}
                    </span>
                    <span className="text-sm text-gray-600">
                      {categoryData.percentage.toFixed(1)}%
                    </span>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                    <div
                      className="h-2 rounded-full transition-all duration-300 ease-in-out"
                      style={{
                        width: `${barWidth}%`,
                        backgroundColor: getCategoryColor(categoryData.category)
                      }}
                    />
                  </div>
                  
                  <div className="text-sm font-semibold text-gray-900">
                    {formatCurrency(categoryData.amount)}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    food: '#f97316',
    transportation: '#3b82f6',
    entertainment: '#8b5cf6',
    shopping: '#ec4899',
    bills: '#ef4444',
    other: '#6b7280'
  };
  return colors[category] || '#6b7280';
}