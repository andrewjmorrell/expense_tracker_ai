import { ExpenseCategory } from '@/types/expense';

export const EXPENSE_CATEGORIES: Record<ExpenseCategory, { label: string; emoji: string; color: string }> = {
  food: {
    label: 'Food',
    emoji: '🍽️',
    color: 'bg-orange-100 text-orange-800 border-orange-200'
  },
  transportation: {
    label: 'Transportation',
    emoji: '🚗',
    color: 'bg-blue-100 text-blue-800 border-blue-200'
  },
  entertainment: {
    label: 'Entertainment',
    emoji: '🎬',
    color: 'bg-purple-100 text-purple-800 border-purple-200'
  },
  shopping: {
    label: 'Shopping',
    emoji: '🛍️',
    color: 'bg-pink-100 text-pink-800 border-pink-200'
  },
  bills: {
    label: 'Bills',
    emoji: '📄',
    color: 'bg-red-100 text-red-800 border-red-200'
  },
  other: {
    label: 'Other',
    emoji: '📦',
    color: 'bg-gray-100 text-gray-800 border-gray-200'
  }
};

export const CATEGORY_OPTIONS = Object.entries(EXPENSE_CATEGORIES).map(([key, value]) => ({
  value: key as ExpenseCategory,
  label: `${value.emoji} ${value.label}`
}));