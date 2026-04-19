import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const API_BASE = "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev";

function LeavePage() {
  const [employeeId, setEmployeeId] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [leaveType, setLeaveType] = useState("Sick");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(false);

  /* =============================
      LIVE DAYS CALCULATION
  ============================= */
  const dayCount = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
    return diffDays > 0 ? diffDays : 0;
  }, [startDate, endDate]);

  /* =============================
      FETCH LEAVES (HISTORY)
  ============================= */
  const fetchLeaves = useCallback(async () => {
    if (!employeeId) { setLeaves([]); return; }
    try {
      const res = await fetch(`${API_BASE}/leave/${employeeId}`);
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data)) {
        // Sort by most recent first
        setLeaves(data.reverse()); 
      }
    } catch (error) {
      console.error("Fetch error:", error);
    }
  }, [employeeId]);

  useEffect(() => { fetchLeaves(); }, [fetchLeaves]);

  /* =============================
      APPLY LEAVE (WITH TIMESTAMP)
  ============================= */
  const applyLeave = async () => {
    if (!employeeId || !employeeName || !startDate || !endDate || !reason) {
      alert("Please enter ID, Name, Dates, and Reason");
      return;
    }
    setLoading(true);

    // Capture current date for Apply Date column
    const today = new Date();
    const appliedOn = today.toISOString().split('T')[0]; // Format: YYYY-MM-DD

    try {
      const res = await fetch(`${API_BASE}/leave`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          employeeId, 
          employeeName, 
          leaveType, 
          startDate, 
          endDate, 
          reason,
          appliedOn // Sending the application date to your API
        })
      });
      if (res.ok) {
        alert("Leave Applied Successfully!");
        setStartDate(""); setEndDate(""); setReason("");
        fetchLeaves();
      }
    } catch (error) {
      alert("Error applying leave");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const color = status === "Approved" ? "#16a34a" : status === "Rejected" ? "#dc2626" : "#d97706";
    const bg = status === "Approved" ? "#f0fdf4" : status === "Rejected" ? "#fef2f2" : "#fffbeb";
    return (
      <span style={{ padding: "4px 12px", borderRadius: "20px", fontSize: "11px", fontWeight: "800", background: bg, color: color, textTransform: "uppercase" }}>
        {status || "Pending"}
      </span>
    );
  };

  return (
    <div className="leave-wrapper">
      <style>
        {`
          .leave-wrapper { padding: 40px; font-family: 'Inter', sans-serif; background: #f8fafc; min-height: 100vh; }
          .main-grid { display: grid; grid-template-columns: 350px 1fr; gap: 30px; align-items: start; }
          .glass-card { background: white; border-radius: 24px; padding: 28px; border: 1px solid #e2e8f0; box-shadow: 0 4px 20px rgba(0,0,0,0.03); }
          .modern-input { width: 100%; padding: 12px 16px; border-radius: 12px; border: 1.5px solid #f1f5f9; background: #f8fafc; font-size: 14px; font-weight: 600; outline: none; margin-bottom: 15px; box-sizing: border-box; }
          .modern-input:focus { border-color: #6366f1; background: white; }
          .leave-table { width: 100%; border-collapse: collapse; }
          .leave-table th { background: #f8fafc; padding: 16px; text-align: left; color: #64748b; font-size: 10px; text-transform: uppercase; border-bottom: 2px solid #f1f5f9; letter-spacing: 0.5px; }
          .leave-table td { padding: 16px; border-bottom: 1px solid #f8fafc; font-size: 13px; }
          .apply-date { font-size: 11px; color: #94a3b8; font-weight: 700; }
          .btn-apply { width: 100%; padding: 14px; background: #6366f1; color: white; border: none; border-radius: 12px; font-weight: 800; cursor: pointer; transition: 0.2s; }
          .btn-apply:hover { background: #4f46e5; transform: translateY(-1px); }
        `}
      </style>

      <h2 style={{ marginBottom: "25px", fontWeight: "900", color: "#0f172a" }}>Leave Management</h2>

      <div className="main-grid">
        {/* APPLY LEAVE FORM */}
        <div className="glass-card">
          <h3 style={{ color: "#6366f1", marginBottom: "20px", fontWeight: "800" }}>Apply Leave</h3>
          <input className="modern-input" placeholder="Employee ID" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} />
          <input className="modern-input" placeholder="Employee Name" value={employeeName} onChange={(e) => setEmployeeName(e.target.value)} />
          
          <select className="modern-input" value={leaveType} onChange={(e) => setLeaveType(e.target.value)}>
            <option value="Sick">Sick</option>
            <option value="Casual">Casual</option>
            <option value="Annual">Annual</option>
          </select>
          
          <div style={{ display: 'flex', gap: '10px' }}>
            <input className="modern-input" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            <input className="modern-input" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </div>

          <textarea 
            className="modern-input" 
            placeholder="Reason for leave..." 
            style={{ height: '80px', resize: 'none' }}
            value={reason} 
            onChange={(e) => setReason(e.target.value)} 
          />
          
          <AnimatePresence>
            {dayCount > 0 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: "center", fontWeight: "800", color: "#6366f1", marginBottom: "15px", background: '#eef2ff', padding: '10px', borderRadius: '12px' }}
              >
                📅 {dayCount} Days Application
              </motion.div>
            )}
          </AnimatePresence>
          
          <button className="btn-apply" onClick={applyLeave} disabled={loading}>{loading ? "PROCESSING..." : "SUBMIT APPLICATION"}</button>
        </div>

        {/* LEAVE HISTORY TABLE */}
        <div className="glass-card" style={{ padding: 0 }}>
          <div style={{ padding: "24px" }}><h3 style={{ margin: 0, fontWeight: "800" }}>Leave History</h3></div>
          <table className="leave-table">
            <thead>
              <tr>
                <th>Apply Date</th>
                <th>Type</th>
                <th>Duration</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {leaves.length > 0 ? leaves.map((leave, idx) => (
                <tr key={idx}>
                  <td className="apply-date">{leave.appliedOn || "Earlier"}</td>
                  <td><span style={{ fontWeight: "800", color: "#1e293b" }}>{leave.leaveType}</span></td>
                  <td>
                      <div style={{ fontWeight: '700' }}>{leave.startDate}</div>
                      <div style={{ fontSize: '10px', color: '#94a3b8' }}>to {leave.endDate}</div>
                  </td>
                  <td style={{ color: "#64748b", maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{leave.reason}</td>
                  <td>{getStatusBadge(leave.status)}</td>
                </tr>
              )) : (
                <tr><td colSpan="5" style={{ textAlign: "center", padding: "40px", color: '#94a3b8' }}>No records found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default LeavePage;