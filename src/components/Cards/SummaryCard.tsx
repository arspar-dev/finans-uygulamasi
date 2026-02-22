import type { ReactNode } from "react";
import { formatCurrency } from "../../utils/categories";

interface SummaryCardProps {
  title: string;
  amount: number;
  icon: ReactNode;
  variant: "income" | "expense" | "balance";
}

const variants = {
  income:  { color: "var(--green)",  dim: "var(--green-dim)",  border: "var(--green-border)" },
  expense: { color: "var(--red)",    dim: "var(--red-dim)",    border: "var(--red-border)"   },
  balance: { color: "var(--blue)",   dim: "var(--blue-dim)",   border: "var(--blue-border)"  },
};

export default function SummaryCard({ title, amount, icon, variant }: SummaryCardProps) {
  const v = (variant === "balance" && amount < 0)
    ? { color: "var(--red)", dim: "var(--red-dim)", border: "var(--red-border)" }
    : variants[variant];

  return (
    <div
      className="fade-up"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        padding: "1.25rem",
        transition: "border-color 0.15s",
        cursor: "default",
      }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = v.border)}
      onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
        <span style={{ fontSize: "0.75rem", fontWeight: 500, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
          {title}
        </span>
        <div style={{
          width: "2rem", height: "2rem", borderRadius: "8px",
          background: v.dim, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {icon}
        </div>
      </div>
      <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "1.625rem", fontWeight: 700, color: v.color, letterSpacing: "-0.03em" }}>
        {formatCurrency(amount)}
      </p>
    </div>
  );
}
