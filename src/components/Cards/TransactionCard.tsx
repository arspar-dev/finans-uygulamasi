import { useState } from "react";
import { Trash2 } from "lucide-react";
import type { Transaction } from "../../types/finance";
import { getCategoryConfig, formatCurrency } from "../../utils/categories";

interface Props { transaction: Transaction; onDelete: (id: string) => void; }

export default function TransactionCard({ transaction, onDelete }: Props) {
  const [confirm, setConfirm] = useState(false);
  const [hovered, setHovered] = useState(false);
  const cfg = getCategoryConfig(transaction.category, transaction.type);
  const isIncome = transaction.type === "income";

  return (
    <div
      onMouseEnter={() => { setHovered(true); }}
      onMouseLeave={() => { setHovered(false); setConfirm(false); }}
      style={{
        display: "flex", alignItems: "center", gap: "0.75rem",
        padding: "0.6875rem 1rem",
        background: hovered ? "var(--bg-hover)" : "transparent",
        transition: "background 0.1s",
        cursor: "default",
      }}
    >
      {/* Icon */}
      <div style={{
        width: "2rem", height: "2rem", borderRadius: "8px",
        background: `${cfg?.color || "#71717A"}12`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "0.9375rem", flexShrink: 0,
      }}>
        {cfg?.icon || "•"}
      </div>

      {/* Main info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {transaction.description || transaction.category}
        </p>
        <p style={{ fontSize: "0.6875rem", color: "var(--text-muted)", marginTop: "0.125rem" }}>
          {transaction.category} · {new Date(transaction.date).toLocaleDateString("tr-TR", { day: "numeric", month: "short" })}
        </p>
      </div>

      {/* Amount + delete */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", flexShrink: 0 }}>
        <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: isIncome ? "var(--green)" : "var(--red)" }}>
          {isIncome ? "+" : "−"}{formatCurrency(transaction.amount)}
        </span>

        <div style={{ opacity: hovered ? 1 : 0, transition: "opacity 0.1s", width: "1.625rem" }}>
          {!confirm ? (
            <button
              aria-label="Sil"
              onClick={() => setConfirm(true)}
              style={{
                width: "1.625rem", height: "1.625rem", borderRadius: "6px",
                background: "transparent", border: "1px solid var(--border)",
                color: "var(--text-muted)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.1s",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--red)"; e.currentTarget.style.color = "var(--red)"; e.currentTarget.style.background = "var(--red-dim)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.background = "transparent"; }}
            >
              <Trash2 size={11} />
            </button>
          ) : (
            <div style={{ display: "flex", gap: "0.25rem" }}>
              <button onClick={() => onDelete(transaction.id)} style={{ width: "1.625rem", height: "1.625rem", borderRadius: "6px", background: "var(--red-dim)", border: "1px solid var(--red-border)", color: "var(--red)", cursor: "pointer", fontSize: "0.625rem", fontWeight: 700 }}>✓</button>
              <button onClick={() => setConfirm(false)} style={{ width: "1.625rem", height: "1.625rem", borderRadius: "6px", background: "transparent", border: "1px solid var(--border)", color: "var(--text-muted)", cursor: "pointer", fontSize: "0.625rem" }}>✕</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
