// types/index.ts
export type Expense = {
  id: string;
  title: string;
  amount: number;
  dateISO: string; // ISO string
  category?: string;
};
