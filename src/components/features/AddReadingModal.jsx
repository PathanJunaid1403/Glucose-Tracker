import { useState } from "react";
import { btnStyle, inputStyle, MEAL_TYPES, READING_TYPES } from "../../constants/constants";
import { glucoseColor } from "../../utils/helpers";

const AddReadingModal = ({ onAdd, onClose }) => {
    const today = new Date().toISOString().slice(0, 10);
  const nowTime = new Date().toTimeString().slice(0, 5);
  const [form, setForm] = useState({
    date: today, time: nowTime, glucose: "", type: "Before Meal",
    meal: "Breakfast", mealDesc: "", notes: ""
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.glucose || isNaN(form.glucose)) return;
    onAdd({ ...form, glucose: parseFloat(form.glucose), id: Date.now() });
    onClose();
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 16
    }}>
      <div style={{
        background: "#0f1f35", border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 20, padding: 28, width: "100%", maxWidth: 440,
        boxShadow: "0 24px 60px rgba(0,0,0,0.5)"
      }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#f1f5f9", marginBottom: 20 }}>
          + Add Glucose Reading
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            { label: "Date", key: "date", type: "date" },
            { label: "Time", key: "time", type: "time" },
          ].map(f => (
            <label key={f.key} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <span style={{ fontSize: 12, color: "#64748b" }}>{f.label}</span>
              <input type={f.type} value={form[f.key]} onChange={e => set(f.key, e.target.value)}
                style={inputStyle}/>
            </label>
          ))}
        </div>
        <label style={{ display: "flex", flexDirection: "column", gap: 5, marginTop: 12 }}>
          <span style={{ fontSize: 12, color: "#64748b" }}>Glucose (mg/dL)</span>
          <input type="number" placeholder="e.g. 120" value={form.glucose} onChange={e => set("glucose", e.target.value)}
            style={{ ...inputStyle, fontSize: 20, fontWeight: 700, color: glucoseColor(form.glucose || 100) }}/>
        </label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
          <label style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            <span style={{ fontSize: 12, color: "#64748b" }}>Reading Type</span>
            <select value={form.type} onChange={e => set("type", e.target.value)} style={inputStyle}>
              {READING_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            <span style={{ fontSize: 12, color: "#64748b" }}>Meal</span>
            <select value={form.meal} onChange={e => set("meal", e.target.value)} style={inputStyle}>
              {MEAL_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </label>
        </div>
        <label style={{ display: "flex", flexDirection: "column", gap: 5, marginTop: 12 }}>
          <span style={{ fontSize: 12, color: "#64748b" }}>What did you eat?</span>
          <input type="text" placeholder="e.g. Rice, dal, roti..." value={form.mealDesc} onChange={e => set("mealDesc", e.target.value)} style={inputStyle}/>
        </label>
        <label style={{ display: "flex", flexDirection: "column", gap: 5, marginTop: 12 }}>
          <span style={{ fontSize: 12, color: "#64748b" }}>Notes (optional)</span>
          <input type="text" placeholder="Any observations..." value={form.notes} onChange={e => set("notes", e.target.value)} style={inputStyle}/>
        </label>
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button onClick={onClose} style={{ ...btnStyle, background: "rgba(255,255,255,0.06)", color: "#94a3b8", flex: 1 }}>
            Cancel
          </button>
          <button onClick={handleSubmit} style={{ ...btnStyle, background: "linear-gradient(135deg,#34d399,#059669)", color: "#fff", flex: 2, fontWeight: 700 }}>
            Save Reading
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddReadingModal;