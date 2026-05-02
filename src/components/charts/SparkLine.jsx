import { glucoseColor } from "../../utils/helpers";

const SparkLine = ({ readings }) => {
    if (!readings.length) return null;
  const W = 300, H = 80, PAD = 10;
  const vals = readings.map(r => r.glucose);
  const minV = Math.min(...vals, 60);
  const maxV = Math.max(...vals, 200);
  const scaleX = i => PAD + (i / (vals.length - 1 || 1)) * (W - PAD * 2);
  const scaleY = v => H - PAD - ((v - minV) / (maxV - minV || 1)) * (H - PAD * 2);

  const pathD = vals.map((v, i) => `${i === 0 ? "M" : "L"}${scaleX(i)},${scaleY(v)}`).join(" ");
  const areaD = pathD + ` L${scaleX(vals.length - 1)},${H - PAD} L${scaleX(0)},${H - PAD} Z`;

  // range lines
  const y70 = scaleY(70);
  const y180 = scaleY(180);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: 80 }}>
      {/* Range bands */}
      <rect x={PAD} y={y180} width={W - PAD * 2} height={y70 - y180} fill="rgba(34,197,94,0.07)" />
      <line x1={PAD} y1={y70} x2={W - PAD} y2={y70} stroke="#3b82f6" strokeWidth="1" strokeDasharray="3,3" opacity="0.6"/>
      <line x1={PAD} y1={y180} x2={W - PAD} y2={y180} stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" opacity="0.6"/>
      {/* Area */}
      <path d={areaD} fill="url(#sparkGrad)" opacity="0.3"/>
      <defs>
        <linearGradient id="sparkGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#6ee7b7"/>
          <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0"/>
        </linearGradient>
      </defs>
      {/* Line */}
      <path d={pathD} fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Dots */}
      {vals.map((v, i) => (
        <circle key={i} cx={scaleX(i)} cy={scaleY(v)} r="3" fill={glucoseColor(v)} stroke="#1a2740" strokeWidth="1.5"/>
      ))}
    </svg>
  );
}

export default SparkLine;