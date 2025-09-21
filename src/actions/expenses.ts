'use server';

import { suggestExpenseCategories as suggestExpenseCategoriesFlow } from '@/ai/flows/suggest-expense-categories';

export async function suggestExpenseCategories(description: string) {
  if (!description) {
    return { categories: [] };
  }
  try {
    const result = await suggestExpenseCategoriesFlow({ description });
    return result;
  } catch (error) {
    console.error('Error suggesting categories:', error);
    // In a real app, you might want to log this error to a monitoring service
    return { categories: [] };
  }
}
