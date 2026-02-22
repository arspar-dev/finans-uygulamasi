import type { Transaction } from "../../types/finance";
import TransactionCard from "../Cards/TransactionCard";

interface Props { transactions: Transaction[]; onDelete: (id: string) => void; }

export default function TransactionList({ transactions, onDelete }: Props) {
  const sorted = [...transactions].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "12px", overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem 1.25rem", borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--text)" }}>İşlemler</span>
        {transactions.length > 0 && (
          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "5px", padding: "0.1875rem 0.5rem" }}>
            {transactions.length}
          </span>
        )}
      </div>

      {sorted.length === 0 ? (
        <div style={{ padding: "3rem 1.25rem", textAlign: "center" }}>
          <p style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>📋</p>
          <p style={{ color: "var(--text-muted)", fontSize: "0.8125rem" }}>Henüz işlem yok</p>
          <p style={{ color: "var(--text-dim)", fontSize: "0.75rem", marginTop: "0.25rem" }}>Sağdaki formdan ekleyebilirsiniz</p>
        </div>
      ) : (
        <div>
          {sorted.map((tx, i) => (
            <div key={tx.id}>
              <TransactionCard transaction={tx} onDelete={onDelete} />
              {i < sorted.length - 1 && (
                <div style={{ height: "1px", background: "var(--border-light)", margin: "0 1rem" }} />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
