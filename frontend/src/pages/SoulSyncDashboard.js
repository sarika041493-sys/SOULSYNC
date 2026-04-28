import { useState } from "react";

const moods = [
  { label: "Happy", emoji: "😊", color: "#f5c518" },
  { label: "Calm", emoji: "🌊", color: "#4ecdc4" },
  { label: "Bold", emoji: "🔥", color: "#ff6b35" },
  { label: "Sad", emoji: "🌧️", color: "#a0aec0" },
  { label: "Hype", emoji: "⚡", color: "#a8ff3e" },
  { label: "Reflective", emoji: "🌙", color: "#c084fc" },
];

const navItems = [
  { label: "Dashboard", icon: "🏠", active: true },
  { label: "Mood Board", icon: "🎨" },
  { label: "Products", icon: "🛒" },
  { label: "Study Tools", icon: "📚" },
];

const analyticsItems = [
  { label: "Charts", icon: "📊" },
  { label: "Progress", icon: "📈" },
  { label: "Settings", icon: "⚙️" },
];

const products = [
  {
    mood: "HAPPY",
    moodColor: "#f5c518",
    icon: "🎧",
    name: "Focus Beats Pro",
    desc: "Uplifting lo-fi playlist for energetic study sessions",
    price: "¥2,400",
    bg: "#1a1a2e",
  },
  {
    mood: "CALM",
    moodColor: "#4ecdc4",
    icon: "🕯️",
    name: "Zen Desk Kit",
    desc: "Aromatherapy set to keep your workspace serene",
    price: "¥3,100",
    bg: "#0f2027",
  },
  {
    mood: "HYPE",
    moodColor: "#a8ff3e",
    icon: "⚡",
    name: "Energy Booster Bundle",
    desc: "Nootropic drinks + snacks for peak performance",
    price: "¥1,800",
    bg: "#1a2a1a",
  },
  {
    mood: "SAD",
    moodColor: "#a0aec0",
    icon: "📖",
    name: "Comfort Read Set",
    desc: "Cozy fiction + warm tea blend for gentle days",
    price: "¥2,200",
    bg: "#1a1a2e",
  },
  {
    mood: "BOLD",
    moodColor: "#ff6b35",
    icon: "🏋️",
    name: "Power Study Chair",
    desc: "Ergonomic posture seat for long bold sessions",
    price: "¥8,900",
    bg: "#2a1a1a",
  },
  {
    mood: "REFLECTIVE",
    moodColor: "#c084fc",
    icon: "🌙",
    name: "Journal & Pen Set",
    desc: "Mindful journaling kit for late-night thoughts",
    price: "¥1,500",
    bg: "#1a1a2a",
  },
];

const moodDist = [
  { label: "Happy", pct: 30, color: "#f5c518" },
  { label: "Calm", pct: 20, color: "#4ecdc4" },
  { label: "Hype", pct: 18, color: "#a8ff3e" },
  { label: "Reflective", pct: 16, color: "#c084fc" },
  { label: "Sad", pct: 10, color: "#a0aec0" },
  { label: "Bold", pct: 6, color: "#ff6b35" },
];

const focusByMood = [
  { label: "Happy", pct: 88, color: "#f5c518" },
  { label: "Hype", pct: 82, color: "#a8ff3e" },
  { label: "Calm", pct: 79, color: "#4ecdc4" },
  { label: "Reflective", pct: 71, color: "#c084fc" },
  { label: "Sad", pct: 54, color: "#a0aec0" },
];

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const weekColors = ["#4ecdc4", "#4ecdc4", "#c084fc", "#f5c518", "#4ecdc4", "#a0aec0", "#a0aec0"];

// Donut chart segments
function DonutChart() {
  const total = 100;
  const radius = 60;
  const cx = 80;
  const cy = 80;
  const strokeWidth = 18;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;
  const segments = moodDist.map((m) => {
    const dash = (m.pct / total) * circumference;
    const gap = circumference - dash;
    const seg = { ...m, dash, gap, offset };
    offset += dash + 1.5;
    return seg;
  });

  return (
    <svg width="160" height="160" viewBox="0 0 160 160">
      {segments.map((s, i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke={s.color}
          strokeWidth={strokeWidth}
          strokeDasharray={`${s.dash - 1.5} ${s.gap + 1.5}`}
          strokeDashoffset={-s.offset + circumference / 4}
          style={{ transition: "all 0.3s" }}
        />
      ))}
      <text x={cx} y={cy - 8} textAnchor="middle" fill="#fff" fontSize="11" opacity="0.6">
        This Week
      </text>
      <text x={cx} y={cy + 10} textAnchor="middle" fill="#fff" fontSize="16" fontWeight="bold">
        42 hrs
      </text>
    </svg>
  );
}

