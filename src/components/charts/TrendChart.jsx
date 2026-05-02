import { glucoseColor } from "../../utils/helpers";

const TrendChart = ({ readings }) => {
    const W = 600, H = 220, PAD = { top: 20, right: 20, bottom: 40, left: 50 };
  const sorted = [...readings].sort((a, b) => `${a.date}${a.time}` < `${b.date}${b.time}` ? -1 : 1);
  if (sorted.length < 2) return <div style={{ color: "#64748b", textAlign: "center", padding: "2rem" }}>Add at least 2 readings to see the trend chart.</div>;

  const vals = sorted.map(r => r.glucose);
  const minV = Math.min(...vals, 50);
  const maxV = Math.max(...vals, 220);
  const iW = W - PAD.left - PAD.right;
  const iH = H - PAD.top - PAD.bottom;
  const scaleX = i => PAD.left + (i / (vals.length - 1)) * iW;
  const scaleY = v => PAD.top + iH - ((v - minV) / (maxV - minV)) * iH;

  const pathD = vals.map((v, i) => `${i === 0 ? "M" : "L"}${scaleX(i)},${scaleY(v)}`).join(" ");
  const areaD = pathD + ` L${scaleX(vals.length - 1)},${H - PAD.bottom} L${scaleX(0)},${H - PAD.bottom} Z`;

  const y70 = scaleY(70), y180 = scaleY(180);

  // Y-axis ticks
  const yTicks = [50, 70, 100, 140, 180, 220, 250].filter(v => v >= minV - 10 && v <= maxV + 10);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto" }}>
      <defs>
        <linearGradient id="trendGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.5"/>
          <stop offset="100%" stopColor="#34d399" stopOpacity="0"/>
        </linearGradient>
        <clipPath id="chartClip">
          <rect x={PAD.left} y={PAD.top} width={iW} height={iH}/>
        </clipPath>
      </defs>

      {/* Grid + range bands */}
      <rect x={PAD.left} y={Math.min(y70, y180)} width={iW} height={Math.abs(y70 - y180)} fill="rgba(34,197,94,0.08)"/>
      {yTicks.map(v => (
        <g key={v}>
          <line x1={PAD.left} y1={scaleY(v)} x2={W - PAD.right} y2={scaleY(v)} stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
          <text x={PAD.left - 6} y={scaleY(v) + 4} textAnchor="end" fontSize="11" fill="#64748b">{v}</text>
        </g>
      ))}

      {/* Range lines */}
      <line x1={PAD.left} y1={y70} x2={W - PAD.right} y2={y70} stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.7"/>
      <line x1={PAD.left} y1={y180} x2={W - PAD.right} y2={y180} stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.7"/>
      <text x={W - PAD.right + 3} y={y70 + 4} fontSize="10" fill="#3b82f6">70</text>
      <text x={W - PAD.right + 3} y={y180 + 4} fontSize="10" fill="#ef4444">180</text>

      {/* Area + Line */}
      <g clipPath="url(#chartClip)">
        <path d={areaD} fill="url(#trendGrad)"/>
        <path d={pathD} fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </g>

      {/* Dots */}
      {sorted.map((r, i) => (
        <circle key={r.id} cx={scaleX(i)} cy={scaleY(r.glucose)} r="4"
          fill={glucoseColor(r.glucose)} stroke="#0f172a" strokeWidth="2"/>
      ))}

      {/* X-axis dates */}
      {sorted.filter((_, i) => i % Math.max(1, Math.floor(sorted.length / 6)) === 0).map((r, idx, arr) => {
        const origIdx = sorted.indexOf(r);
        return (
          <text key={idx} x={scaleX(origIdx)} y={H - 5} textAnchor="middle" fontSize="10" fill="#64748b">
            {r.date.slice(5)} {r.time}
          </text>
        );
      })}

      {/* Y axis label */}
      <text x={12} y={H / 2} textAnchor="middle" fontSize="11" fill="#64748b"
        transform={`rotate(-90, 12, ${H / 2})`}>mg/dL</text>
    </svg>
  );
}

export default TrendChart;