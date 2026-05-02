import { useState, useMemo } from "react";
import { formatDate, glucoseColor } from "../../utils/helpers";
import { Icon } from "../common/Icons";
import { btnStyle, inputStyle } from "../../constants/constants";

export default function ReadingsLog({ readings, onDelete }) {
    const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const grouped = useMemo(() => {
    let filtered = readings;
    if (filter !== "All") filtered = filtered.filter(r => {
      if (filter === "Low") return r.glucose < 70;
      if (filter === "High") return r.glucose > 180;
      if (filter === "In Range") return r.glucose >= 70 && r.glucose <= 180;
      return r.type === filter;
    });
    if (search) filtered = filtered.filter(r =>
      r.mealDesc.toLowerCase().includes(search.toLowerCase()) ||
      r.notes.toLowerCase().includes(search.toLowerCase()) ||
      r.meal.toLowerCase().includes(search.toLowerCase())
    );
    const byDate = {};
    filtered.forEach(r => {
      if (!byDate[r.date]) byDate[r.date] = [];
      byDate[r.date].push(r);
    });
    return Object.entries(byDate).sort((a, b) => b[0] < a[0] ? -1 : 1);
  }, [readings, filter, search]);

  const pills = ["All", "Before Meal", "After Meal", "Fasting", "Low", "In Range", "High"];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <input type="text" placeholder="Search meals, notes..." value={search}
        onChange={e => setSearch(e.target.value)} style={inputStyle}/>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {pills.map(p => (
          <button key={p} onClick={() => setFilter(p)} style={{
            ...btnStyle, padding: "6px 14px", fontSize: 12,
            background: filter === p ? "rgba(52,211,153,0.2)" : "rgba(255,255,255,0.05)",
            color: filter === p ? "#34d399" : "#64748b",
            border: `1px solid ${filter === p ? "#34d399" : "transparent"}`
          }}>{p}</button>
        ))}
      </div>
      {grouped.length === 0 && (
        <div style={{ color: "#64748b", textAlign: "center", padding: "2rem" }}>No readings found.</div>
      )}
      {grouped.map(([date, entries]) => (
        <div key={date}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#64748b", marginBottom: 8, letterSpacing: "0.05em", textTransform: "uppercase" }}>
            {formatDate(date)}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {entries.sort((a, b) => a.time > b.time ? 1 : -1).map(r => {
              const c = glucoseColor(r.glucose);
              return (
                <div key={r.id} style={{
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)",
                  borderLeft: `3px solid ${c}`, borderRadius: "0 12px 12px 0",
                  padding: "12px 14px", display: "flex", alignItems: "center", gap: 12
                }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: c, minWidth: 52, fontFamily: "'DM Mono', monospace" }}>
                    {r.glucose}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 600 }}>
                      {r.type} · {r.time}
                    </div>
                    <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
                      {r.meal}{r.mealDesc ? ` · ${r.mealDesc}` : ""}{r.notes ? ` · ${r.notes}` : ""}
                    </div>
                  </div>
                  <div style={{
                    fontSize: 11, padding: "3px 8px", borderRadius: 8,
                    background: `${c}18`, color: c, fontWeight: 600, marginRight: 8
                  }}>
                    {r.glucose < 70 ? "Low" : r.glucose <= 180 ? "In Range" : "High"}
                  </div>
                  <button onClick={() => onDelete(r.id)} style={{
                    background: "none", border: "none", cursor: "pointer", color: "#475569",
                    padding: 4, borderRadius: 6, transition: "color 0.2s"
                  }} title="Delete">
                    <Icon.Trash/>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}