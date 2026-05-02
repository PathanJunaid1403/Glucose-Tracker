import { useState, useCallback } from "react";
import { btnStyle, SAMPLE_DATA } from "./constants/constants";

import Dashboard from "./components/tabs/Dashboard";
import ReadingsLog from "./components/tabs/ReadingsLog";
import ChartsTab from "./components/tabs/ChartsTab";
import ReportTab from "./components/tabs/ReportTab";

import AddReadingModal from "./components/features/AddReadingModal";
import { Icon } from "./components/common/Icons";

export default function App() {
  const [readings, setReadings] = useState(SAMPLE_DATA);
  const [tab, setTab] = useState("dashboard");
  const [showAdd, setShowAdd] = useState(false);

  const addReading = useCallback((r) => setReadings(prev => [r, ...prev]), []);
  const deleteReading = useCallback((id) => setReadings(prev => prev.filter(r => r.id !== id)), []);

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: <Icon.Chart/> },
    { id: "readings", label: "Log", icon: <Icon.List/> },
    { id: "charts", label: "Charts", icon: <Icon.Drop/> },
    { id: "report", label: "Report", icon: <Icon.Report/> },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=DM+Mono:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #060e1a; color: #f1f5f9; font-family: 'DM Sans', sans-serif; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
        input, select { font-family: 'DM Sans', sans-serif; }
        input[type="number"]::-webkit-inner-spin-button { opacity: 0.3; }
      `}</style>

      <div style={{
        minHeight: "100vh", background: "#060e1a",
        backgroundImage: "radial-gradient(ellipse at 20% 0%, rgba(52,211,153,0.07) 0%, transparent 50%), radial-gradient(ellipse at 80% 100%, rgba(99,102,241,0.07) 0%, transparent 50%)",
        fontFamily: "'DM Sans', sans-serif"
      }}>
        {/* Header */}
        <div style={{
          position: "sticky", top: 0, zIndex: 50,
          background: "rgba(6,14,26,0.9)", backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 10,
              background: "linear-gradient(135deg, #34d399, #059669)",
              display: "flex", alignItems: "center", justifyContent: "center", color: "#fff"
            }}>
              <Icon.Drop/>
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#f1f5f9" }}>GlucoTrack</div>
              <div style={{ fontSize: 11, color: "#64748b" }}>Blood Sugar Monitor</div>
            </div>
          </div>
          <button onClick={() => setShowAdd(true)} style={{
            ...btnStyle,
            background: "linear-gradient(135deg, #34d399, #059669)",
            color: "#fff", display: "flex", alignItems: "center", gap: 6,
            padding: "8px 16px", fontWeight: 600, fontSize: 13
          }}>
            <Icon.Plus/> Add
          </button>
        </div>

        {/* Content */}
        <div style={{ maxWidth: 640, margin: "0 auto", padding: "16px 16px 100px" }}>
          {tab === "dashboard" && <Dashboard readings={readings}/>}
          {tab === "readings" && <ReadingsLog readings={readings} onDelete={deleteReading}/>}
          {tab === "charts" && <ChartsTab readings={readings}/>}
          {tab === "report" && <ReportTab readings={readings}/>}
        </div>

        {/* Bottom Nav */}
        <div style={{
          position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 50,
          background: "rgba(6,14,26,0.95)", backdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          display: "flex", justifyContent: "space-around", padding: "8px 0 12px"
        }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              background: "none", border: "none", cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
              padding: "6px 16px", borderRadius: 12,
              color: tab === t.id ? "#34d399" : "#475569",
              transition: "color 0.2s"
            }}>
              {t.icon}
              <span style={{ fontSize: 11, fontWeight: tab === t.id ? 600 : 400 }}>{t.label}</span>
              {tab === t.id && (
                <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#34d399", marginTop: -2 }}/>
              )}
            </button>
          ))}
        </div>
      </div>

      {showAdd && <AddReadingModal onAdd={addReading} onClose={() => setShowAdd(false)}/>}
    </>
  );
}