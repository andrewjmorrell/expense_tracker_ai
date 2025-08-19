import { z } from 'zod';

export const expenseFormSchema = z.object({
  amount: z
    .number()
    .min(0.01, 'Amount must be greater than 0')
    .max(999999.99, 'Amount cannot exceed $999,999.99'),
  category: z.enum(['food', 'transportation', 'entertainment', 'shopping', 'bills', 'other'], {
    message: 'Please select a category'
  }),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(200, 'Description cannot exceed 200 characters')
    .trim(),
  date: z.date({
    message: 'Date is required'
  })
});

export type ExpenseFormSchema = z.infer<typeof expenseFormSchema>;