// Calendar grid for April 2026
function StreakCalendar() {
  // April 2026: starts Tuesday (day index 2), 30 days
  const startDay = 2; // 0=Sun
  const daysInMonth = 30;
  const activeStreak = Array.from({ length: 12 }, (_, i) => 30 - i); // last 12 days

  const cells = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px" }}>
      {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
        <div key={i} style={{ textAlign: "center", fontSize: "10px", color: "#555", paddingBottom: "2px" }}>
          {d}
        </div>
      ))}
      {cells.map((day, i) => (
        <div
          key={i}
          style={{
            height: "28px",
            borderRadius: "6px",
            background: day && activeStreak.includes(day) ? "#7c6ef5" : day ? "#2a2a3a" : "transparent",
            opacity: day ? 1 : 0,
          }}
        />
      ))}
    </div>
  );
}

export default function SoulSyncDashboard() {
  const [selectedMood, setSelectedMood] = useState("Happy");

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      background: "#0d0d14",
      color: "#fff",
      fontFamily: "'Segoe UI', sans-serif",
      fontSize: "14px",
    }}>
      {/* Sidebar */}
      <div style={{
        width: "200px",
        minHeight: "100vh",
        background: "#0d0d14",
        borderRight: "1px solid #1e1e2e",
        padding: "24px 0",
        flexShrink: 0,
      }}>
        {/* Logo */}
        <div style={{ padding: "0 20px 28px" }}>
          <div style={{ fontSize: "20px", fontWeight: "800", letterSpacing: "1px" }}>
            <span style={{ color: "#fff" }}>SOUL</span>
            <span style={{ color: "#7c6ef5" }}>SYNC</span>
          </div>
          <div style={{ fontSize: "10px", color: "#555", marginTop: "2px" }}>• RAKUTEN</div>
        </div>

        <div style={{ padding: "0 12px", marginBottom: "8px" }}>
          <div style={{ fontSize: "10px", color: "#444", letterSpacing: "1px", marginBottom: "8px", paddingLeft: "8px" }}>MENU</div>
          {navItems.map((item) => (
            <div key={item.label} style={{
              display: "flex", alignItems: "center", gap: "10px",
              padding: "10px 12px", borderRadius: "10px", cursor: "pointer",
              background: item.active ? "#1e1b3a" : "transparent",
              color: item.active ? "#fff" : "#666",
              marginBottom: "2px",
            }}>
              <span style={{ fontSize: "16px" }}>{item.icon}</span>
              <span style={{ fontSize: "13px", fontWeight: item.active ? "600" : "400" }}>{item.label}</span>
            </div>
          ))}
        </div>

        <div style={{ padding: "16px 12px 0", marginTop: "8px" }}>
          <div style={{ fontSize: "10px", color: "#444", letterSpacing: "1px", marginBottom: "8px", paddingLeft: "8px" }}>ANALYTICS</div>
          {analyticsItems.map((item) => (
            <div key={item.label} style={{
              display: "flex", alignItems: "center", gap: "10px",
              padding: "10px 12px", borderRadius: "10px", cursor: "pointer",
              color: "#666", marginBottom: "2px",
            }}>
              <span style={{ fontSize: "16px" }}>{item.icon}</span>
              <span style={{ fontSize: "13px" }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "24px 28px", overflowY: "auto" }}>
        {/* Top bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <div>
            <div style={{ fontSize: "22px", fontWeight: "700" }}>Good afternoon, Aryan 👋</div>
            <div style={{ color: "#666", fontSize: "13px", marginTop: "2px" }}>Your mood today shapes your study experience</div>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <div style={{
              background: "#1a1a2a", border: "1px solid #2a2a3a",
              borderRadius: "20px", padding: "8px 16px",
              color: "#555", fontSize: "13px", display: "flex", alignItems: "center", gap: "8px",
            }}>
              🔍 <span>Search products...</span>
            </div>
            <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#1a1a2a", border: "1px solid #2a2a3a", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>🔔</div>
            <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#1a1a2a", border: "1px solid #2a2a3a", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>🌙</div>
          </div>
        </div>

        {/* Mood selector */}
        <div style={{ marginBottom: "24px" }}>
          <div style={{ fontSize: "11px", color: "#666", letterSpacing: "1px", marginBottom: "12px" }}>HOW ARE YOU FEELING RIGHT NOW?</div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {moods.map((m) => (
              <button
                key={m.label}
                onClick={() => setSelectedMood(m.label)}
                style={{
                  padding: "9px 18px",
                  borderRadius: "24px",
                  border: selectedMood === m.label ? `2px solid ${m.color}` : "2px solid #2a2a3a",
                  background: selectedMood === m.label
                    ? m.label === "Happy" ? "#f5c518" : m.label === "Bold" ? "#ff6b35" : "transparent"
                    : "transparent",
                  color: selectedMood === m.label && (m.label === "Happy") ? "#000" : "#fff",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontWeight: "600",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  transition: "all 0.2s",
                }}
              >
                <span>{m.emoji}</span> {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "28px" }}>
          {[
            { label: "Study Streak", val: "12", sub: "↑ 3 days this week", valColor: "#f5c518" },
            { label: "Items Saved", val: "48", sub: "↑ 5 new today", valColor: "#4ecdc4" },
            { label: "Mood Sessions", val: "27", sub: "↑ 2 this week", valColor: "#c084fc" },
            { label: "Focus Score", val: "84%", sub: "↑ from 76%", valColor: "#a8ff3e" },
          ].map((s) => (
            <div key={s.label} style={{
              background: "#131320",
              border: "1px solid #1e1e2e",
              borderRadius: "16px",
              padding: "20px",
            }}>
              <div style={{ color: "#555", fontSize: "12px", marginBottom: "10px" }}>{s.label}</div>
              <div style={{ fontSize: "32px", fontWeight: "800", color: s.valColor, marginBottom: "6px" }}>{s.val}</div>
              <div style={{ color: "#3a9e5f", fontSize: "12px" }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Products + Mood Distribution */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "24px", marginBottom: "24px" }}>
          {/* Products */}
          <div>
            <div style={{ fontSize: "11px", color: "#666", letterSpacing: "1px", marginBottom: "16px" }}>
              RECOMMENDED FOR YOUR MOOD · HAPPY 😊
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
              {products.map((p) => (
                <div key={p.name} style={{
                  background: p.bg,
                  border: `1px solid #1e1e2e`,
                  borderRadius: "16px",
                  padding: "16px",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px" }}>
                    <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: p.moodColor }} />
                    <span style={{ fontSize: "10px", color: "#888", fontWeight: "600", letterSpacing: "0.5px" }}>{p.mood}</span>
                  </div>
                  <div style={{ fontSize: "28px", marginBottom: "12px" }}>{p.icon}</div>
                  <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "8px", lineHeight: "1.3" }}>{p.name}</div>
                  <div style={{ fontSize: "11px", color: "#666", marginBottom: "14px", lineHeight: "1.5" }}>{p.desc}</div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ color: p.moodColor, fontWeight: "700", fontSize: "15px" }}>{p.price}</span>
                    <span style={{ color: p.moodColor, fontSize: "18px", cursor: "pointer" }}>+</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mood Distribution */}
          <div style={{
            background: "#131320",
            border: "1px solid #1e1e2e",
            borderRadius: "16px",
            padding: "20px",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <div style={{ fontWeight: "700", fontSize: "15px" }}>Mood Distribution</div>
              <div style={{ fontSize: "11px", color: "#7c6ef5", cursor: "pointer" }}>View full charts →</div>
            </div>

            <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
              <DonutChart />
            </div>

            {moodDist.map((m) => (
              <div key={m.label} style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: m.color }} />
                  <span style={{ fontSize: "12px", color: "#aaa" }}>{m.label}</span>
                </div>
                <span style={{ fontSize: "12px", color: m.color, fontWeight: "700" }}>{m.pct}%</span>
              </div>
            ))}

            <div style={{ marginTop: "20px", paddingTop: "16px", borderTop: "1px solid #1e1e2e" }}>
              <div style={{ fontSize: "11px", color: "#555", marginBottom: "12px" }}>Avg. Focus by Mood</div>
              {focusByMood.map((m) => (
                <div key={m.label} style={{ marginBottom: "10px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                    <span style={{ fontSize: "11px", color: "#777" }}>{m.label}</span>
                    <span style={{ fontSize: "11px", color: "#aaa" }}>{m.pct}%</span>
                  </div>
                  <div style={{ height: "6px", background: "#1e1e2e", borderRadius: "3px" }}>
                    <div style={{ height: "100%", width: `${m.pct}%`, background: m.color, borderRadius: "3px" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          {/* Weekly Study Sessions */}
          <div style={{
            background: "#131320",
            border: "1px solid #1e1e2e",
            borderRadius: "16px",
            padding: "20px",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
              <div style={{ fontWeight: "700", fontSize: "15px" }}>Weekly Study Sessions</div>
              <div style={{ fontSize: "11px", color: "#7c6ef5", cursor: "pointer" }}>Full report →</div>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", height: "80px", marginBottom: "12px" }}>
              {weekDays.map((d, i) => {
                const heights = [55, 70, 45, 60, 75, 30, 20];
                return (
                  <div key={d} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", flex: 1 }}>
                    <div style={{
                      width: "100%",
                      maxWidth: "28px",
                      height: `${heights[i]}px`,
                      background: weekColors[i],
                      borderRadius: "4px 4px 0 0",
                      opacity: 0.8,
                    }} />
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              {weekDays.map((d) => (
                <div key={d} style={{ flex: 1, textAlign: "center", fontSize: "11px", color: "#555" }}>{d}</div>
              ))}
            </div>
          </div>

          {/* Study Streak */}
          <div style={{
            background: "#131320",
            border: "1px solid #1e1e2e",
            borderRadius: "16px",
            padding: "20px",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <div style={{ fontWeight: "700", fontSize: "15px" }}>Study Streak — April 2026</div>
              <div style={{ fontSize: "11px", color: "#7c6ef5", cursor: "pointer" }}>View progress →</div>
            </div>
            <StreakCalendar />
            <div style={{ marginTop: "16px", fontSize: "12px", color: "#777" }}>
              🔥 12-day streak · Keep it up!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}