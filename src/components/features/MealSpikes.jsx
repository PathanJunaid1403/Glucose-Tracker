import { formatDate } from "../../utils/helpers";

const MealSpikes = ({ readings }) => {
    // Find before/after pairs by meal + date
  const pairs = [];
  const before = readings.filter(r => r.type === "Before Meal");
  before.forEach(b => {
    const after = readings.find(r =>
      r.type === "After Meal" && r.meal === b.meal && r.date === b.date && r.time > b.time
    );
    if (after) pairs.push({ meal: b.meal, date: b.date, before: b.glucose, after: after.glucose, delta: after.glucose - b.glucose, mealDesc: b.mealDesc });
  });

  if (!pairs.length) return <div style={{ color: "#64748b", fontSize: 13 }}>No before/after meal pairs found yet.</div>;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {pairs.map((p, i) => {
        const spikeColor = p.delta > 60 ? "#ef4444" : p.delta > 30 ? "#f59e0b" : "#22c55e";
        return (
          <div key={i} style={{
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 12, padding: "12px 16px",
            display: "flex", justifyContent: "space-between", alignItems: "center"
          }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>{p.meal} — {formatDate(p.date)}</div>
              {p.mealDesc && <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{p.mealDesc}</div>}
              <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 4 }}>
                {p.before} → {p.after} mg/dL
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: spikeColor }}>
                +{p.delta} <span style={{ fontSize: 11 }}>mg/dL</span>
              </div>
              <div style={{
                fontSize: 11, marginTop: 4, padding: "2px 8px",
                background: `${spikeColor}22`, color: spikeColor, borderRadius: 10
              }}>
                {p.delta > 60 ? "🔺 High Spike" : p.delta > 30 ? "⚠️ Moderate" : "✓ Controlled"}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default MealSpikes;