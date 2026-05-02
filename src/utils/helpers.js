export function classifyGlucose(val) {
  if (val < 70) return "low";
  if (val <= 180) return "in-range";
  return "high";
}

export function estimateHbA1c(readings) {
  if (!readings.length) return null;
  const avg = readings.reduce((s, r) => s + r.glucose, 0) / readings.length;
  return ((avg + 46.7) / 28.7).toFixed(1);
}

export function formatDate(d) {
  return new Date(d).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function glucoseColor(val) {
  if (val < 70) return "#3b82f6";
  if (val <= 180) return "#22c55e";
  return "#ef4444";
}