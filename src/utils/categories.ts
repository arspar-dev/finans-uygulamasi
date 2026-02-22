import type { CategoryConfig } from "../types/finance";

export const expenseCategories: CategoryConfig[] = [
  { name: "Yeme-İçme", color: "#FB7185", icon: "🍔" },
  { name: "Ulaşım", color: "#A78BFA", icon: "🚗" },
  { name: "Alışveriş", color: "#22D3EE", icon: "🛍️" },
  { name: "Faturalar", color: "#FB923C", icon: "📄" },
  { name: "Eğlence", color: "#F472B6", icon: "🎮" },
  { name: "Sağlık", color: "#4ADE80", icon: "💊" },
  { name: "Eğitim", color: "#60A5FA", icon: "📚" },
  { name: "Diğer", color: "#94A3B8", icon: "📌" },
];

export const incomeCategories: CategoryConfig[] = [
  { name: "Maaş", color: "#34D399", icon: "💰" },
  { name: "Freelance", color: "#2DD4BF", icon: "💻" },
  { name: "Yatırım", color: "#FBBF24", icon: "📈" },
  { name: "Diğer Gelir", color: "#A3E635", icon: "🎁" },
];

export const getCategoryConfig = (
  categoryName: string,
  type: "income" | "expense"
): CategoryConfig | undefined => {
  const list = type === "income" ? incomeCategories : expenseCategories;
  return list.find((c) => c.name === categoryName);
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    minimumFractionDigits: 2,
  }).format(amount);
};
