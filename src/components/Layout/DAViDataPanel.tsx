export default function DAViDataPanel() {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "12px",
      padding: "0.875rem 1.25rem", flexWrap: "wrap", gap: "0.75rem",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <div style={{
          width: "1.75rem", height: "1.75rem", borderRadius: "6px",
          background: "var(--blue-dim)", border: "1px solid var(--blue-border)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "var(--blue)", fontSize: "0.75rem", fontWeight: 700, flexShrink: 0,
        }}>
          ⚡
        </div>
        <div>
          <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "var(--text)", letterSpacing: "-0.02em" }}>
            DAVi<span style={{ color: "var(--blue)" }}>Data</span>
          </span>
          <span style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginLeft: "0.5rem" }}>
            AI-destekli finansal analiz
          </span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <div style={{ display: "flex", gap: "0.375rem" }}>
          {["Trend Analizi", "Bütçe Tahmini", "Akıllı Kategori"].map(f => (
            <span key={f} style={{
              fontSize: "0.6875rem", color: "var(--text-dim)", background: "var(--bg)",
              border: "1px solid var(--border)", borderRadius: "4px", padding: "0.1875rem 0.5rem",
              fontWeight: 500,
            }}>
              {f}
            </span>
          ))}
        </div>
        <div style={{
          display: "flex", alignItems: "center", gap: "0.3125rem",
          background: "var(--blue-dim)", border: "1px solid var(--blue-border)",
          borderRadius: "5px", padding: "0.25rem 0.625rem",
          fontSize: "0.6875rem", color: "var(--blue)", fontWeight: 500,
        }}>
          <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--blue)", display: "inline-block" }} />
          MCP Hazır
        </div>
      </div>
    </div>
  );
}
