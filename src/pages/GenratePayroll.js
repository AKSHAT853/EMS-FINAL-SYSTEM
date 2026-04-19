import React, { useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { motion } from "framer-motion";

const PAYROLL_API = "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/PayRollIN";

function GeneratePayroll() {
  const [employeeId, setEmployeeId] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [month, setMonth] = useState("");
  const [payrollData, setPayrollData] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const generatePayroll = async () => {
    if (!employeeId || !employeeName || !month) {
      alert("Employee ID, Name, and Month are all required");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(PAYROLL_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ employeeId, month })
      });
      const response = await res.json();
      const data = JSON.parse(response.body);
      const completeData = {
        ...data,
        employeeName,
        month,
        employee_id: employeeId,
        dateGenerated: new Date().toLocaleDateString()
      };
      setPayrollData(completeData);
      setHistory(prev => [completeData, ...prev]);
    } catch (error) {
      console.error("Payroll Error:", error);
      alert("Error generating payroll");
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = (record) => {
    const data = record || payrollData;
    if (!data) return;

    const doc = new jsPDF();
    doc.setFillColor(99, 102, 241);
    doc.rect(0, 0, 210, 40, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("CloudEdge Technologies", 20, 25);
    doc.setFontSize(10);
    doc.text("OFFICIAL SALARY SLIP", 20, 32);

    autoTable(doc, {
      startY: 50,
      theme: "plain",
      body: [
        ["Employee ID:", data.employee_id, "Month:", data.month],
        ["Employee Name:", data.employeeName, "Generated:", data.dateGenerated]
      ],
      styles: { fontSize: 10, fontStyle: "bold" }
    });

    autoTable(doc, {
      startY: 75,
      head: [["Description", "Amount (INR)"]],
      body: [
        ["Basic Salary", `INR ${data.basic}`],
        ["Allowances", `INR ${data.allowances}`],
        ["Bonus", `INR ${data.bonus}`],
        ["Deductions", `INR ${data.deductions}`]
      ],
      headStyles: { fillColor: [99, 102, 241] },
      foot: [["Net Payable Salary", `INR ${data.netSalary}`]],
      footStyles: { fillColor: [241, 245, 249], textColor: [15, 23, 42], fontStyle: "bold" }
    });

    doc.save(`${data.employeeName}_SalarySlip.pdf`);
  };

  return (
    <div className="payroll-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap');

        .payroll-container {
          padding: 40px;
          font-family: 'DM Sans', sans-serif;
          background: #f8fafc;
          min-height: 100vh;
        }

        /* ── CARDS ── */
        .card-modern {
          background: #ffffff;
          border-radius: 24px;
          padding: 36px;
          box-shadow:
            0 1px 3px rgba(0,0,0,0.04),
            0 8px 24px rgba(0,0,0,0.06),
            0 0 0 1px rgba(0,0,0,0.04);
          margin-bottom: 28px;
          position: relative;
          overflow: hidden;
        }

        .card-modern::before {
          content: '';
          position: absolute;
          top: -80px; right: -80px;
          width: 220px; height: 220px;
          background: radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%);
          pointer-events: none;
        }

        /* ── TITLES ── */
        .title-main {
          font-family: 'Syne', sans-serif;
          font-size: 1.4rem;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 28px;
          letter-spacing: -0.4px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .title-main::before {
          content: '';
          width: 4px;
          height: 26px;
          background: linear-gradient(180deg, #6366f1, #a855f7);
          border-radius: 4px;
          flex-shrink: 0;
        }

        .title-sub {
          font-size: 1.1rem;
        }

        /* ── INPUTS ── */
        .input-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 14px;
          margin-bottom: 22px;
          position: relative;
          z-index: 1;
        }

        .input-wrap {
          position: relative;
        }

        .modern-input {
          width: 100%;
          padding: 12px 16px;
          border-radius: 13px;
          border: 2px solid #f1f5f9;
          background: #f8fafc;
          font-size: 13.5px;
          font-weight: 600;
          color: #1e293b;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          transition: all 0.2s ease;
          box-sizing: border-box;
        }

        .modern-input::placeholder { color: #94a3b8; font-weight: 500; }

        .modern-input:focus {
          border-color: #6366f1;
          background: #ffffff;
          box-shadow: 0 0 0 4px rgba(99,102,241,0.08);
        }

        /* ── GENERATE BUTTON ── */
        .btn-generate {
          background: linear-gradient(135deg, #6366f1, #4f46e5);
          color: white;
          border: none;
          padding: 14px;
          border-radius: 14px;
          font-weight: 800;
          font-size: 14px;
          cursor: pointer;
          width: 100%;
          font-family: 'DM Sans', sans-serif;
          letter-spacing: 0.4px;
          box-shadow: 0 6px 18px rgba(99,102,241,0.3);
          transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
          z-index: 1;
        }

        .btn-generate:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 26px rgba(99,102,241,0.4);
          filter: brightness(1.07);
        }

        .btn-generate:active:not(:disabled) {
          transform: translateY(0) scale(0.98);
        }

        .btn-generate:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        /* Loading dots inside button */
        .loading-dots span {
          display: inline-block;
          width: 5px; height: 5px;
          border-radius: 50%;
          background: white;
          margin: 0 2px;
          animation: btn-pulse 1.2s ease-in-out infinite;
          vertical-align: middle;
        }
        .loading-dots span:nth-child(2) { animation-delay: 0.2s; }
        .loading-dots span:nth-child(3) { animation-delay: 0.4s; }

        @keyframes btn-pulse {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }

        /* ── HISTORY TABLE ── */
        .history-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .history-header .title-main {
          margin-bottom: 0;
        }

        .clear-btn {
          font-size: 12px;
          color: #ef4444;
          background: none;
          border: 1.5px solid #fecaca;
          padding: 6px 14px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 700;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.2s ease;
          letter-spacing: 0.2px;
        }

        .clear-btn:hover {
          background: #ef4444;
          color: white;
          border-color: #ef4444;
          box-shadow: 0 4px 10px rgba(239,68,68,0.25);
        }

        .table-wrapper {
          overflow-x: auto;
          border-radius: 16px;
          border: 1px solid #f1f5f9;
        }

        .history-table {
          width: 100%;
          border-collapse: collapse;
        }

        .history-table th {
          background: #f8fafc;
          text-align: left;
          padding: 14px 18px;
          color: #94a3b8;
          font-size: 10.5px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          border-bottom: 1px solid #f1f5f9;
          white-space: nowrap;
          font-family: 'DM Sans', sans-serif;
        }

        .history-table tbody tr {
          transition: background 0.15s ease;
        }

        .history-table tbody tr:hover {
          background: #fafbff;
        }

        .history-table td {
          padding: 15px 18px;
          border-bottom: 1px solid #f8fafc;
          font-size: 13.5px;
          vertical-align: middle;
        }

        .history-table tbody tr:last-child td {
          border-bottom: none;
        }

        .emp-id-badge {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 13px;
          color: #6366f1;
          background: #eef2ff;
          padding: 4px 10px;
          border-radius: 8px;
          display: inline-block;
        }

        .badge-name {
          font-weight: 700;
          color: #0f172a;
        }

        .period-badge {
          background: #f1f5f9;
          color: #475569;
          padding: 4px 10px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
          display: inline-block;
        }

        .salary-value {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 14px;
          color: #059669;
        }

        .btn-dl-small {
          background: linear-gradient(135deg, #6366f1, #4f46e5);
          color: white;
          border: none;
          padding: 7px 14px;
          border-radius: 9px;
          font-weight: 700;
          font-size: 11.5px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          box-shadow: 0 3px 8px rgba(99,102,241,0.25);
          transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
          letter-spacing: 0.3px;
        }

        .btn-dl-small:hover {
          transform: translateY(-2px) scale(1.05);
          box-shadow: 0 6px 14px rgba(99,102,241,0.35);
        }

        .empty-state {
          text-align: center;
          padding: 48px 20px;
          border: 2px dashed #e2e8f0;
          border-radius: 16px;
          color: #94a3b8;
          font-size: 13.5px;
          font-weight: 500;
          line-height: 1.7;
        }

        .empty-state-icon {
          font-size: 32px;
          margin-bottom: 10px;
          display: block;
        }

        /* New record pulse */
        @keyframes row-appear {
          from { opacity: 0; transform: translateX(-6px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        .history-table tbody tr:first-child {
          animation: row-appear 0.35s ease forwards;
        }
      `}</style>

      {/* ── GENERATE CARD ── */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="card-modern"
      >
        <h2 className="title-main">Payroll Engine</h2>

        <div className="input-grid">
          <input
            className="modern-input"
            placeholder="Employee ID"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
          />
          <input
            className="modern-input"
            placeholder="Employee Name"
            value={employeeName}
            onChange={(e) => setEmployeeName(e.target.value)}
          />
          <input
            className="modern-input"
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          />
        </div>

        <button onClick={generatePayroll} className="btn-generate" disabled={loading}>
          {loading ? (
            <span className="loading-dots">
              Calculating&nbsp;<span /><span /><span />
            </span>
          ) : (
            "Generate Salary Slip"
          )}
        </button>
      </motion.div>

      {/* ── HISTORY CARD ── */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="card-modern"
      >
        <div className="history-header">
          <h3 className="title-main title-sub">Session History</h3>
          <button className="clear-btn" onClick={() => setHistory([])}>Clear History</button>
        </div>

        {history.length > 0 ? (
          <div className="table-wrapper">
            <table className="history-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Employee Name</th>
                  <th>Period</th>
                  <th>Net Salary</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {history.map((record, index) => (
                  <tr key={index}>
                    <td><span className="emp-id-badge">{record.employee_id}</span></td>
                    <td className="badge-name">{record.employeeName}</td>
                    <td><span className="period-badge">{record.month}</span></td>
                    <td><span className="salary-value">₹{record.netSalary}</span></td>
                    <td>
                      <button className="btn-dl-small" onClick={() => downloadPDF(record)}>
                        ↓ PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-state-icon">🧾</span>
            No records generated yet.<br />
            Generate a salary slip above to see it here.
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default GeneratePayroll;