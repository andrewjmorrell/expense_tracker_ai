export interface Expense {
  id: string;
  amount: number;
  category: ExpenseCategory;
  description: string;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

export type ExpenseCategory = 
  | 'food'
  | 'transportation'
  | 'entertainment'
  | 'shopping'
  | 'bills'
  | 'other';

export interface ExpenseFormData {
  amount: number;
  category: ExpenseCategory;
  description: string;
  date: Date;
}

export interface ExpenseFilters {
  category?: ExpenseCategory | 'all';
  startDate?: Date;
  endDate?: Date;
  searchQuery?: string;
}

export interface ExpenseSummary {
  totalSpent: number;
  monthlySpent: number;
  topCategories: Array<{
    category: ExpenseCategory;
    amount: number;
    percentage: number;
  }>;
  recentExpenses: Expense[];
}