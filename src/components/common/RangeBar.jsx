const RangeBar = ({ low, inRange, high }) => {
    const total = low + inRange + high || 1;
  const bars = [
    { pct: (inRange / total) * 100, color: "#22c55e", label: "In Range", count: inRange },
    { pct: (high / total) * 100, color: "#ef4444", label: "High (>180)", count: high },
    { pct: (low / total) * 100, color: "#3b82f6", label: "Low (<70)", count: low },
  ];
  return (
    <div>
      {bars.map(b => (
        <div key={b.label} style={{ marginBottom: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ fontSize: 13, color: "#94a3b8" }}>{b.label}</span>
            <span style={{ fontSize: 13, color: b.color, fontWeight: 600 }}>
              {b.count} ({b.pct.toFixed(1)}%)
            </span>
          </div>
          <div style={{ height: 8, borderRadius: 4, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${b.pct}%`, background: b.color, borderRadius: 4, transition: "width 0.7s ease" }}/>
          </div>
        </div>
      ))}
    </div>
  );
}

export default RangeBar;