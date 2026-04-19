import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const API = "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/uploadDocument";

function UploadDocument() {
  const [employeeId, setEmployeeId] = useState("");
  const [role, setRole] = useState("EMP");
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const uploadFile = async () => {
    if (!employeeId || !file) {
      alert("Please select a file and enter an Employee ID");
      return;
    }

    setIsUploading(true);
    setUploadProgress(10);

    const reader = new FileReader();

    reader.onprogress = (data) => {
      if (data.lengthComputable) {
        const progress = Math.round((data.loaded / data.total) * 50);
        setUploadProgress(10 + progress);
      }
    };

    reader.readAsDataURL(file);

    reader.onload = async () => {
      setUploadProgress(70);
      const base64 = reader.result.split(",")[1];
      const body = { employeeId, role, fileName: file.name, fileContent: base64 };

      try {
        const res = await fetch(API, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        });

        setUploadProgress(100);
        const data = await res.json();

        setTimeout(() => {
          alert(data.message || "Upload successful!");
          setFile(null);
          setEmployeeId("");
          setUploadProgress(0);
          setIsUploading(false);
        }, 500);

      } catch (error) {
        console.error(error);
        alert("Upload failed. Please try again.");
        setIsUploading(false);
        setUploadProgress(0);
      }
    };
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="upload-card-wrapper"
      style={{
        background: "rgba(15, 23, 42, 0.82)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        padding: "36px",
        borderRadius: "28px",
        color: "white",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 32px 64px -12px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.05) inset",
        maxWidth: "420px",
        margin: "0 auto",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient glow */}
      <div style={{
        position: "absolute", top: "-60px", right: "-60px",
        width: "200px", height: "200px",
        background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap');

        .upload-card-wrapper {
          font-family: 'DM Sans', sans-serif;
        }

        .vault-header {
          text-align: center;
          margin-bottom: 28px;
          position: relative;
          z-index: 1;
        }

        .vault-eyebrow {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 2.5px;
          color: #818cf8;
          font-weight: 800;
          margin-bottom: 6px;
        }

        .vault-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.45rem;
          font-weight: 900;
          margin: 0;
          letter-spacing: -0.4px;
          color: #f1f5f9;
        }

        .pro-input-field {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.09);
          padding: 13px 16px;
          border-radius: 13px;
          color: #f1f5f9;
          margin-bottom: 12px;
          outline: none;
          font-size: 14px;
          font-weight: 500;
          font-family: 'DM Sans', sans-serif;
          box-sizing: border-box;
          transition: all 0.25s ease;
        }

        .pro-input-field::placeholder { color: rgba(148,163,184,0.6); }

        .pro-input-field:focus {
          border-color: #6366f1;
          background: rgba(99,102,241,0.07);
          box-shadow: 0 0 0 3px rgba(99,102,241,0.15);
        }

        .pro-input-field option {
          background: #1e293b;
          color: #f1f5f9;
        }

        .custom-file-area {
          border: 2px dashed rgba(99,102,241,0.25);
          border-radius: 16px;
          padding: 28px 20px;
          text-align: center;
          cursor: pointer;
          margin-bottom: 16px;
          background: rgba(99,102,241,0.03);
          transition: all 0.25s ease;
          position: relative;
        }

        .custom-file-area:hover {
          border-color: rgba(99,102,241,0.6);
          background: rgba(99,102,241,0.07);
          box-shadow: 0 0 0 4px rgba(99,102,241,0.08);
        }

        .file-icon {
          font-size: 30px;
          margin-bottom: 8px;
          display: block;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .custom-file-area:hover .file-icon {
          transform: translateY(-4px) scale(1.1);
        }

        .file-name-text {
          font-size: 13px;
          font-weight: 700;
          color: rgba(248,250,252,0.8);
          word-break: break-all;
        }

        .file-sub-text {
          font-size: 11.5px;
          color: rgba(148,163,184,0.6);
          margin-top: 4px;
          font-weight: 500;
        }

        .progress-wrapper {
          margin-bottom: 16px;
          overflow: hidden;
        }

        .progress-meta {
          display: flex;
          justify-content: space-between;
          font-size: 11px;
          margin-bottom: 7px;
          color: #818cf8;
          font-weight: 700;
          letter-spacing: 0.3px;
        }

        .progress-container {
          width: 100%;
          height: 5px;
          background: rgba(255,255,255,0.07);
          border-radius: 100px;
          overflow: hidden;
        }

        .progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #6366f1, #a855f7);
          border-radius: 100px;
          transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 0 10px rgba(99,102,241,0.5);
        }

        .pro-upload-btn {
          width: 100%;
          padding: 15px;
          background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
          color: white;
          border: none;
          border-radius: 14px;
          font-weight: 800;
          font-size: 13.5px;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          box-shadow: 0 8px 20px rgba(99,102,241,0.3);
          transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .pro-upload-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(99,102,241,0.45);
          filter: brightness(1.08);
        }

        .pro-upload-btn:active:not(:disabled) {
          transform: translateY(0) scale(0.98);
        }

        .pro-upload-btn:disabled {
          opacity: 0.55;
          cursor: not-allowed;
        }
      `}</style>

      <div className="vault-header">
        <div className="vault-eyebrow">Vault System</div>
        <h3 className="vault-title">Upload Document</h3>
      </div>

      <div className="form-content" style={{ position: "relative", zIndex: 1 }}>
        <input
          className="pro-input-field"
          placeholder="Employee Reference"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
        />

        <select className="pro-input-field" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="EMP">Employee Personal</option>
          <option value="HR">HR Dept Only</option>
          <option value="ADM">Admin Secure</option>
        </select>

        <div className="custom-file-area" onClick={() => document.getElementById("hiddenFileInput").click()}>
          <input id="hiddenFileInput" type="file" hidden onChange={(e) => setFile(e.target.files[0])} />
          <span className="file-icon">{file ? "📄" : "📤"}</span>
          <div className="file-name-text">{file ? file.name : "Select Document"}</div>
          {!file && <div className="file-sub-text">Click to browse your files</div>}
        </div>

        <AnimatePresence>
          {isUploading && (
            <motion.div
              className="progress-wrapper"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="progress-meta">
                <span>Syncing to Cloud</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="progress-container">
                <div className="progress-bar" style={{ width: `${uploadProgress}%` }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileTap={{ scale: 0.97 }}
          className="pro-upload-btn"
          onClick={uploadFile}
          disabled={isUploading}
        >
          {isUploading ? "Processing…" : "Secure Upload"}
        </motion.button>
      </div>
    </motion.div>
  );
}

export default UploadDocument;