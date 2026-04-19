import React, { useState } from "react";
import jsPDF from "jspdf";
import { motion, AnimatePresence } from "framer-motion";
import { Search, FileDown, User, BarChart3, Clock, AlertTriangle, Loader2 } from "lucide-react";
const API = "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/attendance-report/";

function MonthlyAttendanceReport() {
  const [employeeId, setEmployeeId] = useState("");
  const [employeeName, setEmployeeName] = useState(""); // New State for Name
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchReport = async () => {
    const trimmedId = employeeId.trim();
    if (!trimmedId) { alert("Please enter a valid Employee ID"); return; }
    
    setLoading(true);
    try {
      const finalId = trimmedId.startsWith("EMP") ? trimmedId : "EMP" + trimmedId;
      const res = await fetch(API + finalId);
      const data = await res.json();
      
      // We prioritize the manually entered name, falling back to API data if available
      setReport({ ...data, manualName: employeeName || data.employeeName || "Unknown Employee" });
    } catch (error) {
      console.error(error);
      alert("System error: Failed to fetch report");
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    if (!report) return;
    const pdf = new jsPDF();
    const today = new Date().toLocaleDateString();

    // PDF Header Styling
    pdf.setFillColor(37, 99, 235); 
    pdf.rect(0, 0, 210, 8, "F");

    pdf.setTextColor(15, 23, 42);
    pdf.setFontSize(22);
    pdf.setFont("helvetica", "bold");
    pdf.text("CloudEdge", 20, 30);
    pdf.setTextColor(37, 99, 235);
    pdf.text("Analytics", 65, 30);

    pdf.setFontSize(9);
    pdf.setTextColor(100, 116, 139);
    pdf.text("OFFICIAL MONTHLY PERFORMANCE SUMMARY", 20, 38);

    pdf.setDrawColor(241, 245, 249);
    pdf.line(20, 48, 190, 48);

    // Profile Box (ID and Name)
    pdf.setFillColor(248, 250, 252);
    pdf.roundedRect(20, 58, 170, 45, 4, 4, "F");

    pdf.setFontSize(10);
    pdf.setTextColor(100, 116, 139);
    pdf.text("Employee Full Name", 30, 68);
    pdf.text("Employee Staff ID", 120, 68);

    pdf.setTextColor(15, 23, 42);
    pdf.setFontSize(14);
    pdf.setFont("helvetica", "bold");
    pdf.text(`${report.manualName}`, 30, 78); // ✅ Manual Name in PDF
    pdf.text(`${report.employeeId}`, 120, 78); // ✅ ID in PDF

    const metrics = [
      ["Total Present Days", `${report.presentDays} Days`],
      ["Late Arrival Count", `${report.lateDays} Records`],
      ["Net Working Hours", `${report.totalHours} Hrs`],
      ["Efficiency Rating", `${report.averageHours || 0} Hrs/Day`]
    ];

    let currentY = 125;
    metrics.forEach((item) => {
      pdf.setFontSize(11);
      pdf.setTextColor(71, 85, 105);
      pdf.setFont("helvetica", "normal");
      pdf.text(item[0], 25, currentY);
      
      pdf.setTextColor(15, 23, 42);
      pdf.setFont("helvetica", "bold");
      pdf.text(item[1], 150, currentY);
      
      pdf.setDrawColor(241, 245, 249);
      pdf.line(20, currentY + 6, 190, currentY + 6);
      currentY += 18;
    });

    pdf.setFontSize(8);
    pdf.setTextColor(148, 163, 184);
    pdf.text(`Generated on ${today} • Enterprise Resource Planning System`, 105, 285, null, null, "center");
    pdf.save(`Report_${report.employeeId}.pdf`);
  };

  return (
    <div style={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={styles.card}
      >
        <div style={styles.header}>
          <div style={styles.iconBox}><BarChart3 size={24} color="#fff" /></div>
          <div>
            <h3 style={styles.title}>Attendance Insights</h3>
            <p style={styles.subtitle}>Fill details to generate the performance log</p>
          </div>
        </div>

        {/* TWO COLUMN INPUT BOXES */}
        <div style={styles.inputGrid}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Staff ID</label>
            <div style={styles.inputWrapper}>
              <Search size={16} style={styles.inputIcon} />
              <input
                style={styles.input}
                placeholder="e.g. 101"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
              />
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <div style={styles.inputWrapper}>
              <User size={16} style={styles.inputIcon} />
              <input
                style={styles.input}
                placeholder="e.g. Akshat Shukla"
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
              />
            </div>
          </div>
        </div>

        <button onClick={fetchReport} style={styles.btnMain} disabled={loading}>
          {loading ? <Loader2 size={18} className="spin" /> : "Analyze Performance"}
        </button>

        <AnimatePresence mode="wait">
          {report ? (
            <motion.div
              key="report"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              style={styles.results}
            >
              <div style={styles.summaryBadge}>
                <span style={styles.badgeLabel}>Summary For</span>
                <h2 style={styles.badgeName}>{report.manualName}</h2>
                <code style={{ color: "#2563eb", fontWeight: "bold" }}>{report.employeeId}</code>
              </div>

              <div style={styles.tileGrid}>
                <StatCard label="Presence" value={report.presentDays} icon={<Clock size={16} />} />
                <StatCard label="Lates" value={report.lateDays} icon={<AlertTriangle size={16} />} color="#ef4444" />
                <StatCard label="Hours" value={report.totalHours} icon={<BarChart3 size={16} />} />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={downloadPDF}
                style={styles.btnExport}
              >
                <FileDown size={18} /> Export PDF Document
              </motion.button>
            </motion.div>
          ) : (
            <div style={styles.placeholder}>
              <p>Ready to analyze. Please fill the ID and Name fields above.</p>
            </div>
          )}
        </AnimatePresence>
      </motion.div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
}

const StatCard = ({ label, value, icon, color = "#1e293b" }) => (
  <div style={styles.tile}>
    <span style={{ color: "#94a3b8" }}>{icon}</span>
    <div style={{ flex: 1, marginLeft: "10px" }}>
      <div style={styles.tileLabel}>{label}</div>
      <div style={{ ...styles.tileValue, color }}>{value}</div>
    </div>
  </div>
);

const styles = {
  container: { fontFamily: "'Inter', sans-serif" },
  card: { backgroundColor: "#fff", borderRadius: "24px", padding: "32px", border: "1px solid #f1f5f9", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" },
  header: { display: "flex", gap: "16px", marginBottom: "32px" },
  iconBox: { width: "48px", height: "48px", borderRadius: "14px", background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center" },
  title: { margin: 0, fontSize: "20px", fontWeight: "700" },
  subtitle: { margin: "4px 0 0", color: "#64748b", fontSize: "14px" },
  inputGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "8px" },
  label: { fontSize: "12px", fontWeight: "700", color: "#475569", textTransform: "uppercase" },
  inputWrapper: { position: "relative", display: "flex", alignItems: "center" },
  inputIcon: { position: "absolute", left: "12px", color: "#94a3b8" },
  input: { width: "100%", padding: "12px 12px 12px 40px", borderRadius: "12px", border: "1px solid #e2e8f0", backgroundColor: "#f8fafc", fontSize: "14px", outline: "none" },
  btnMain: { width: "100%", padding: "14px", borderRadius: "12px", border: "none", backgroundColor: "#2563eb", color: "#fff", fontWeight: "600", cursor: "pointer", marginBottom: "32px" },
  results: { display: "flex", flexDirection: "column", gap: "20px" },
  summaryBadge: { padding: "24px", background: "#eff6ff", borderRadius: "16px", textAlign: "center", border: "1px solid #dbeafe" },
  badgeLabel: { fontSize: "11px", color: "#2563eb", fontWeight: "700", textTransform: "uppercase" },
  badgeName: { margin: "4px 0 8px", fontSize: "24px", fontWeight: "800" },
  tileGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" },
  tile: { padding: "16px", border: "1px solid #f1f5f9", borderRadius: "12px", display: "flex", alignItems: "center" },
  tileLabel: { fontSize: "11px", fontWeight: "600", color: "#94a3b8", textTransform: "uppercase" },
  tileValue: { fontSize: "16px", fontWeight: "700" },
  btnExport: { width: "100%", padding: "16px", borderRadius: "16px", border: "none", background: "linear-gradient(135deg, #2563eb, #4f46e5)", color: "#fff", fontWeight: "700", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" },
  placeholder: { textAlign: "center", padding: "40px", border: "2px dashed #f1f5f9", borderRadius: "20px", color: "#94a3b8", fontSize: "14px" }
};

export default MonthlyAttendanceReport;