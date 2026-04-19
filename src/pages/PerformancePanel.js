import React, { useState, useEffect, useCallback } from "react";

const ADD_API       = "https://9o8mhyuui4.execute-api.ap-south-1.amazonaws.com/admin/performance";
const GET_API       = "https://9o8mhyuui4.execute-api.ap-south-1.amazonaws.com/admin/performance/";
const DASHBOARD_API = "https://9o8mhyuui4.execute-api.ap-south-1.amazonaws.com/admin/dashboard";
const TOP_API       = "https://9o8mhyuui4.execute-api.ap-south-1.amazonaws.com/admin/top-performers";
const LOW_API       = "https://9o8mhyuui4.execute-api.ap-south-1.amazonaws.com/admin/low-performers";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .pp-root {
    font-family: 'Plus Jakarta Sans', sans-serif;
    background: #f0f4ff;
    min-height: 100vh;
    padding: 40px;
    background-image:
      radial-gradient(ellipse at 10% 0%,   rgba(99,102,241,0.08) 0%, transparent 50%),
      radial-gradient(ellipse at 90% 100%, rgba(139,92,246,0.06) 0%, transparent 50%);
  }

  /* ── HEADER ── */
  .pp-header { margin-bottom: 32px; }
  .pp-eyebrow {
    font-size: 11px; font-weight: 700; letter-spacing: 2px;
    text-transform: uppercase; color: #6366f1; margin-bottom: 6px;
  }
  .pp-title {
    font-size: 28px; font-weight: 800; color: #0f172a;
    letter-spacing: -0.8px; line-height: 1.1;
  }
  .pp-sub { font-size: 14px; color: #94a3b8; margin-top: 5px; font-weight: 500; }

  /* ── STAT GRID ── */
  .pp-stat-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 18px;
    margin-bottom: 32px;
  }

  .pp-stat-card {
    background: #ffffff;
    border: 1px solid rgba(99,102,241,0.1);
    border-radius: 18px;
    padding: 22px;
    display: flex; align-items: center; gap: 16px;
    box-shadow: 0 1px 2px rgba(0,0,0,0.04), 0 6px 20px rgba(99,102,241,0.06);
    position: relative; overflow: hidden;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .pp-stat-card:hover { transform: translateY(-2px); box-shadow: 0 4px 24px rgba(99,102,241,0.12); }

  .pp-stat-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 3px;
    border-radius: 18px 18px 0 0;
  }
  .pp-stat-card.c-indigo::before  { background: linear-gradient(90deg, #6366f1, #818cf8); }
  .pp-stat-card.c-green::before   { background: linear-gradient(90deg, #10b981, #34d399); }
  .pp-stat-card.c-amber::before   { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
  .pp-stat-card.c-red::before     { background: linear-gradient(90deg, #ef4444, #f87171); }

  .pp-stat-icon {
    width: 46px; height: 46px; border-radius: 13px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; flex-shrink: 0;
  }
  .pp-stat-icon.c-indigo { background: rgba(99,102,241,0.1); }
  .pp-stat-icon.c-green  { background: rgba(16,185,129,0.1); }
  .pp-stat-icon.c-amber  { background: rgba(245,158,11,0.1); }
  .pp-stat-icon.c-red    { background: rgba(239,68,68,0.1);  }

  .pp-stat-label { font-size: 11px; font-weight: 700; color: #94a3b8; letter-spacing: 0.8px; text-transform: uppercase; }
  .pp-stat-value { font-size: 24px; font-weight: 800; color: #0f172a; letter-spacing: -1px; margin-top: 3px; line-height: 1; }

  /* ── MAIN GRID ── */
  .pp-main-grid {
    display: grid;
    grid-template-columns: 340px 1fr;
    gap: 24px;
    align-items: start;
  }

  /* ── CARDS ── */
  .pp-card {
    background: #ffffff;
    border: 1px solid rgba(99,102,241,0.1);
    border-radius: 20px;
    padding: 28px;
    box-shadow: 0 1px 2px rgba(0,0,0,0.04), 0 8px 28px rgba(99,102,241,0.07);
  }

  .pp-card-title {
    font-size: 15px; font-weight: 700; color: #0f172a;
    letter-spacing: -0.3px; margin-bottom: 20px;
  }

  .pp-card-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 20px;
  }

  /* ── FORM ── */
  .pp-form { display: flex; flex-direction: column; gap: 12px; }

  .pp-input-wrap { position: relative; }
  .pp-input-icon {
    position: absolute; left: 13px; top: 50%; transform: translateY(-50%);
    font-size: 14px; pointer-events: none;
  }
  .pp-input-icon.top { top: 16px; transform: none; }

  .pp-input {
    width: 100%; padding: 12px 14px 12px 38px;
    border-radius: 11px; border: 1.5px solid #e8edf5;
    background: #f8faff; font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 13.5px; font-weight: 500; color: #0f172a; outline: none;
    transition: all 0.2s ease; resize: none;
  }
  .pp-input::placeholder { color: #b0bac8; }
  .pp-input:focus {
    border-color: #6366f1; background: #ffffff;
    box-shadow: 0 0 0 4px rgba(99,102,241,0.1);
  }

  .pp-textarea { height: 82px; padding-top: 12px; }

  .pp-submit-btn {
    padding: 13px; border-radius: 11px; border: none;
    background: linear-gradient(135deg, #6366f1, #818cf8);
    color: #ffffff; font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 14px; font-weight: 700; cursor: pointer;
    box-shadow: 0 4px 14px rgba(99,102,241,0.35);
    transition: all 0.2s ease; margin-top: 4px;
    display: flex; align-items: center; justify-content: center; gap: 8px;
  }
  .pp-submit-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(99,102,241,0.45); }
  .pp-submit-btn:active { transform: translateY(0); }

  /* ── RIGHT COLUMN ── */
  .pp-right { display: flex; flex-direction: column; gap: 24px; }

  /* ── SEARCH ── */
  .pp-search-row { display: flex; gap: 10px; }
  .pp-search-btn {
    padding: 12px 22px; border-radius: 11px; border: none;
    background: linear-gradient(135deg, #0f172a, #1e293b);
    color: #ffffff; font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 13px; font-weight: 700; cursor: pointer;
    white-space: nowrap; display: flex; align-items: center; gap: 7px;
    box-shadow: 0 4px 12px rgba(15,23,42,0.2);
    transition: all 0.2s ease;
  }
  .pp-search-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 18px rgba(15,23,42,0.28); }

  .pp-search-results { margin-top: 20px; }

  /* ── TWO-COL TABLE GRID ── */
  .pp-table-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 20px;
  }

  .pp-table-section-label {
    display: flex; align-items: center; gap: 8px;
    font-size: 13px; font-weight: 700; margin-bottom: 16px;
    padding-bottom: 12px; border-bottom: 1px solid #f1f5f9;
  }
  .pp-label-dot {
    width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0;
  }

  /* ── TABLE ── */
  .pp-table { width: 100%; border-collapse: collapse; font-size: 13px; }

  .pp-table thead th {
    padding: 10px 12px; text-align: left; color: #94a3b8;
    font-weight: 700; text-transform: uppercase; font-size: 10px;
    letter-spacing: 1px; border-bottom: 1px solid #f1f5f9;
    background: #fafbff;
  }

  .pp-table tbody td {
    padding: 13px 12px; border-bottom: 1px solid #f8faff;
    color: #1e293b; vertical-align: middle;
  }
  .pp-table tbody tr:last-child td { border-bottom: none; }
  .pp-table tbody tr:hover td { background: #fafbff; }

  .pp-emp-id   { font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 600; color: #6366f1; }
  .pp-emp-name { font-weight: 600; color: #0f172a; }
  .pp-kpi      { font-size: 12px; color: #64748b; font-weight: 500; }
  .pp-comment  { font-size: 11.5px; color: #64748b; max-width: 160px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  /* ── RATING BADGE ── */
  .pp-rating {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 3px 9px; border-radius: 7px;
    font-size: 12px; font-weight: 800;
  }
  .pp-rating.r5, .pp-rating.r4 { background: #f0fdf4; border: 1px solid #bbf7d0; color: #16a34a; }
  .pp-rating.r3                 { background: #fefce8; border: 1px solid #fde68a; color: #b45309; }
  .pp-rating.r2, .pp-rating.r1 { background: #fef2f2; border: 1px solid #fecaca; color: #b91c1c; }

  /* ── EMPTY ── */
  .pp-empty { text-align: center; padding: 36px 20px; }
  .pp-empty-icon { font-size: 30px; margin-bottom: 10px; opacity: 0.4; }
  .pp-empty-text { font-size: 13px; font-weight: 600; color: #94a3b8; }
`;

/* ── STAT CARD ── */
const StatCard = ({ title, value, icon, color }) => (
  <div className={`pp-stat-card c-${color}`}>
    <div className={`pp-stat-icon c-${color}`}>{icon}</div>
    <div>
      <div className="pp-stat-label">{title}</div>
      <div className="pp-stat-value">{value}</div>
    </div>
  </div>
);

/* ── PERFORMANCE TABLE ── */
const PerformanceTable = ({ data, simple = false }) => (
  <table className="pp-table">
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>KPI</th>
        <th>Rating</th>
        {!simple && <th>Comments</th>}
      </tr>
    </thead>
    <tbody>
      {data.length > 0 ? data.map((emp, i) => {
        const r = Math.floor(emp.Rating);
        return (
          <tr key={i}>
            <td><span className="pp-emp-id">#{emp.EmployeeID}</span></td>
            <td><span className="pp-emp-name">{emp.EmployeeName}</span></td>
            <td><span className="pp-kpi">{emp.KPI}</span></td>
            <td>
              <span className={`pp-rating r${r}`}>
                {emp.Rating >= 4 ? "★" : emp.Rating >= 3 ? "◆" : "▼"} {emp.Rating}
              </span>
            </td>
            {!simple && <td><span className="pp-comment" title={emp.Comments}>{emp.Comments}</span></td>}
          </tr>
        );
      }) : (
        <tr>
          <td colSpan={simple ? 4 : 5}>
            <div className="pp-empty">
              <div className="pp-empty-icon">📭</div>
              <div className="pp-empty-text">No records found</div>
            </div>
          </td>
        </tr>
      )}
    </tbody>
  </table>
);

/* ── MAIN COMPONENT ── */
function PerformancePanel() {
  const [formData, setFormData] = useState({
    EmployeeID: "", EmployeeName: "", Month: "",
    Rating: "", KPI: "", Comments: ""
  });
  const [dashboard, setDashboard] = useState({
    TotalEmployees: 0, TopPerformer: "-", AverageRating: 0, LowPerformers: 0
  });
  const [topPerformers,      setTopPerformers]      = useState([]);
  const [lowPerformers,      setLowPerformers]      = useState([]);
  const [searchId,           setSearchId]           = useState("");
  const [employeePerformance,setEmployeePerformance]= useState([]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const addPerformance = async () => {
    try {
      const res = await fetch(ADD_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, Rating: Number(formData.Rating) }),
      });
      if (!res.ok) throw new Error("Error adding performance");
      alert("Performance added successfully");
      setFormData({ EmployeeID: "", EmployeeName: "", Month: "", Rating: "", KPI: "", Comments: "" });
      loadAllData();
    } catch (err) { alert(err.message); }
  };

  const fetchDashboard      = async () => { try { const d = await (await fetch(DASHBOARD_API)).json(); setDashboard(d);       } catch(e){ console.error(e); } };
  const fetchTopPerformers  = async () => { try { const d = await (await fetch(TOP_API)).json();       setTopPerformers(d);   } catch(e){ console.error(e); } };
  const fetchLowPerformers  = async () => { try { const d = await (await fetch(LOW_API)).json();       setLowPerformers(d);   } catch(e){ console.error(e); } };

  const fetchEmployeePerformance = async () => {
    if (!searchId) return alert("Enter Employee ID");
    try { const d = await (await fetch(GET_API + searchId)).json(); setEmployeePerformance(d); }
    catch { alert("Error fetching performance"); }
  };

  const loadAllData = useCallback(() => {
    fetchDashboard(); fetchTopPerformers(); fetchLowPerformers();
  }, []);

  useEffect(() => { loadAllData(); }, [loadAllData]);

  const FIELDS = [
    { name: "EmployeeID",   placeholder: "Employee ID",         icon: "🪪" },
    { name: "EmployeeName", placeholder: "Employee Name",       icon: "👤" },
    { name: "Month",        placeholder: "Month (e.g. Oct 2024)", icon: "📅" },
    { name: "Rating",       placeholder: "Rating (1 – 5)",      icon: "⭐" },
    { name: "KPI",          placeholder: "KPI Achieved",        icon: "📈" },
  ];

  return (
    <>
      <style>{styles}</style>

      <div className="pp-root">

        {/* ── HEADER ── */}
        <div className="pp-header">
          <div className="pp-eyebrow">HR Module</div>
          <div className="pp-title">Performance Analytics</div>
          <div className="pp-sub">Track, manage, and optimize employee productivity</div>
        </div>

        {/* ── STAT CARDS ── */}
        <div className="pp-stat-grid">
          <StatCard title="Total Staff"    value={dashboard.TotalEmployees}       icon="👥" color="indigo" />
          <StatCard title="Top Star"       value={dashboard.TopPerformer}         icon="⭐" color="green"  />
          <StatCard title="Avg Rating"     value={`${dashboard.AverageRating}/5`} icon="📊" color="amber"  />
          <StatCard title="Action Needed"  value={dashboard.LowPerformers}        icon="⚠️" color="red"    />
        </div>

        {/* ── MAIN GRID ── */}
        <div className="pp-main-grid">

          {/* LEFT — FORM */}
          <div className="pp-card">
            <div className="pp-card-title">📝 Log Performance</div>
            <div className="pp-form">
              {FIELDS.map(({ name, placeholder, icon }) => (
                <div className="pp-input-wrap" key={name}>
                  <span className="pp-input-icon">{icon}</span>
                  <input
                    className="pp-input"
                    name={name}
                    placeholder={placeholder}
                    value={formData[name]}
                    onChange={handleChange}
                  />
                </div>
              ))}
              <div className="pp-input-wrap">
                <span className="pp-input-icon top">💬</span>
                <textarea
                  className="pp-input pp-textarea"
                  name="Comments"
                  placeholder="Manager Comments"
                  value={formData.Comments}
                  onChange={handleChange}
                />
              </div>
              <button className="pp-submit-btn" onClick={addPerformance}>
                ✦ Submit Record
              </button>
            </div>
          </div>

          {/* RIGHT — SEARCH + TABLES */}
          <div className="pp-right">

            {/* SEARCH */}
            <div className="pp-card">
              <div className="pp-card-title">🔍 Employee Look-up</div>
              <div className="pp-search-row">
                <div className="pp-input-wrap" style={{ flex: 1 }}>
                  <span className="pp-input-icon">🪪</span>
                  <input
                    className="pp-input"
                    placeholder="Search by Employee ID..."
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                  />
                </div>
                <button className="pp-search-btn" onClick={fetchEmployeePerformance}>
                  🔎 Search
                </button>
              </div>
              {employeePerformance.length > 0 && (
                <div className="pp-search-results">
                  <PerformanceTable data={employeePerformance} />
                </div>
              )}
            </div>

            {/* TOP & LOW PERFORMERS */}
            <div className="pp-table-grid">
              <div className="pp-card">
                <div className="pp-table-section-label" style={{ color: "#059669" }}>
                  <span className="pp-label-dot" style={{ background: "#10b981" }} />
                  Top Performers
                </div>
                <PerformanceTable data={topPerformers} simple />
              </div>
              <div className="pp-card">
                <div className="pp-table-section-label" style={{ color: "#dc2626" }}>
                  <span className="pp-label-dot" style={{ background: "#ef4444" }} />
                  Low Performers
                </div>
                <PerformanceTable data={lowPerformers} simple />
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default PerformancePanel;