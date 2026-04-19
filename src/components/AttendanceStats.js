import React from "react";
function AttendanceStats({ employees = [], presentToday = 0, absentToday = 0, averageHours = 0, totalActiveMembers = 0 }) {
  
  // ADD THIS
  console.log("AttendanceStats props:", { employees, presentToday, absentToday, averageHours, totalActiveMembers });
  // ✅ FIXED: Use totalActiveMembers from API, fallback to employees.length
  const total = totalActiveMembers > 0 ? totalActiveMembers : employees.length;

  const presencePercentage = total > 0 ? Math.round((presentToday / total) * 100) : 0;
  const absencePercentage  = total > 0 ? Math.round((absentToday  / total) * 100) : 0;
  const hoursPercentage    = Math.min(Math.round((parseFloat(averageHours) / 9) * 100), 100);
  
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:wght@400;500;600&display=swap');

        #unique-stats-wrapper {
          font-family: 'DM Sans', sans-serif;
        }

        .stat-card {
          position: relative;
          overflow: hidden;
          border-radius: 28px;
          padding: 36px 32px 28px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          color: #ffffff;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
          cursor: default;
        }

        .stat-card:hover { transform: translateY(-6px) scale(1.01); }

        .stat-card.indigo {
          background: linear-gradient(145deg, #6366f1 0%, #4f46e5 50%, #4338ca 100%);
          box-shadow:
            0 24px 40px -8px rgba(99, 102, 241, 0.35),
            0 0 0 1px rgba(255,255,255,0.12) inset,
            0 1px 0 rgba(255,255,255,0.25) inset;
        }
        .stat-card.emerald {
          background: linear-gradient(145deg, #10b981 0%, #059669 50%, #047857 100%);
          box-shadow:
            0 24px 40px -8px rgba(16, 185, 129, 0.35),
            0 0 0 1px rgba(255,255,255,0.12) inset,
            0 1px 0 rgba(255,255,255,0.25) inset;
        }
        .stat-card.rose {
          background: linear-gradient(145deg, #f87171 0%, #ef4444 50%, #b91c1c 100%);
          box-shadow:
            0 24px 40px -8px rgba(239, 68, 68, 0.35),
            0 0 0 1px rgba(255,255,255,0.12) inset,
            0 1px 0 rgba(255,255,255,0.25) inset;
        }
        .stat-card.amber {
          background: linear-gradient(145deg, #f59e0b 0%, #d97706 50%, #b45309 100%);
          box-shadow:
            0 24px 40px -8px rgba(245, 158, 11, 0.35),
            0 0 0 1px rgba(255,255,255,0.12) inset,
            0 1px 0 rgba(255,255,255,0.25) inset;
        }

        .stat-card:hover.indigo  { box-shadow: 0 32px 56px -8px rgba(99, 102, 241, 0.5),  0 0 0 1px rgba(255,255,255,0.15) inset; }
        .stat-card:hover.emerald { box-shadow: 0 32px 56px -8px rgba(16, 185, 129, 0.5),  0 0 0 1px rgba(255,255,255,0.15) inset; }
        .stat-card:hover.rose    { box-shadow: 0 32px 56px -8px rgba(239, 68, 68, 0.5),   0 0 0 1px rgba(255,255,255,0.15) inset; }
        .stat-card:hover.amber   { box-shadow: 0 32px 56px -8px rgba(245, 158, 11, 0.5),  0 0 0 1px rgba(255,255,255,0.15) inset; }

        .stat-label {
          font-size: 11px; font-weight: 600;
          text-transform: uppercase; letter-spacing: 2px;
          opacity: 0.75; font-family: 'DM Sans', sans-serif;
        }

        .stat-number {
          font-family: 'Syne', sans-serif;
          font-size: 64px; font-weight: 900;
          margin: 4px 0 0; line-height: 1;
          letter-spacing: -2px;
          text-shadow: 0 2px 12px rgba(0,0,0,0.15);
        }

        .stat-number-hours {
          font-family: 'Syne', sans-serif;
          font-size: 52px; font-weight: 900;
          margin: 4px 0 0; line-height: 1;
          letter-spacing: -2px;
          text-shadow: 0 2px 12px rgba(0,0,0,0.15);
        }

        .stat-subtitle {
          font-size: 13px; font-weight: 500;
          opacity: 0.7; margin-top: 2px; letter-spacing: 0.2px;
        }

        .stat-row { display: flex; align-items: center; gap: 14px; }

        .stat-pill {
          font-family: 'Syne', sans-serif;
          font-size: 13px; font-weight: 800;
          background: rgba(255,255,255,0.18);
          backdrop-filter: blur(8px);
          padding: 6px 14px; border-radius: 100px;
          border: 1px solid rgba(255,255,255,0.2);
          letter-spacing: 0.5px;
        }

        .progress-track {
          height: 6px; width: 100%;
          background: rgba(0,0,0,0.15);
          border-radius: 100px; margin-top: 16px; overflow: hidden;
        }

        .progress-fill {
          height: 100%; border-radius: 100px;
          background: rgba(255,255,255,0.85);
          box-shadow: 0 0 12px rgba(255,255,255,0.4);
          transition: width 1.2s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .orb {
          position: absolute; border-radius: 50%;
          background: rgba(255,255,255,0.06); pointer-events: none;
        }
        .orb-1 { width: 100px; height: 100px; right: -20px; top: -20px; }
        .orb-2 { width: 60px;  height: 60px;  right: 30px;  bottom: -15px; background: rgba(255,255,255,0.04); }
        .orb-3 { width: 30px;  height: 30px;  left: 20px;   bottom: 20px;  background: rgba(255,255,255,0.08); }

        .stat-card::after {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%);
          transform: translateX(-100%);
          transition: transform 0.6s ease;
          border-radius: inherit;
        }
        .stat-card:hover::after { transform: translateX(100%); }
      `}</style>

      <div id="unique-stats-wrapper" style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "24px",
        width: "100%",
        padding: "20px 0",
      }}>

        {/* CARD 1: INDIGO — TOTAL STAFF */}
        <section className="stat-card indigo">
          <div className="orb orb-1" /><div className="orb orb-2" /><div className="orb orb-3" />
          <span className="stat-label">Total Staff</span>
          {/* ✅ FIXED: Shows totalActiveMembers from API, not employees.length */}
          <h2 className="stat-number">{total}</h2>
          <div className="stat-subtitle">Active Members</div>
        </section>

        {/* CARD 2: EMERALD — PRESENT TODAY */}
        <section className="stat-card emerald">
          <div className="orb orb-1" /><div className="orb orb-2" /><div className="orb orb-3" />
          <span className="stat-label">Present Now</span>
          <div className="stat-row">
            <h2 className="stat-number">{presentToday}</h2>
            {/* ✅ FIXED: presencePercentage now uses correct total */}
            <span className="stat-pill">{presencePercentage}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${presencePercentage}%` }} />
          </div>
        </section>

        {/* CARD 3: ROSE — ABSENT TODAY */}
        <section className="stat-card rose">
          <div className="orb orb-1" /><div className="orb orb-2" /><div className="orb orb-3" />
          <span className="stat-label">Absent Today</span>
          <div className="stat-row">
            {/* ✅ FIXED: Now correctly shows absentToday from analytics API */}
            <h2 className="stat-number">{absentToday}</h2>
            <span className="stat-pill">{absencePercentage}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${absencePercentage}%`, opacity: 0.8 }} />
          </div>
        </section>

        {/* CARD 4: AMBER — AVG HOURS */}
        <section className="stat-card amber">
          <div className="orb orb-1" /><div className="orb orb-2" /><div className="orb orb-3" />
          <span className="stat-label">Avg Hours Today</span>
          <div className="stat-row">
            <h2 className="stat-number-hours">{averageHours}h</h2>
            <span className="stat-pill">{hoursPercentage}%</span>
          </div>
          <div className="stat-subtitle">of 9hr workday</div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${hoursPercentage}%` }} />
          </div>
        </section>

      </div>
    </>
  );
}

export default AttendanceStats;