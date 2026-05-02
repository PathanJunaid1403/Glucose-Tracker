const HbA1cBadge = ({ value }) => {
    const v = parseFloat(value);
  let color = "#22c55e", status = "Normal";
  if (v >= 6.5) { color = "#ef4444"; status = "Diabetic"; }
  else if (v >= 5.7) { color = "#f59e0b"; status = "Pre-Diabetic"; }

  return (
    <div style={{ textAlign: "center" }}>
      <div style={{
        fontSize: 48, fontWeight: 800, color,
        fontFamily: "'DM Mono', monospace",
        lineHeight: 1.1,
        textShadow: `0 0 30px ${color}55`
      }}>{value}%</div>
      <div style={{
        display: "inline-block", marginTop: 6, padding: "3px 12px",
        background: `${color}22`, border: `1px solid ${color}55`,
        borderRadius: 20, fontSize: 12, color, fontWeight: 600
      }}>{status}</div>
      <div style={{ fontSize: 11, color: "#64748b", marginTop: 8 }}>Estimated HbA1c</div>
    </div>
  );
}

export default HbA1cBadge;