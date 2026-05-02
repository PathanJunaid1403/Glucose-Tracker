import { useMemo } from "react";
import HbA1cBadge from "../common/HbA1cBadge";
import { estimateHbA1c, formatDate } from "../../utils/helpers";
import { cardStyle } from "../../constants/constants";

export default function ReportTab({ readings }) {
    const stats = useMemo(() => {
    const low = readings.filter(r => r.glucose < 70);
    const inRange = readings.filter(r => r.glucose >= 70 && r.glucose <= 180);
    const high = readings.filter(r => r.glucose > 180);
    const total = readings.length;
    const avg = total ? Math.round(readings.reduce((s, r) => s + r.glucose, 0) / total) : 0;
    const hba1c = estimateHbA1c(readings);
    const maxReading = readings.reduce((m, r) => r.glucose > m.glucose ? r : m, readings[0] || { glucose: 0 });
    const minReading = readings.reduce((m, r) => r.glucose < m.glucose ? r : m, readings[0] || { glucose: 999 });
    return { low, inRange, high, total, avg, hba1c, maxReading, minReading };
  }, [readings]);

  const hba1c = parseFloat(stats.hba1c);
  let hba1cStatus = "Normal", hba1cDesc = "Below 5.7% is considered normal glycemic control.";
  if (hba1c >= 6.5) { hba1cStatus = "Diabetic"; hba1cDesc = "HbA1c ≥ 6.5% indicates diabetes. Consult your doctor."; }
  else if (hba1c >= 5.7) { hba1cStatus = "Pre-Diabetic"; hba1cDesc = "5.7–6.4% indicates pre-diabetes. Consider lifestyle changes."; }

  if (!readings.length) return (
    <div style={{ color: "#64748b", textAlign: "center", padding: "3rem" }}>Add readings to generate a report.</div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ ...cardStyle, background: "linear-gradient(135deg, rgba(52,211,153,0.1), rgba(99,102,241,0.08))" }}>
        <div style={{ fontSize: 11, letterSpacing: "0.1em", color: "#64748b", textTransform: "uppercase", marginBottom: 4 }}>
          Glucose Management Summary
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#f1f5f9" }}>Health Report</div>
        <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>Based on {stats.total} readings</div>
      </div>

      {/* HbA1c */}
      <div style={{ ...cardStyle, display: "flex", gap: 16, alignItems: "center" }}>
        <HbA1cBadge value={stats.hba1c}/>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 6 }}>{hba1cStatus}</div>
          <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.5 }}>{hba1cDesc}</div>
          <div style={{ marginTop: 10, fontSize: 12, color: "#64748b" }}>
            HbA1c is estimated from your average glucose. A lab test is the gold standard.
          </div>
        </div>
      </div>

      {/* Summaries */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
        {[
          { label: "In Range", val: stats.inRange.length, total: stats.total, color: "#22c55e" },
          { label: "High", val: stats.high.length, total: stats.total, color: "#ef4444" },
          { label: "Low", val: stats.low.length, total: stats.total, color: "#3b82f6" },
        ].map(s => (
          <div key={s.label} style={{ ...cardStyle, textAlign: "center" }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: s.color }}>{s.val}</div>
            <div style={{ fontSize: 12, color: "#64748b" }}>{s.label}</div>
            <div style={{ fontSize: 11, color: s.color, marginTop: 4 }}>
              {s.total ? ((s.val / s.total) * 100).toFixed(1) : 0}%
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      {[
        { label: "Average Glucose", value: `${stats.avg} mg/dL` },
        { label: "Highest Reading", value: `${stats.maxReading?.glucose} mg/dL`, sub: stats.maxReading?.date },
        { label: "Lowest Reading", value: `${stats.minReading?.glucose} mg/dL`, sub: stats.minReading?.date },
      ].map(s => (
        <div key={s.label} style={{
          ...cardStyle, display: "flex", justifyContent: "space-between", alignItems: "center"
        }}>
          <div>
            <div style={{ fontSize: 13, color: "#94a3b8" }}>{s.label}</div>
            {s.sub && <div style={{ fontSize: 11, color: "#64748b" }}>{formatDate(s.sub)}</div>}
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#e2e8f0" }}>{s.value}</div>
        </div>
      ))}

      {/* Recommendations */}
      <div style={cardStyle}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#94a3b8", marginBottom: 12 }}>Recommendations</div>
        {[
          stats.high.length > stats.total * 0.3 && "⚠️ Over 30% of readings are high. Consider reviewing diet and medication.",
          stats.low.length > 0 && `🔵 ${stats.low.length} low glucose readings detected. Watch for hypoglycemia symptoms.`,
          hba1c >= 6.5 && "🔴 HbA1c ≥ 6.5%. Consult your endocrinologist for medication review.",
          hba1c >= 5.7 && hba1c < 6.5 && "🟡 Pre-diabetic range. Focus on diet, exercise, and regular monitoring.",
          stats.inRange.length === stats.total && "✅ Excellent control! All readings are within target range.",
        ].filter(Boolean).map((rec, i) => (
          <div key={i} style={{
            fontSize: 13, color: "#94a3b8", padding: "10px 14px",
            background: "rgba(255,255,255,0.04)", borderRadius: 10, marginBottom: 8, lineHeight: 1.5
          }}>{rec}</div>
        ))}
      </div>
    </div>
  );
}