import { useMemo } from "react";
import HbA1cBadge from "../common/HbA1cBadge";
import TIRDonut from "../charts/TIRDonut";
import RangeBar from "../common/RangeBar";
import SparkLine from "../charts/SparkLine";
import { estimateHbA1c, formatDate, glucoseColor } from "../../utils/helpers";
import { cardStyle } from "../../constants/constants";

export default function Dashboard({ readings }) {
    const stats = useMemo(() => {
    const low = readings.filter(r => r.glucose < 70).length;
    const inRange = readings.filter(r => r.glucose >= 70 && r.glucose <= 180).length;
    const high = readings.filter(r => r.glucose > 180).length;
    const avg = readings.length ? Math.round(readings.reduce((s, r) => s + r.glucose, 0) / readings.length) : 0;
    const hba1c = estimateHbA1c(readings);
    const recent7 = readings.filter(r => {
      const d = new Date(r.date);
      const now = new Date();
      return (now - d) / 864e5 <= 7;
    });
    return { low, inRange, high, avg, hba1c, recent7 };
  }, [readings]);

  const latestReading = readings.length ? [...readings].sort((a, b) =>
    `${b.date}${b.time}` > `${a.date}${a.time}` ? 1 : -1
  )[0] : null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Top Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 14 }}>
        {[
          { label: "Avg Glucose", value: stats.avg ? `${stats.avg}` : "—", unit: "mg/dL", color: glucoseColor(stats.avg || 120) },
          { label: "Total Readings", value: readings.length, unit: "logs", color: "#818cf8" },
          { label: "In Range", value: stats.inRange, unit: "readings", color: "#22c55e" },
          { label: "High Readings", value: stats.high, unit: "readings", color: "#ef4444" },
        ].map(s => (
          <div key={s.label} style={{ ...cardStyle, textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color, fontFamily: "'DM Mono', monospace" }}>{s.value}</div>
            <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{s.unit}</div>
            <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* HbA1c + TIR */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={cardStyle}>
          {stats.hba1c ? <HbA1cBadge value={stats.hba1c}/> :
            <div style={{ color: "#64748b", fontSize: 13, textAlign: "center" }}>Add readings to see HbA1c</div>}
        </div>
        <div style={{ ...cardStyle, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <TIRDonut inRange={stats.inRange} low={stats.low} high={stats.high}/>
        </div>
      </div>

      {/* Range Bar */}
      <div style={cardStyle}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#94a3b8", marginBottom: 14 }}>Time in Range Breakdown</div>
        <RangeBar low={stats.low} inRange={stats.inRange} high={stats.high}/>
      </div>

      {/* 7-day sparkline */}
      {stats.recent7.length > 1 && (
        <div style={cardStyle}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#94a3b8", marginBottom: 8 }}>Last 7 Days Trend</div>
          <SparkLine readings={[...stats.recent7].sort((a, b) => `${a.date}${a.time}` < `${b.date}${b.time}` ? -1 : 1)}/>
        </div>
      )}

      {/* Latest reading alert */}
      {latestReading && (
        <div style={{
          ...cardStyle,
          borderColor: `${glucoseColor(latestReading.glucose)}44`,
          borderWidth: 1.5,
          display: "flex", alignItems: "center", gap: 14
        }}>
          <div style={{
            width: 50, height: 50, borderRadius: "50%",
            background: `${glucoseColor(latestReading.glucose)}22`,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: glucoseColor(latestReading.glucose), fontSize: 18, fontWeight: 800, flexShrink: 0
          }}>
            {latestReading.glucose}
          </div>
          <div>
            <div style={{ fontSize: 13, color: "#94a3b8" }}>Latest Reading</div>
            <div style={{ fontSize: 15, color: "#e2e8f0", fontWeight: 600 }}>
              {latestReading.type} · {latestReading.meal}
            </div>
            <div style={{ fontSize: 12, color: "#64748b" }}>
              {formatDate(latestReading.date)} at {latestReading.time}
              {latestReading.mealDesc ? ` · ${latestReading.mealDesc}` : ""}
            </div>
          </div>
          {latestReading.glucose > 180 && (
            <div style={{ marginLeft: "auto", color: "#ef4444" }}><Icon.Warning/></div>
          )}
        </div>
      )}
    </div>
  );
}