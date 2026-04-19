import React from "react";
import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Area,
} from "recharts";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .ac-outer {
    width: 100%;
    font-family: 'Plus Jakarta Sans', sans-serif;
    background: #ffffff;
    border: 1px solid rgba(99,102,241,0.1);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 1px 2px rgba(0,0,0,0.04), 0 8px 28px rgba(99,102,241,0.08);
  }

  /* ── TOP BAR ── */
  .ac-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 24px 0;
  }

  .ac-topbar-left {}

  .ac-eyebrow {
    font-size: 10.5px; font-weight: 700;
    letter-spacing: 1.8px; text-transform: uppercase;
    color: #6366f1; margin-bottom: 4px;
  }

  .ac-chart-title {
    font-size: 16px; font-weight: 800;
    color: #0f172a; letter-spacing: -0.4px;
  }

  .ac-topbar-right {
    display: flex; gap: 10px; align-items: center;
  }

  /* ── STAT PILLS ── */
  .ac-stat-pill {
    display: flex; flex-direction: column; align-items: flex-end;
    background: #f8faff;
    border: 1px solid rgba(99,102,241,0.1);
    border-radius: 12px;
    padding: 8px 14px;
    min-width: 80px;
  }

  .ac-stat-pill-label {
    font-size: 10px; font-weight: 700;
    color: #94a3b8; text-transform: uppercase;
    letter-spacing: 0.8px; margin-bottom: 2px;
  }

  .ac-stat-pill-value {
    font-size: 17px; font-weight: 800;
    color: #0f172a; letter-spacing: -0.6px;
  }

  .ac-stat-pill-value.green { color: #16a34a; }
  .ac-stat-pill-value.indigo { color: #6366f1; }

  /* ── LEGEND ── */
  .ac-legend {
    display: flex; align-items: center; gap: 6px;
    padding: 0 24px 0;
    margin-top: 14px;
  }

  .ac-legend-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: linear-gradient(135deg, #6366f1, #818cf8);
    flex-shrink: 0;
  }

  .ac-legend-line {
    width: 20px; height: 2.5px;
    background: linear-gradient(90deg, #6366f1, #818cf8);
    border-radius: 4px;
  }

  .ac-legend-label {
    font-size: 11.5px; font-weight: 600; color: #64748b;
  }

  /* ── CHART AREA ── */
  .ac-chart-area {
    padding: 10px 8px 4px 0;
  }

  /* ── BOTTOM BAR ── */
  .ac-bottombar {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 24px 18px;
    border-top: 1px solid #f1f5f9;
    margin-top: 2px;
  }

  .ac-bottom-note {
    display: flex; align-items: center; gap: 6px;
    font-size: 11.5px; font-weight: 600; color: #94a3b8;
  }

  .ac-trend-badge {
    display: inline-flex; align-items: center; gap: 5px;
    background: #f0fdf4; border: 1px solid #bbf7d0;
    color: #16a34a; padding: 4px 10px;
    border-radius: 100px; font-size: 11px; font-weight: 700;
  }

  .ac-trend-arrow { font-size: 10px; }
`;

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "#0f172a",
      border: "1px solid rgba(255,255,255,0.06)",
      borderRadius: "14px",
      padding: "14px 18px",
      boxShadow: "0 12px 32px rgba(0,0,0,0.22)",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      minWidth: "120px",
    }}>
      <div style={{
        fontSize: "9.5px", fontWeight: 700, color: "#4a5568",
        textTransform: "uppercase", letterSpacing: "1.5px",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        paddingBottom: "8px", marginBottom: "10px",
      }}>
        {label}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
        <div style={{
          width: "9px", height: "9px", borderRadius: "50%",
          background: "linear-gradient(135deg, #6366f1, #818cf8)",
          flexShrink: 0,
          boxShadow: "0 0 6px rgba(99,102,241,0.6)",
        }} />
        <div>
          <div style={{ fontSize: "18px", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.5px", lineHeight: 1 }}>
            {payload[0].value}
          </div>
          <div style={{ fontSize: "10px", fontWeight: 600, color: "#475569", marginTop: "2px" }}>hours worked</div>
        </div>
      </div>
    </div>
  );
};

function AttendanceChart({ data }) {
  const maxHours = data?.length > 0 ? Math.max(...data.map(d => d.hours), 8) : 8;
  const avgHours = data?.length > 0
    ? (data.reduce((s, d) => s + d.hours, 0) / data.length).toFixed(1)
    : "0.0";
  const peakHours = data?.length > 0 ? Math.max(...data.map(d => d.hours)) : 0;

  return (
    <>
      <style>{styles}</style>

      <div className="ac-outer">

        {/* TOP BAR */}
        <div className="ac-topbar">
          <div className="ac-topbar-left">
            <div className="ac-eyebrow">Weekly Overview</div>
            <div className="ac-chart-title">Attendance Trend</div>
          </div>

          <div className="ac-topbar-right">
            <div className="ac-stat-pill">
              <span className="ac-stat-pill-label">Avg</span>
              <span className="ac-stat-pill-value indigo">{avgHours}h</span>
            </div>
            <div className="ac-stat-pill">
              <span className="ac-stat-pill-label">Peak</span>
              <span className="ac-stat-pill-value green">{peakHours}h</span>
            </div>
          </div>
        </div>

        {/* LEGEND */}
        <div className="ac-legend">
          <div className="ac-legend-dot" />
          <div className="ac-legend-line" />
          <span className="ac-legend-label">Daily Hours Worked</span>
        </div>

        {/* CHART */}
        <div className="ac-chart-area">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data} margin={{ top: 12, right: 20, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="ac-line-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%"   stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#a5b4fc" />
                </linearGradient>
                <linearGradient id="ac-area-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#6366f1" stopOpacity={0.14} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0}    />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="4 4" vertical={false}
                stroke="#f1f5f9" strokeWidth={1}
              />

              <XAxis
                dataKey="name" axisLine={false} tickLine={false}
                tick={{ fill: "#94a3b8", fontSize: 11.5, fontWeight: 600,
                        fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                dy={10}
              />

              <YAxis
                axisLine={false} tickLine={false}
                domain={[0, Math.ceil(maxHours + 1)]}
                tick={{ fill: "#94a3b8", fontSize: 11.5, fontWeight: 600,
                        fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                tickFormatter={(v) => `${v}h`}
              />

              <Tooltip
                content={<CustomTooltip />}
                cursor={{ stroke: "#e0e7ff", strokeWidth: 1.5, strokeDasharray: "4 4" }}
              />

              <Area
                type="monotone" dataKey="hours"
                stroke="none" fillOpacity={1}
                fill="url(#ac-area-grad)"
                animationDuration={1600}
              />

              <Line
                type="monotone" dataKey="hours"
                stroke="url(#ac-line-grad)" strokeWidth={2.5}
                dot={{ r: 4, fill: "#ffffff", strokeWidth: 2.5, stroke: "#6366f1" }}
                activeDot={{
                  r: 7, strokeWidth: 0,
                  fill: "#6366f1",
                  style: { filter: "drop-shadow(0 0 6px rgba(99,102,241,0.55))" }
                }}
                animationDuration={1600}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* BOTTOM BAR */}
        <div className="ac-bottombar">
          <span className="ac-bottom-note">
            📅 Mon – Fri · This Week
          </span>
          <span className="ac-trend-badge">
            <span className="ac-trend-arrow">↑</span> On Track
          </span>
        </div>

      </div>
    </>
  );
}

export default AttendanceChart;