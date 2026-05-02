export const RANGES = {
  LOW: { max: 70, label: "Low", color: "#3b82f6" },
  TARGET: { min: 70, max: 180, label: "In Range", color: "#22c55e" },
  HIGH: { min: 180, label: "High", color: "#ef4444" },
};

// ─── Shared Styles ────────────────────────────────────────────────────────────
export const inputStyle = {
  background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 10, padding: "10px 12px", color: "#f1f5f9", fontSize: 14,
  outline: "none", width: "100%", boxSizing: "border-box",
  colorScheme: "dark"
};
export const btnStyle = {
  padding: "11px 20px", borderRadius: 12, border: "none", cursor: "pointer",
  fontSize: 14, transition: "opacity 0.2s"
};
export const cardStyle = {
  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 16, padding: 20
};

export const MEAL_TYPES = ["Breakfast", "Lunch", "Dinner", "Snack", "Fasting"];

export const READING_TYPES = ["Before Meal", "After Meal", "Fasting", "Bedtime", "Random"];

export const SAMPLE_DATA = [
  { id: 1, date: "2025-04-25", time: "07:30", glucose: 95, type: "Before Meal", meal: "Breakfast", mealDesc: "Oats with milk", notes: "" },
  { id: 2, date: "2025-04-25", time: "09:30", glucose: 145, type: "After Meal", meal: "Breakfast", mealDesc: "Oats with milk", notes: "" },
  { id: 3, date: "2025-04-25", time: "12:45", glucose: 88, type: "Before Meal", meal: "Lunch", mealDesc: "Dal rice sabji", notes: "" },
  { id: 4, date: "2025-04-25", time: "14:45", glucose: 162, type: "After Meal", meal: "Lunch", mealDesc: "Dal rice sabji", notes: "" },
  { id: 5, date: "2025-04-25", time: "19:00", glucose: 79, type: "Before Meal", meal: "Dinner", mealDesc: "Roti sabji", notes: "" },
  { id: 6, date: "2025-04-25", time: "21:00", glucose: 198, type: "After Meal", meal: "Dinner", mealDesc: "Roti sabji", notes: "Ate more than usual" },
  { id: 7, date: "2025-04-26", time: "06:45", glucose: 105, type: "Fasting", meal: "Fasting", mealDesc: "", notes: "" },
  { id: 8, date: "2025-04-26", time: "08:00", glucose: 110, type: "Before Meal", meal: "Breakfast", mealDesc: "Idli sambar", notes: "" },
  { id: 9, date: "2025-04-26", time: "10:00", glucose: 152, type: "After Meal", meal: "Breakfast", mealDesc: "Idli sambar", notes: "" },
  { id: 10, date: "2025-04-26", time: "13:00", glucose: 92, type: "Before Meal", meal: "Lunch", mealDesc: "Salad + chapati", notes: "" },
  { id: 11, date: "2025-04-26", time: "15:00", glucose: 172, type: "After Meal", meal: "Lunch", mealDesc: "Salad + chapati", notes: "" },
  { id: 12, date: "2025-04-26", time: "20:00", glucose: 85, type: "Before Meal", meal: "Dinner", mealDesc: "Khichdi", notes: "" },
  { id: 13, date: "2025-04-26", time: "22:00", glucose: 130, type: "After Meal", meal: "Dinner", mealDesc: "Khichdi", notes: "" },
  { id: 14, date: "2025-04-27", time: "07:00", glucose: 62, type: "Fasting", meal: "Fasting", mealDesc: "", notes: "Felt dizzy" },
  { id: 15, date: "2025-04-27", time: "08:15", glucose: 100, type: "Before Meal", meal: "Breakfast", mealDesc: "Poha", notes: "" },
  { id: 16, date: "2025-04-27", time: "10:15", glucose: 195, type: "After Meal", meal: "Breakfast", mealDesc: "Poha + juice", notes: "Had extra juice" },
  { id: 17, date: "2025-04-27", time: "13:30", glucose: 115, type: "Before Meal", meal: "Lunch", mealDesc: "Biryani", notes: "" },
  { id: 18, date: "2025-04-27", time: "15:30", glucose: 230, type: "After Meal", meal: "Lunch", mealDesc: "Biryani", notes: "Spike after biryani" },
  { id: 19, date: "2025-04-28", time: "07:15", glucose: 98, type: "Fasting", meal: "Fasting", mealDesc: "", notes: "" },
  { id: 20, date: "2025-04-28", time: "12:00", glucose: 76, type: "Before Meal", meal: "Lunch", mealDesc: "Salad", notes: "" },
  { id: 21, date: "2025-04-28", time: "14:00", glucose: 155, type: "After Meal", meal: "Lunch", mealDesc: "Salad", notes: "" },
  { id: 22, date: "2025-04-28", time: "19:30", glucose: 90, type: "Before Meal", meal: "Dinner", mealDesc: "Dosa", notes: "" },
  { id: 23, date: "2025-04-28", time: "21:30", glucose: 175, type: "After Meal", meal: "Dinner", mealDesc: "Dosa", notes: "" },
];