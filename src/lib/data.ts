import type { Category, Expense, User } from './types';

export const CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Groceries', icon: 'ShoppingCart' },
  { id: 'cat-2', name: 'Utilities', icon: 'Zap' },
  { id: 'cat-3', name: 'Rent', icon: 'Home' },
  { id: 'cat-4', name: 'Transport', icon: 'Car' },
  { id: 'cat-5', name: 'Dining Out', icon: 'Utensils' },
  { id: 'cat-6', name: 'Entertainment', icon: 'Ticket' },
  { id: 'cat-7', name: 'Health', icon: 'HeartPulse' },
];

export let EXPENSES: Expense[] = [
  {
    id: 'exp-1',
    title: 'Weekly Groceries',
    amount: 125.67,
    date: '2024-07-20T10:00:00Z',
    categoryId: 'cat-1',
    notes: 'Milk, bread, cheese, and vegetables',
  },
  {
    id: 'exp-2',
    title: 'Electricity Bill',
    amount: 75.2,
    date: '2024-07-18T14:30:00Z',
    categoryId: 'cat-2',
    notes: 'Monthly electricity payment',
  },
  {
    id: 'exp-3',
    title: 'July Rent',
    amount: 1500.0,
    date: '2024-07-01T09:00:00Z',
    categoryId: 'cat-3',
  },
  {
    id: 'exp-4',
    title: 'Gas for Car',
    amount: 50.0,
    date: '2024-07-19T18:00:00Z',
    categoryId: 'cat-4',
    notes: 'Filled up the tank',
  },
  {
    id: 'exp-5',
    title: 'Dinner with friends',
    amount: 85.5,
    date: '2024-07-21T20:00:00Z',
    categoryId: 'cat-5',
  },
  {
    id: 'exp-6',
    title: 'Movie Tickets',
    amount: 32.0,
    date: '2024-07-15T19:00:00Z',
    categoryId: 'cat-6',
    notes: 'Watched the new sci-fi movie',
  },
  {
    id: 'exp-7',
    title: 'Pharmacy',
    amount: 22.4,
    date: '2024-07-10T11:00:00Z',
    categoryId: 'cat-7',
    notes: 'Painkillers and vitamins',
  },
    {
    id: 'exp-8',
    title: 'Monthly Internet',
    amount: 60.0,
    date: '2024-06-25T09:00:00Z',
    categoryId: 'cat-2',
  },
  {
    id: 'exp-9',
    title: 'Lunch at Cafe',
    amount: 18.75,
    date: '2024-06-22T13:00:00Z',
    categoryId: 'cat-5',
  },
  {
    id: 'exp-10',
    title: 'June Rent',
    amount: 1500.0,
    date: '2024-06-01T09:00:00Z',
    categoryId: 'cat-3',
  },
   {
    id: 'exp-11',
    title: 'May Rent',
    amount: 1500.0,
    date: '2024-05-01T09:00:00Z',
    categoryId: 'cat-3',
  },
   {
    id: 'exp-12',
    title: 'April Rent',
    amount: 1450.0,
    date: '2024-04-01T09:00:00Z',
    categoryId: 'cat-3',
  },
   {
    id: 'exp-13',
    title: 'March Rent',
    amount: 1450.0,
    date: '2024-03-01T09:00:00Z',
    categoryId: 'cat-3',
  },
   {
    id: 'exp-14',
    title: 'Feb Rent',
    amount: 1450.0,
    date: '2024-02-01T09:00:00Z',
    categoryId: 'cat-3',
  },
];

export const USER: User = {
  id: 'user-1',
  name: 'John Doe',
  email: 'john.doe@example.com',
};
