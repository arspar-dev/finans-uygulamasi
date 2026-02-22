export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  type: TransactionType;
  category: string;
  amount: number;
  description: string;
  date: string;
  createdAt: number;
}

export interface CategoryConfig {
  name: string;
  color: string;
  icon: string;
}
