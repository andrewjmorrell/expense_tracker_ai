import { Expense, ExpenseCategory } from '@/types/expense';
import { generateId } from '@/utils/formatting';

export const generateSampleData = (): Expense[] => {
  const categories: ExpenseCategory[] = ['food', 'transportation', 'entertainment', 'shopping', 'bills', 'other'];
  const descriptions: Record<ExpenseCategory, string[]> = {
    food: [
      'Grocery shopping at Whole Foods',
      'Lunch at Italian restaurant',
      'Coffee and pastries',
      'Dinner with friends',
      'Pizza delivery',
      'Breakfast at local cafe',
      'Sushi restaurant',
      'Fast food lunch'
    ],
    transportation: [
      'Gas fill-up',
      'Uber ride to airport',
      'Metro monthly pass',
      'Parking downtown',
      'Car maintenance',
      'Taxi to meeting',
      'Bus fare',
      'Car wash'
    ],
    entertainment: [
      'Movie tickets',
      'Concert tickets',
      'Netflix subscription',
      'Book purchase',
      'Video games',
      'Museum admission',
      'Theater show',
      'Streaming service'
    ],
    shopping: [
      'New shoes',
      'Clothing purchase',
      'Electronics store',
      'Home decoration',
      'Gift for friend',
      'Office supplies',
      'Phone accessories',
      'Online purchase'
    ],
    bills: [
      'Electricity bill',
      'Internet service',
      'Phone bill',
      'Insurance payment',
      'Water bill',
      'Credit card payment',
      'Rent payment',
      'Gym membership'
    ],
    other: [
      'Medical appointment',
      'Bank fees',
      'Charity donation',
      'Pet supplies',
      'Miscellaneous expense',
      'Emergency fund',
      'ATM withdrawal',
      'Service tip'
    ]
  };

  const expenses: Expense[] = [];
  const now = new Date();

  // Generate expenses for the last 3 months
  for (let i = 0; i < 50; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const description = descriptions[category][Math.floor(Math.random() * descriptions[category].length)];
    
    // Random date within last 90 days
    const date = new Date(now.getTime() - Math.random() * 90 * 24 * 60 * 60 * 1000);
    
    // Generate realistic amounts based on category
    let amount: number;
    switch (category) {
      case 'food':
        amount = Math.random() * 80 + 10; // $10-90
        break;
      case 'transportation':
        amount = Math.random() * 100 + 20; // $20-120
        break;
      case 'entertainment':
        amount = Math.random() * 150 + 15; // $15-165
        break;
      case 'shopping':
        amount = Math.random() * 200 + 25; // $25-225
        break;
      case 'bills':
        amount = Math.random() * 300 + 50; // $50-350
        break;
      case 'other':
        amount = Math.random() * 100 + 10; // $10-110
        break;
      default:
        amount = Math.random() * 50 + 10; // $10-60
    }

    expenses.push({
      id: generateId(),
      amount: Math.round(amount * 100) / 100, // Round to 2 decimal places
      category,
      description,
      date,
      createdAt: date,
      updatedAt: date
    });
  }

  // Sort by date (newest first)
  return expenses.sort((a, b) => b.date.getTime() - a.date.getTime());
};