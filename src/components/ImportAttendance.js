import React, { useState } from "react";
import * as XLSX from "xlsx";
import { motion } from "framer-motion";

// ✅ API URL FIX
const API = "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/attendance";

function ImportAttendance({ refreshEmployees }) {

  // ✅ FIX: STATE DEFINED
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setIsUploading(true);

    try {
      const data = await file.arrayBuffer();

      // ✅ FIX: XLSX WORKS
      const workbook = XLSX.read(data);
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(sheet);

      let success = 0;
      let failed = 0;

      for (const row of rows) {

        // ✅ VALIDATION
        if (!row.employeeId || !row.date) {
          failed++;
          continue;
        }

        // ✅ FIX employeeId
        const employeeId = String(row.employeeId).startsWith("EMP")
          ? row.employeeId
          : "EMP" + row.employeeId;

        // ✅ FIX date
        const date = new Date(row.date)
          .toISOString()
          .split("T")[0];

        const body = {
          employeeId,
          date,
          checkIn: row.checkIn || "",
          checkOut: row.checkOut || ""
        };

        try {
          const res = await fetch(API, {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
          });

          if (res.ok) success++;
          else failed++;

        } catch (err) {
          console.error(err);
          failed++;
        }
      }

      alert(`✅ Imported: ${success}\n❌ Failed: ${failed}`);

      // ✅ SAFE CALL
      if (refreshEmployees) refreshEmployees();

    } catch (error) {
      console.error(error);
      alert("Import failed. Check Excel format.");
    } finally {
      setIsUploading(false);
      event.target.value = null;
    }
  };

  return (
    <div className="import-wrapper">

      <style>
        {`
          .import-card {
            background: #ffffff;
            border-radius: 24px;
            padding: 32px;
            border: 1px solid #e2e8f0;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);
          }

          .upload-zone {
            border: 2px dashed #cbd5e1;
            border-radius: 16px;
            padding: 40px;
            text-align: center;
            cursor: pointer;
          }

          .loading {
            color: #6366f1;
            margin-top: 10px;
          }
        `}
      </style>

      <motion.div className="import-card">

        <h3>Import Attendance</h3>

        <div className="upload-zone">
          <input
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileUpload}
            disabled={isUploading}
          />

          {isUploading && <p className="loading">Uploading...</p>}
        </div>

      </motion.div>
    </div>
  );
}

export default ImportAttendance;