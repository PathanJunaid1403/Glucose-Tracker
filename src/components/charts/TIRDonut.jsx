const TIRDonut = ({ inRange, low, high }) => {
    const total = inRange + low + high || 1;
  const pIn = inRange / total, pLow = low / total, pH = high / total;
  const R = 60, CX = 80, CY = 80, stroke = 18;
  const circ = 2 * Math.PI * R;

  function arc(pct, offset) {
    return { strokeDasharray: `${pct * circ} ${circ}`, strokeDashoffset: -offset * circ };
  }

  const segments = [
    { color: "#22c55e", ...arc(pIn, 0), label: "In Range" },
    { color: "#ef4444", ...arc(pH, pIn), label: "High" },
    { color: "#3b82f6", ...arc(pLow, pIn + pH), label: "Low" },
  ];

  return (
    <svg viewBox="0 0 160 160" style={{ width: 160, height: 160 }}>
      {/* bg circle */}
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={stroke}/>
      {segments.map((s, i) => (
        <circle key={i} cx={CX} cy={CY} r={R} fill="none"
          stroke={s.color} strokeWidth={stroke}
          strokeDasharray={s.strokeDasharray} strokeDashoffset={s.strokeDashoffset}
          style={{ transition: "stroke-dasharray 0.6s ease" }}
          transform={`rotate(-90 ${CX} ${CY})`}/>
      ))}
      <text x={CX} y={CY - 8} textAnchor="middle" fontSize="18" fontWeight="700" fill="#f1f5f9">
        {Math.round(pIn * 100)}%
      </text>
      <text x={CX} y={CY + 10} textAnchor="middle" fontSize="10" fill="#94a3b8">In Range</text>
    </svg>
  );
}

export default TIRDonut;