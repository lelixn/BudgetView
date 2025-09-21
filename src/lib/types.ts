export type Category = {
  id: string;
  name: string;
  icon: string; // lucide-react icon name
};

export type Expense = {
  id: string;
  title: string;
  amount: number;
  date: string; // ISO string for dates
  categoryId: string;
  notes?: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
};
