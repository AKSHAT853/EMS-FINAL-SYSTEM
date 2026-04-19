import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

import AddEmployee             from "../components/AddEmployee";
import EmployeeList            from "../components/EmployeeList";
import AttendanceChart         from "../components/AttendanceChart";
import DepartmentChart         from "../components/DepartmentChart";
import ImportAttendance        from "../components/ImportAttendance";
import AttendanceStats         from "../components/AttendanceStats";
import MonthlyAttendanceReport from "../components/MonthlyAttendanceReport";
import UploadDocument          from "../components/UploadDocument";
import Notifications           from "../components/Notifications";

const EMPLOYEE_API  = "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/employee";
const ANALYTICS_API = "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/attendance/analytics";
const PAYROLL_API   = "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/payroll";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .db-root {
    font-family: 'Plus Jakarta Sans', sans-serif;
    background: #f0f4ff;
    min-height: 100vh;
    padding: 36px 28px;
    background-image:
      radial-gradient(ellipse at 8% 0%,   rgba(99,102,241,0.09) 0%, transparent 50%),
      radial-gradient(ellipse at 92% 100%, rgba(139,92,246,0.07) 0%, transparent 50%);
  }

  .db-inner { max-width: 1440px; margin: 0 auto; }

  .db-topbar {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 32px;
  }
  .db-topbar-left {}
  .db-eyebrow {
    font-size: 11px; font-weight: 700; letter-spacing: 2px;
    text-transform: uppercase; color: #6366f1; margin-bottom: 5px;
  }
  .db-title {
    font-size: 26px; font-weight: 800; color: #0f172a; letter-spacing: -0.7px;
  }
  .db-sub { font-size: 13.5px; color: #94a3b8; font-weight: 500; margin-top: 3px; }

  .db-topbar-right {
    display: flex; align-items: center; gap: 12px;
  }
  .db-notif-wrap {
    display: flex; align-items: center;
    background: #ffffff;
    border: 1px solid rgba(99,102,241,0.12);
    border-radius: 12px; padding: 8px 14px;
    box-shadow: 0 1px 2px rgba(0,0,0,0.04);
  }
  .db-mode-btn {
    padding: 10px 18px; border-radius: 12px;
    border: 1px solid rgba(99,102,241,0.15);
    background: #ffffff;
    color: #475569; font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 13px; font-weight: 700; cursor: pointer;
    display: flex; align-items: center; gap: 7px;
    box-shadow: 0 1px 2px rgba(0,0,0,0.04);
    transition: all 0.2s ease;
  }
  .db-mode-btn:hover { background: #f8faff; border-color: rgba(99,102,241,0.3); }

  .db-grid {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 20px;
  }
  .db-span-12 { grid-column: span 12; }
  .db-span-8  { grid-column: span 8;  }
  .db-span-6  { grid-column: span 6;  }
  .db-span-4  { grid-column: span 4;  }

  .db-card {
    background: #ffffff;
    border: 1px solid rgba(99,102,241,0.09);
    border-radius: 20px;
    padding: 26px;
    box-shadow: 0 1px 2px rgba(0,0,0,0.04), 0 6px 24px rgba(99,102,241,0.06);
    transition: box-shadow 0.2s ease;
  }
  .db-card:hover { box-shadow: 0 2px 4px rgba(0,0,0,0.04), 0 10px 32px rgba(99,102,241,0.1); }

  .db-payroll-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 22px;
  }
  .db-payroll-title {
    font-size: 16px; font-weight: 800; color: #0f172a; letter-spacing: -0.4px;
  }
  .db-finance-badge {
    font-size: 10px; font-weight: 800; letter-spacing: 1.5px;
    text-transform: uppercase;
    background: rgba(99,102,241,0.08);
    border: 1px solid rgba(99,102,241,0.15);
    color: #6366f1; padding: 5px 12px; border-radius: 100px;
  }
  .db-payroll-fields {
    display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 20px;
  }
  .db-input-wrap { position: relative; flex: 1; min-width: 160px; }
  .db-input-icon {
    position: absolute; left: 12px; top: 50%;
    transform: translateY(-50%); font-size: 14px; pointer-events: none;
  }
  .db-input {
    width: 100%; padding: 12px 14px 12px 36px;
    border-radius: 11px; border: 1.5px solid #e8edf5;
    background: #f8faff; font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 13.5px; font-weight: 500; color: #0f172a; outline: none;
    transition: all 0.2s ease;
  }
  .db-input::placeholder { color: #b0bac8; }
  .db-input:focus {
    border-color: #6366f1; background: #ffffff;
    box-shadow: 0 0 0 4px rgba(99,102,241,0.1);
  }
  .db-btn-generate {
    padding: 12px 22px; border-radius: 11px; border: none;
    background: linear-gradient(135deg, #6366f1, #818cf8);
    color: #ffffff; font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 13px; font-weight: 700; cursor: pointer;
    display: flex; align-items: center; gap: 7px;
    box-shadow: 0 4px 14px rgba(99,102,241,0.35);
    transition: all 0.2s ease; white-space: nowrap; align-self: stretch;
  }
  .db-btn-generate:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(99,102,241,0.45); }
  .db-btn-generate:disabled { background: #c7d2fe; box-shadow: none; cursor: not-allowed; transform: none; }
  .db-btn-history {
    padding: 12px 22px; border-radius: 11px; border: none;
    background: linear-gradient(135deg, #0f172a, #1e293b);
    color: #ffffff; font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 13px; font-weight: 700; cursor: pointer;
    display: flex; align-items: center; gap: 7px;
    box-shadow: 0 4px 12px rgba(15,23,42,0.2);
    transition: all 0.2s ease; white-space: nowrap; align-self: stretch;
  }
  .db-btn-history:hover { transform: translateY(-2px); box-shadow: 0 6px 18px rgba(15,23,42,0.28); }

  .db-table-wrap { overflow-x: auto; }
  .db-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
  .db-table thead th {
    background: #fafbff; padding: 12px 16px;
    text-align: left; color: #94a3b8;
    font-weight: 700; text-transform: uppercase;
    font-size: 10px; letter-spacing: 1px;
    border-bottom: 1px solid #f1f5f9;
  }
  .db-table thead th:first-child { border-radius: 10px 0 0 0; }
  .db-table thead th:last-child  { border-radius: 0 10px 0 0; }
  .db-table tbody td {
    padding: 14px 16px; border-bottom: 1px solid #f8faff;
    color: #1e293b; vertical-align: middle;
  }
  .db-table tbody tr:last-child td { border-bottom: none; }
  .db-table tbody tr:hover td { background: #fafbff; }
  .db-emp-name  { font-weight: 700; color: #0f172a; }
  .db-month-chip {
    display: inline-flex; align-items: center; gap: 5px;
    background: #f8faff; border: 1px solid #e8edf5;
    padding: 4px 10px; border-radius: 8px;
    font-size: 12px; font-weight: 600; color: #475569;
  }
  .db-amount    { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600; color: #0f172a; }
  .db-deduction { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600; color: #ef4444; }
  .db-net       { font-family: 'JetBrains Mono', monospace; font-size: 14px; font-weight: 800; color: #16a34a; }

  .db-empty { text-align: center; padding: 50px 20px; }
  .db-empty-icon { font-size: 34px; margin-bottom: 10px; opacity: 0.4; }
  .db-empty-text { font-size: 14px; font-weight: 600; color: #94a3b8; }
  .db-empty-sub  { font-size: 12px; color: #cbd5e1; margin-top: 4px; }

  .db-section-label {
    font-size: 15px; font-weight: 800; color: #0f172a;
    letter-spacing: -0.3px; margin-bottom: 16px;
  }
  .db-divider { height: 1px; background: #f1f5f9; margin: 20px 0; border: none; }

  td button { margin: 0 6px !important; }

  table { width: 100%; border-collapse: collapse; }
  th {
    padding: 12px 14px; text-align: left; color: #94a3b8;
    font-size: 10px; font-weight: 700;
    text-transform: uppercase; letter-spacing: 1px;
    background: #fafbff; border-bottom: 1px solid #f1f5f9;
  }
  td { padding: 14px; color: #1e293b; border-bottom: 1px solid #f8faff; font-size: 13.5px; }
  tr:last-child td { border-bottom: none; }
  tr:hover td { background: #fafbff; }
  input:focus {
    outline: none !important;
    border-color: #6366f1 !important;
    box-shadow: 0 0 0 4px rgba(99,102,241,0.1) !important;
  }
`;

const fadeInUp = {
  initial:    { opacity: 0, y: 20 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.4, ease: "easeOut" },
};

function Dashboard() {
  const [employees,      setEmployees]      = useState([]);
  const [darkMode,       setDarkMode]       = useState(false);
  const [attendanceData, setAttendanceData] = useState([]);

  // ✅ FIX 1: analytics state is back — this was accidentally deleted
  const [analytics, setAnalytics] = useState({
    presentToday:       0,
    absentToday:        0,
    totalActiveMembers: 0,
    totalRecords:       0,
    averageHours:       0,
    lateToday:          0,
  });

  const [employeeId,     setEmployeeId]     = useState("");
  const [employeeName,   setEmployeeName]   = useState("");
  const [month,          setMonth]          = useState("");
  const [payrollHistory, setPayrollHistory] = useState([]);
  const [loadingPayroll, setLoadingPayroll] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.setAttribute("data-theme", "dark");
    else          document.documentElement.removeAttribute("data-theme");
  }, [darkMode]);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get(EMPLOYEE_API);
      if (Array.isArray(res.data)) setEmployees(res.data);
    } catch (e) { console.error("Employee Fetch Error:", e); }
  };

  const fetchAnalytics = async () => {
    try {
      const res  = await axios.get(ANALYTICS_API);
      const data = res.data;

      // ✅ FIX 2: setAnalytics (not fetchAnalytics) — this was the recursive bug
      setAnalytics({
        presentToday:       data.presentToday       ?? 0,
        absentToday:        data.absentToday        ?? 0,
        totalActiveMembers: data.totalActiveMembers ?? 0,
        totalRecords:       data.totalRecords       ?? 0,
        averageHours:       parseFloat(data.averageHours) || 0,
        lateToday:          data.lateToday          ?? 0,
      });

      setAttendanceData([
        { name: "Mon", hours: 7   },
        { name: "Tue", hours: 6   },
        { name: "Wed", hours: 8   },
        { name: "Thu", hours: 7.5 },
        { name: "Fri", hours: 6.5 },
      ]);
    } catch (e) { console.error("Analytics Fetch Error:", e); }
  };

  useEffect(() => { fetchEmployees(); fetchAnalytics(); }, []);

  const generatePayroll = async () => {
    if (!employeeId || !month) { alert("Please enter both Employee ID and Month"); return; }
    setLoadingPayroll(true);
    try {
      await axios.post(PAYROLL_API, { employeeId, month, employeeName });
      alert("Payroll generated successfully!");
      fetchPayrollHistory();
    } catch (e) {
      alert(e.response?.data?.message || "Payroll generation failed");
    } finally { setLoadingPayroll(false); }
  };

  const fetchPayrollHistory = async () => {
    if (!employeeId) { alert("Please enter an Employee ID to view history"); return; }
    try {
      const res = await axios.get(`${PAYROLL_API}/${employeeId}`);
      setPayrollHistory(Array.isArray(res.data) ? res.data : [res.data]);
    } catch { alert("Could not fetch payroll history"); }
  };

  return (
    <>
      <style>{styles}</style>

      <div className="db-root">
        <div className="db-inner">

          {/* ── TOPBAR ── */}
          <motion.div
            className="db-topbar"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="db-topbar-left">
              <div className="db-eyebrow">HR Module</div>
              <div className="db-title">Command Center</div>
              <div className="db-sub">CloudEdge Enterprise Resources</div>
            </div>
            <div className="db-topbar-right">
              <div className="db-notif-wrap">
                <Notifications />
              </div>
              <button className="db-mode-btn" onClick={() => setDarkMode(!darkMode)}>
                {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
              </button>
            </div>
          </motion.div>

          {/* ── GRID ── */}
          <div className="db-grid">

            {/* ── PAYROLL ── */}
            <motion.div
              className="db-card db-span-12"
              variants={fadeInUp} initial="initial" animate="animate"
            >
              <div className="db-payroll-header">
                <div className="db-payroll-title">💳 Payroll Management</div>
                <div className="db-finance-badge">Finance Portal</div>
              </div>
              <div className="db-payroll-fields">
                <div className="db-input-wrap">
                  <span className="db-input-icon">🪪</span>
                  <input className="db-input" placeholder="Employee ID"
                    value={employeeId} onChange={e => setEmployeeId(e.target.value)} />
                </div>
                <div className="db-input-wrap">
                  <span className="db-input-icon">👤</span>
                  <input className="db-input" placeholder="Employee Name"
                    value={employeeName} onChange={e => setEmployeeName(e.target.value)} />
                </div>
                <div className="db-input-wrap">
                  <span className="db-input-icon">📅</span>
                  <input className="db-input" placeholder="Month (e.g. March)"
                    value={month} onChange={e => setMonth(e.target.value)} />
                </div>
                <button className="db-btn-generate" onClick={generatePayroll} disabled={loadingPayroll}>
                  {loadingPayroll ? <>⏳ Processing...</> : <>✦ Generate Payroll</>}
                </button>
                <button className="db-btn-history" onClick={fetchPayrollHistory}>
                  📋 View History
                </button>
              </div>
              <div className="db-table-wrap">
                <table className="db-table">
                  <thead>
                    <tr>
                      <th>Employee</th><th>Month</th><th>Gross Salary</th>
                      <th>Deductions</th><th>Net Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payrollHistory.length > 0 ? payrollHistory.map((item, i) => (
                      <tr key={i}>
                        <td><span className="db-emp-name">{item.employeeName || item.employee_id}</span></td>
                        <td><span className="db-month-chip">📅 {item.month}</span></td>
                        <td><span className="db-amount">₹{item.grossSalary || item.basicSalary}</span></td>
                        <td><span className="db-deduction">− ₹{item.deductions || (item.tax + item.pf)}</span></td>
                        <td><span className="db-net">₹{item.netSalary}</span></td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="5">
                          <div className="db-empty">
                            <div className="db-empty-icon">📊</div>
                            <div className="db-empty-text">No payroll records found</div>
                            <div className="db-empty-sub">Enter employee details above to generate or load history</div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* ── EMPLOYEE LIST ── */}
            <motion.div
              className="db-card db-span-8"
              variants={fadeInUp} initial="initial" animate="animate"
              transition={{ delay: 0.05 }}
            >
              <div className="db-section-label">👥 Employee List</div>
              <EmployeeList employees={employees} refreshEmployees={fetchEmployees} />
            </motion.div>

            {/* ── ATTENDANCE STATS + DEPT CHART ── */}
            <motion.div
              className="db-card db-span-4"
              variants={fadeInUp} initial="initial" animate="animate"
              transition={{ delay: 0.08 }}
            >
              <div className="db-section-label">📊 Attendance Stats</div>

              {/* ✅ All analytics props passed correctly */}
              <AttendanceStats
                employees={employees}
                presentToday={analytics.presentToday}
                absentToday={analytics.absentToday}
                totalActiveMembers={analytics.totalActiveMembers}
                averageHours={analytics.averageHours}
                lateToday={analytics.lateToday}
              />

              <hr className="db-divider" />
              <div className="db-section-label">🏢 Departments</div>
              <DepartmentChart employees={employees} />
            </motion.div>

            {/* ── ATTENDANCE CHART ── */}
            <motion.div
              className="db-card db-span-6"
              variants={fadeInUp} initial="initial" animate="animate"
              transition={{ delay: 0.1 }}
            >
              <div className="db-section-label">📈 Attendance Trend</div>
              <AttendanceChart data={attendanceData} />
            </motion.div>

            {/* ── MONTHLY REPORT ── */}
            <motion.div
              className="db-card db-span-6"
              variants={fadeInUp} initial="initial" animate="animate"
              transition={{ delay: 0.12 }}
            >
              <div className="db-section-label">🗓 Monthly Report</div>
              <MonthlyAttendanceReport />
            </motion.div>

            {/* ── ADD EMPLOYEE ── */}
            <motion.div
              className="db-card db-span-4"
              variants={fadeInUp} initial="initial" animate="animate"
              transition={{ delay: 0.14 }}
            >
              <AddEmployee refreshEmployees={fetchEmployees} />
            </motion.div>

            {/* ── IMPORT ATTENDANCE ── */}
            <motion.div
              className="db-card db-span-4"
              variants={fadeInUp} initial="initial" animate="animate"
              transition={{ delay: 0.16 }}
            >
              <div className="db-section-label">📥 Import Attendance</div>
              <ImportAttendance />
            </motion.div>

            {/* ── UPLOAD DOCUMENT ── */}
            <motion.div
              className="db-card db-span-4"
              variants={fadeInUp} initial="initial" animate="animate"
              transition={{ delay: 0.18 }}
            >
              <div className="db-section-label">📎 Upload Document</div>
              <UploadDocument />
            </motion.div>

          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;