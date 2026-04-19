import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const API = "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/leave";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .alp-root {
    font-family: 'Plus Jakarta Sans', sans-serif;
    background: #f0f4ff;
    min-height: 100vh;
    padding: 40px;
    background-image:
      radial-gradient(ellipse at 10% 0%, rgba(99,102,241,0.08) 0%, transparent 50%),
      radial-gradient(ellipse at 90% 100%, rgba(139,92,246,0.06) 0%, transparent 50%);
  }

  /* ── HEADER ── */
  .alp-header { margin-bottom: 32px; }
  .alp-eyebrow {
    font-size: 11px; font-weight: 700; letter-spacing: 2px;
    text-transform: uppercase; color: #6366f1; margin-bottom: 6px;
  }
  .alp-title {
    font-size: 28px; font-weight: 800; color: #0f172a;
    letter-spacing: -0.8px; line-height: 1.1;
  }
  .alp-sub { font-size: 14px; color: #94a3b8; margin-top: 5px; font-weight: 500; }

  /* ── STATS ROW ── */
  .alp-stats {
    display: flex; gap: 16px; margin-bottom: 28px;
  }
  .alp-stat-card {
    background: #ffffff;
    border: 1px solid rgba(99,102,241,0.12);
    border-radius: 16px;
    padding: 18px 24px;
    display: flex; align-items: center; gap: 14px;
    box-shadow: 0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(99,102,241,0.06);
    min-width: 160px;
  }
  .alp-stat-icon {
    width: 40px; height: 40px; border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; flex-shrink: 0;
  }
  .alp-stat-icon.pending  { background: rgba(245,158,11,0.1); }
  .alp-stat-icon.total    { background: rgba(99,102,241,0.1); }
  .alp-stat-label { font-size: 11px; font-weight: 700; color: #94a3b8; letter-spacing: 0.5px; text-transform: uppercase; }
  .alp-stat-value { font-size: 26px; font-weight: 800; color: #0f172a; letter-spacing: -1px; line-height: 1; margin-top: 2px; }

  /* ── TABLE CARD ── */
  .alp-card {
    background: #ffffff;
    border: 1px solid rgba(99,102,241,0.1);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 1px 2px rgba(0,0,0,0.04), 0 8px 32px rgba(99,102,241,0.07);
  }

  .alp-card-header {
    padding: 20px 28px;
    border-bottom: 1px solid #f1f5f9;
    display: flex; align-items: center; justify-content: space-between;
  }
  .alp-card-title { font-size: 15px; font-weight: 700; color: #0f172a; letter-spacing: -0.3px; }
  .alp-pending-pill {
    font-size: 12px; font-weight: 700; color: #f59e0b;
    background: rgba(245,158,11,0.1);
    border: 1px solid rgba(245,158,11,0.2);
    padding: 4px 12px; border-radius: 100px;
  }

  /* ── TABLE ── */
  .alp-table { width: 100%; border-collapse: collapse; font-size: 14px; }

  .alp-table thead th {
    background: #fafbff;
    padding: 13px 24px;
    text-align: left; color: #94a3b8;
    font-weight: 700; text-transform: uppercase;
    font-size: 10.5px; letter-spacing: 1px;
    border-bottom: 1px solid #f1f5f9;
  }

  .alp-table tbody td {
    padding: 16px 24px;
    border-bottom: 1px solid #f8faff;
    vertical-align: middle;
    color: #1e293b;
  }
  .alp-table tbody tr:last-child td { border-bottom: none; }
  .alp-table tbody tr:hover td { background: #fafbff; }

  /* ── CELL PIECES ── */
  .alp-emp-name { font-weight: 700; color: #0f172a; font-size: 14px; }
  .alp-emp-id   { font-size: 11px; color: #6366f1; font-weight: 700; margin-top: 2px; letter-spacing: 0.3px; }

  .alp-type-chip {
    display: inline-flex; align-items: center; gap: 5px;
    background: rgba(99,102,241,0.08);
    border: 1px solid rgba(99,102,241,0.15);
    color: #6366f1; padding: 4px 10px; border-radius: 8px;
    font-size: 12px; font-weight: 700;
  }

  .alp-duration {
    display: inline-flex; align-items: center; gap: 6px;
    background: #f8faff; border: 1px solid #e8edf5;
    padding: 5px 10px; border-radius: 8px;
    font-size: 12px; font-weight: 600; color: #475569;
  }
  .alp-duration-arrow { color: #cbd5e1; font-size: 10px; }

  .alp-reason {
    max-width: 200px;
    font-size: 13px; color: #64748b; font-weight: 500;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }

  .alp-status-badge {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 5px 11px; border-radius: 8px;
    font-size: 12px; font-weight: 700;
    background: rgba(245,158,11,0.1);
    border: 1px solid rgba(245,158,11,0.2);
    color: #d97706;
  }
  .alp-status-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: #f59e0b;
    animation: blink 1.4s infinite;
  }
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.2; }
  }

  /* ── ACTION BUTTONS ── */
  .alp-actions { display: flex; gap: 8px; }

  .alp-btn {
    padding: 8px 16px; border-radius: 10px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 12px; font-weight: 700;
    cursor: pointer; border: none;
    transition: all 0.2s ease;
    display: flex; align-items: center; gap: 6px;
  }
  .alp-btn:hover { transform: translateY(-2px); }
  .alp-btn:active { transform: translateY(0); }

  .alp-btn-approve {
    background: linear-gradient(135deg, #10b981, #34d399);
    color: #ffffff;
    box-shadow: 0 3px 10px rgba(16,185,129,0.3);
  }
  .alp-btn-approve:hover { box-shadow: 0 5px 16px rgba(16,185,129,0.4); }

  .alp-btn-reject {
    background: linear-gradient(135deg, #ef4444, #f87171);
    color: #ffffff;
    box-shadow: 0 3px 10px rgba(239,68,68,0.25);
  }
  .alp-btn-reject:hover { box-shadow: 0 5px 16px rgba(239,68,68,0.35); }

  /* ── LOADING ── */
  .alp-loading {
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    padding: 80px 20px; gap: 16px;
  }
  .alp-spinner {
    width: 36px; height: 36px; border-radius: 50%;
    border: 3px solid #e8edf5;
    border-top-color: #6366f1;
    animation: spin 0.8s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .alp-loading-text { font-size: 14px; font-weight: 600; color: #94a3b8; }

  /* ── EMPTY ── */
  .alp-empty { text-align: center; padding: 70px 20px; }
  .alp-empty-icon { font-size: 42px; margin-bottom: 14px; opacity: 0.45; }
  .alp-empty-text { font-size: 15px; font-weight: 700; color: #64748b; }
  .alp-empty-sub  { font-size: 13px; color: #cbd5e1; margin-top: 5px; }
`;

function AdminLeavePanel() {
  const [leaves,  setLeaves]  = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLeaves = async () => {
    setLoading(true);
    try {
      const res  = await fetch(API);
      const data = await res.json();
      setLeaves(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLeaves(); }, []);

  const updateStatus = async (employeeId, requestId, status) => {
    try {
      await fetch(`${API}/${employeeId}/${requestId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      fetchLeaves();
    } catch {
      alert("Failed to update leave status");
    }
  };

  const pendingLeaves = leaves.filter((l) => l.status === "Pending");

  return (
    <>
      <style>{styles}</style>

      <div className="alp-root">

        {/* ── HEADER ── */}
        <motion.div
          className="alp-header"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="alp-eyebrow">Admin Panel</div>
          <div className="alp-title">Leave Approvals</div>
          <div className="alp-sub">Review and action pending employee leave requests</div>
        </motion.div>

        {/* ── STATS ── */}
        <motion.div
          className="alp-stats"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
        >
          <div className="alp-stat-card">
            <div className="alp-stat-icon pending">⏳</div>
            <div>
              <div className="alp-stat-label">Pending</div>
              <div className="alp-stat-value">{pendingLeaves.length}</div>
            </div>
          </div>
          <div className="alp-stat-card">
            <div className="alp-stat-icon total">📋</div>
            <div>
              <div className="alp-stat-label">Total Requests</div>
              <div className="alp-stat-value">{leaves.length}</div>
            </div>
          </div>
        </motion.div>

        {/* ── TABLE CARD ── */}
        <motion.div
          className="alp-card"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
        >
          <div className="alp-card-header">
            <div className="alp-card-title">Pending Leave Requests</div>
            {pendingLeaves.length > 0 && (
              <div className="alp-pending-pill">⏳ {pendingLeaves.length} awaiting action</div>
            )}
          </div>

          {loading ? (
            <div className="alp-loading">
              <div className="alp-spinner" />
              <div className="alp-loading-text">Loading leave requests...</div>
            </div>
          ) : (
            <table className="alp-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Leave Type</th>
                  <th>Duration</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {pendingLeaves.length > 0 ? (
                    pendingLeaves.map((leave, i) => (
                      <motion.tr
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: i * 0.04 }}
                      >
                        <td>
                          <div className="alp-emp-name">{leave.employeeName || "Unknown"}</div>
                          <div className="alp-emp-id">#{leave.employeeId}</div>
                        </td>
                        <td>
                          <span className="alp-type-chip">🏷 {leave.leaveType}</span>
                        </td>
                        <td>
                          <span className="alp-duration">
                            {leave.startDate}
                            <span className="alp-duration-arrow">▶</span>
                            {leave.endDate}
                          </span>
                        </td>
                        <td>
                          <div className="alp-reason" title={leave.reason}>{leave.reason}</div>
                        </td>
                        <td>
                          <span className="alp-status-badge">
                            <span className="alp-status-dot" />
                            {leave.status}
                          </span>
                        </td>
                        <td>
                          <div className="alp-actions">
                            <button
                              className="alp-btn alp-btn-approve"
                              onClick={() => updateStatus(leave.employeeId, leave.requestId, "Approved")}
                            >
                              ✓ Approve
                            </button>
                            <button
                              className="alp-btn alp-btn-reject"
                              onClick={() => updateStatus(leave.employeeId, leave.requestId, "Rejected")}
                            >
                              ✕ Reject
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6">
                        <div className="alp-empty">
                          <div className="alp-empty-icon">🎉</div>
                          <div className="alp-empty-text">All caught up!</div>
                          <div className="alp-empty-sub">No pending leave requests at the moment</div>
                        </div>
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          )}
        </motion.div>

      </div>
    </>
  );
}

export default AdminLeavePanel;