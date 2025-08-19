'use client';

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line } from 'recharts';
import { useExpenses } from '@/contexts/ExpenseContext';
import { EXPENSE_CATEGORIES } from '@/constants/categories';
import { formatCurrency } from '@/utils/formatting';
import { Button } from '@/components/ui/Button';
import { BarChart3, PieChart as PieChartIcon, TrendingUp } from 'lucide-react';

type ChartType = 'bar' | 'pie' | 'line';

export const ExpenseChart: React.FC = () => {
  const { expenses } = useExpenses();
  const [chartType, setChartType] = useState<ChartType>('bar');

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Expense Analytics</h3>
        </div>
        <div className="text-center text-gray-500 py-8">
          <div className="text-gray-400 mb-4">
            <BarChart3 className="w-12 h-12 mx-auto" />
          </div>
          <p>No data to visualize</p>
          <p className="text-sm">Add some expenses to see charts</p>
        </div>
      </div>
    );
  }

  // Prepare data for different chart types
  const categoryData = Object.entries(EXPENSE_CATEGORIES).map(([key, category]) => {
    const amount = expenses
      .filter(expense => expense.category === key)
      .reduce((sum, expense) => sum + expense.amount, 0);
    
    return {
      category: category.label,
      amount,
      color: getCategoryColor(key),
      emoji: category.emoji
    };
  }).filter(item => item.amount > 0);

  // Monthly trend data (last 6 months)
  const now = new Date();
  const monthlyData = [];
  for (let i = 5; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const endDate = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
    
    const monthExpenses = expenses.filter(expense => 
      expense.date >= date && expense.date <= endDate
    );
    
    const amount = monthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    monthlyData.push({
      month: date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
      amount
    });
  }

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium">{label}</p>
          <p className="text-blue-600">
            {formatCurrency(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: { emoji: string; category: string; amount: number } }> }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium">{data.emoji} {data.category}</p>
          <p className="text-blue-600">
            {formatCurrency(data.amount)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <h3 className="text-lg font-semibold text-gray-900">Expense Analytics</h3>
        
        <div className="flex gap-2">
          <Button
            variant={chartType === 'bar' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setChartType('bar')}
          >
            <BarChart3 className="w-4 h-4 mr-1" />
            Bar
          </Button>
          <Button
            variant={chartType === 'pie' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setChartType('pie')}
          >
            <PieChartIcon className="w-4 h-4 mr-1" />
            Pie
          </Button>
          <Button
            variant={chartType === 'line' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setChartType('line')}
          >
            <TrendingUp className="w-4 h-4 mr-1" />
            Trend
          </Button>
        </div>
      </div>

      <div className="h-80">
        {chartType === 'bar' && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="category" 
                fontSize={12}
                tick={{ fill: '#6B7280' }}
              />
              <YAxis 
                fontSize={12}
                tick={{ fill: '#6B7280' }}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="amount" 
                fill="#3B82F6"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}

        {chartType === 'pie' && (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ category, percent }) => `${category} ${((percent || 0) * 100).toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="amount"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        )}

        {chartType === 'line' && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="month" 
                fontSize={12}
                tick={{ fill: '#6B7280' }}
              />
              <YAxis 
                fontSize={12}
                tick={{ fill: '#6B7280' }}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="amount" 
                stroke="#3B82F6" 
                strokeWidth={2}
                dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#3B82F6', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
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