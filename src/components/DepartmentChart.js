import React from "react";
import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from "recharts";
import { motion } from "framer-motion";

function DepartmentChart({ employees }) {
  const departmentCounts = {};

  employees.forEach(emp => {
    departmentCounts[emp.department] = (departmentCounts[emp.department] || 0) + 1;
  });

  const data = Object.keys(departmentCounts).map(dep => ({
    name: dep,
    value: departmentCounts[dep]
  }));

  const totalEmployees = employees.length;

  // Vibrant, high-contrast palette inspired by your image
  const COLORS = ["#4F46E5", "#10B981", "#EF4444", "#8B5CF6", "#F59E0B"];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      style={styles.container}
    >
      <h3 style={styles.title}>Department Distribution</h3>

      <div style={{ width: "100%", height: 350, position: "relative" }}>
        {/* Center Label Overlay */}
        <div style={styles.centerLabel}>
          <motion.span 
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={styles.totalNumber}
          >
            {totalEmployees}
          </motion.span>
          <span style={styles.totalLabel}>Total Staff</span>
        </div>

        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={80} 
              outerRadius={110}
              paddingAngle={5}
              stroke="none"
              // Add entry animation
              animationBegin={200}
              animationDuration={1500}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS[index % COLORS.length]} 
                  style={{ outline: 'none', filter: 'drop-shadow(0px 4px 8px rgba(0,0,0,0.1))' }}
                />
              ))}
            </Pie>
            
            <Tooltip 
              contentStyle={styles.tooltip}
              itemStyle={{ color: "#fff" }}
              cursor={{ fill: 'transparent' }}
            />
            
            <Legend 
              verticalAlign="bottom" 
              align="center"
              iconType="circle"
              iconSize={10}
              wrapperStyle={{ paddingTop: "20px" }}
              formatter={(value) => (
                <span style={styles.legendText}>
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

const styles = {
  container: {
    padding: "30px",
    background: "#ffffff",
    borderRadius: "24px",
    border: "1px solid #f1f5f9",
    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)",
    fontFamily: "'Inter', sans-serif",
    position: "relative",
    overflow: "hidden"
  },
  title: { 
    margin: "0 0 25px 0", 
    fontSize: "18px", 
    fontWeight: "700", 
    color: "#0f172a",
    letterSpacing: "-0.5px"
  },
  centerLabel: {
    position: "absolute",
    top: "44%", // Centered relative to the Pie (Legend takes space at bottom)
    left: "50%",
    transform: "translate(-50%, -50%)",
    textAlign: "center",
    pointerEvents: "none",
    zIndex: 10
  },
  totalNumber: { 
    fontSize: "42px", 
    fontWeight: "900", 
    color: "#1e293b", 
    display: "block",
    lineHeight: "1"
  },
  totalLabel: { 
    fontSize: "11px", 
    fontWeight: "700", 
    color: "#94a3b8", 
    textTransform: "uppercase",
    letterSpacing: "1px",
    marginTop: "5px"
  },
  tooltip: {
    borderRadius: "12px",
    border: "none",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.2)",
    backgroundColor: "#0f172a",
    color: "#fff",
    padding: "12px",
    fontSize: "14px"
  },
  legendText: { 
    color: "#64748b", 
    fontWeight: "600", 
    fontSize: "13px", 
    marginLeft: "6px",
    textTransform: "capitalize"
  }
};

export default DepartmentChart;