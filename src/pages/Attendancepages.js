import React, { useState } from "react";

const API = "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/attendance";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .att-root {
    font-family: 'Plus Jakarta Sans', sans-serif;
    background: #f0f4ff;
    min-height: 100vh;
    padding: 40px;
    background-image:
      radial-gradient(ellipse at 10% 0%, rgba(99,102,241,0.08) 0%, transparent 50%),
      radial-gradient(ellipse at 90% 100%, rgba(139,92,246,0.06) 0%, transparent 50%);
  }

  .att-header { margin-bottom: 32px; animation: fadeSlideDown 0.4s ease both; }
  .att-header-eyebrow {
    font-size: 11px; font-weight: 700; letter-spacing: 2px;
    text-transform: uppercase; color: #6366f1; margin-bottom: 6px;
  }
  .att-header-title {
    font-size: 28px; font-weight: 800; color: #0f172a;
    letter-spacing: -0.8px; line-height: 1.1;
  }
  .att-header-sub { font-size: 14px; color: #94a3b8; margin-top: 5px; font-weight: 500; }

  .att-control-panel {
    background: #ffffff; border: 1px solid rgba(99,102,241,0.12);
    border-radius: 20px; padding: 28px; margin-bottom: 24px;
    box-shadow: 0 1px 2px rgba(0,0,0,0.04), 0 8px 32px rgba(99,102,241,0.07);
    animation: fadeSlideDown 0.4s ease 0.1s both;
  }

  .att-control-label {
    font-size: 11px; font-weight: 700; letter-spacing: 1.5px;
    text-transform: uppercase; color: #94a3b8; margin-bottom: 14px;
  }

  .att-fields-row { display: grid; grid-template-columns: 1fr 1fr auto; gap: 14px; align-items: center; }
  .att-input-wrap { position: relative; }
  .att-input-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 15px; pointer-events: none; }

  .att-input {
    width: 100%; padding: 13px 16px 13px 40px; border-radius: 12px;
    border: 1.5px solid #e8edf5; background: #f8faff;
    font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px;
    font-weight: 600; color: #0f172a; outline: none; transition: all 0.2s ease;
  }
  .att-input:focus { border-color: #6366f1; background: #ffffff; box-shadow: 0 0 0 4px rgba(99,102,241,0.1); }

  .att-btn-group { display: flex; gap: 10px; }
  .att-btn {
    padding: 13px 18px; border-radius: 12px; font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 13px; font-weight: 700; cursor: pointer; border: none;
    transition: all 0.2s ease; white-space: nowrap; display: flex; align-items: center; gap: 7px;
  }
  .att-btn:hover { transform: translateY(-2px); }
  .att-btn-history { background: #f1f5f9; color: #475569; border: 1.5px solid #e2e8f0; }
  .att-btn-checkin { background: linear-gradient(135deg, #6366f1, #818cf8); color: #ffffff; box-shadow: 0 4px 14px rgba(99,102,241,0.35); }
  .att-btn-checkout { background: linear-gradient(135deg, #0f172a, #1e293b); color: #ffffff; box-shadow: 0 4px 14px rgba(15,23,42,0.2); }

  .att-table-card {
    background: #ffffff; border: 1px solid rgba(99,102,241,0.1);
    border-radius: 20px; overflow: hidden;
    box-shadow: 0 1px 2px rgba(0,0,0,0.04), 0 8px 32px rgba(99,102,241,0.07);
    animation: fadeSlideUp 0.4s ease 0.15s both;
  }
  .att-table-header { padding: 20px 24px; border-bottom: 1px solid #f1f5f9; display: flex; align-items: center; justify-content: space-between; }
  .att-table-header-title { font-size: 15px; font-weight: 700; color: #0f172a; }
  .att-record-count { font-size: 12px; font-weight: 600; color: #6366f1; background: rgba(99,102,241,0.08); padding: 4px 10px; border-radius: 100px; }

  .att-table { width: 100%; border-collapse: collapse; font-size: 14px; }
  .att-table thead th { background: #fafbff; padding: 14px 24px; text-align: left; color: #94a3b8; font-weight: 700; text-transform: uppercase; font-size: 10.5px; border-bottom: 1px solid #f1f5f9; }
  .att-table tbody td { padding: 16px 24px; border-bottom: 1px solid #f8faff; color: #1e293b; vertical-align: middle; }
  .att-table tbody tr { animation: fadeSlideRow 0.3s ease both; }
  .att-table tbody tr:hover td { background: #fafbff; }

  .att-employee-name { font-weight: 700; color: #0f172a; }
  .att-employee-id { font-size: 11px; color: #6366f1; font-weight: 700; }
  .att-date-chip { display: inline-flex; align-items: center; gap: 5px; background: #f8faff; border: 1px solid #e8edf5; padding: 5px 10px; border-radius: 8px; font-size: 12.5px; color: #475569; }
  .att-time { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600; background: #f8faff; padding: 5px 10px; border-radius: 8px; border: 1px solid #e8edf5; }
  .att-time-empty { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600; background: #f8faff; padding: 5px 10px; border-radius: 8px; border: 1px solid #e8edf5; color: #cbd5e1; }
  .att-hours-badge { display: inline-flex; align-items: center; gap: 5px; background: #f0fdf4; border: 1px solid #bbf7d0; color: #16a34a; padding: 5px 12px; border-radius: 8px; font-size: 13px; font-weight: 800; }
  
  .att-inprogress { display: inline-flex; align-items: center; gap: 6px; color: #f59e0b; font-size: 12px; font-weight: 600; }
  .att-inprogress-dot { width: 6px; height: 6px; border-radius: 50%; background: #f59e0b; animation: blink 1.4s infinite; }

  .att-empty { text-align: center; padding: 60px 20px; color: #94a3b8; }
  .att-empty-icon { font-size: 32px; margin-bottom: 10px; }
  .att-empty-text { font-size: 14px; font-weight: 500; }

  @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
  @keyframes fadeSlideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeSlideRow { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: translateX(0); } }
`;

function AttendancePage() {
  const [employeeId, setEmployeeId] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAttendance = async () => {
    if (!employeeId) { alert("Enter Employee ID"); return; }
    setLoading(true);
    try {
      const res = await fetch(`${API}/${employeeId}`);
      const data = await res.json();
      setRecords(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch attendance");
    } finally {
      setLoading(false);
    }
  };

  const markAttendance = async (type) => {
    if (!employeeId || !employeeName) { alert("Enter Employee ID and Name"); return; }
    
    const now = new Date();
    const date = now.toISOString().split("T")[0];
    
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const time = `${hours}:${minutes}`;

    const body = { employeeId, employeeName, date };
    if (type === "checkin") body.checkIn = time;
    if (type === "checkout") body.checkOut = time;

    try {
      const res = await fetch(API, { 
        method: "POST", 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify(body) 
      });
      const data = await res.json();
      alert(data.message);
      fetchAttendance();
    } catch (err) {
      console.error(err);
      alert("Attendance request failed");
    }
  };

  const isValidDuration = (val) =>
    val && typeof val === "string" && val !== "NaN:NaN" && !/NaN/.test(val) && val.trim() !== "";

  return (
    <>
      <style>{styles}</style>
      <div className="att-root">
        <div className="att-header">
          <div className="att-header-eyebrow">HR Module</div>
          <div className="att-header-title">Attendance Management</div>
          <div className="att-header-sub">Track check-ins, check-outs, and work hours</div>
        </div>

        <div className="att-control-panel">
          <div className="att-control-label">Employee Lookup & Actions</div>
          <div className="att-fields-row">
            <div className="att-input-wrap">
              <span className="att-input-icon">🪪</span>
              <input
                className="att-input"
                placeholder="Employee ID"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
              />
            </div>
            <div className="att-input-wrap">
              <span className="att-input-icon">👤</span>
              <input
                className="att-input"
                placeholder="Employee Name"
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
              />
            </div>
            <div className="att-btn-group">
              <button className="att-btn att-btn-history" onClick={fetchAttendance}>
                {loading ? "⏳" : "📋"} {loading ? "Loading..." : "History"}
              </button>
              <button className="att-btn att-btn-checkin" onClick={() => markAttendance("checkin")}>
                ✅ Check In
              </button>
              <button className="att-btn att-btn-checkout" onClick={() => markAttendance("checkout")}>
                🔒 Check Out
              </button>
            </div>
          </div>
        </div>

        <div className="att-table-card">
          <div className="att-table-header">
            <div className="att-table-header-title">Attendance Records</div>
            {records.length > 0 && (
              <div className="att-record-count">{records.length} records</div>
            )}
          </div>

          <table className="att-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              {records.length > 0 ? (
                records.map((rec, i) => (
                  // FIX: Use plain <tr> — motion.tr inside <tbody> breaks DOM structure
                  <tr key={i} style={{ animationDelay: `${i * 0.04}s` }}>
                    <td>
                      <div className="att-employee-name">{rec.employeeName}</div>
                      <div className="att-employee-id">#{rec.employeeId}</div>
                    </td>
                    <td><span className="att-date-chip">📅 {rec.date}</span></td>
                    <td>
                      {rec.checkIn
                        ? <span className="att-time">{rec.checkIn}</span>
                        : <span className="att-time-empty">--:--</span>}
                    </td>
                    <td>
                      {rec.checkOut
                        ? <span className="att-time">{rec.checkOut}</span>
                        : <span className="att-time-empty">--:--</span>}
                    </td>
                    <td>
                      {isValidDuration(rec.totalHours) ? (
                        <span className="att-hours-badge">⏱ {rec.totalHours} hrs</span>
                      ) : (
                        <span className="att-inprogress">
                          <span className="att-inprogress-dot" /> In Progress
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">
                    <div className="att-empty">
                      <div className="att-empty-icon">📭</div>
                      <div className="att-empty-text">No attendance records found</div>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default AttendancePage;