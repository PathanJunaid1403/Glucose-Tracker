import { useMemo } from "react";
import TrendChart from "../charts/TrendChart";
import MealSpikes from "../features/MealSpikes";
import { glucoseColor } from "../../utils/helpers";
import { cardStyle } from "../../constants/constants";

export default function ChartsTab({ readings }) {
    const sorted = [...readings].sort((a, b) => `${a.date}${a.time}` < `${b.date}${b.time}` ? -1 : 1);

  // Avg by meal type
  const mealAvg = useMemo(() => {
    const map = {};
    readings.forEach(r => {
      if (!map[r.meal]) map[r.meal] = [];
      map[r.meal].push(r.glucose);
    });
    return Object.entries(map).map(([meal, vals]) => ({
      meal, avg: Math.round(vals.reduce((s, v) => s + v, 0) / vals.length)
    })).sort((a, b) => b.avg - a.avg);
  }, [readings]);

  const maxAvg = mealAvg.length ? Math.max(...mealAvg.map(m => m.avg)) : 1;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={cardStyle}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#94a3b8", marginBottom: 14 }}>Glucose Trend Over Time</div>
        <TrendChart readings={sorted}/>
      </div>

      <div style={cardStyle}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#94a3b8", marginBottom: 14 }}>Avg Glucose by Meal</div>
        {mealAvg.map(m => (
          <div key={m.meal} style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 13, color: "#94a3b8" }}>{m.meal}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: glucoseColor(m.avg) }}>{m.avg} mg/dL</span>
            </div>
            <div style={{ height: 8, borderRadius: 4, background: "rgba(255,255,255,0.06)" }}>
              <div style={{
                height: "100%", width: `${(m.avg / maxAvg) * 100}%`,
                background: glucoseColor(m.avg), borderRadius: 4, transition: "width 0.6s ease"
              }}/>
            </div>
          </div>
        ))}
      </div>

      <div style={cardStyle}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#94a3b8", marginBottom: 14 }}>Meal Spike Analysis</div>
        <MealSpikes readings={readings}/>
      </div>
    </div>
  );
}