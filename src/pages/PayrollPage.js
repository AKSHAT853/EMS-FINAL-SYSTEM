import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const PayrollPage = () => {
    const [payrollData, setPayrollData] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Updated default month to January or current month logic
    const [formData, setFormData] = useState({
        employeeId: '',
        employeeName: '',
        basicSalary: '',
        allowances: '',
        hra: '',
        pf: '',
        tax: '',
        month: 'January 2026' 
    });

    const API_URL = 'https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/payroll';

    // List of all months
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const fetchPayroll = async () => {
        try {
            const response = await axios.get(API_URL);
            setPayrollData(Array.isArray(response.data) ? response.data : []);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching payroll:", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPayroll();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(API_URL, formData);
            alert("Payroll record created successfully!");
            fetchPayroll();
            // Reset form but keep the month selection or reset to default
            setFormData({ 
                employeeId: '', 
                employeeName: '', 
                basicSalary: '', 
                allowances: '', 
                hra: '', 
                pf: '', 
                tax: '', 
                month: 'January 2026' 
            });
        } catch (error) {
            alert("Error creating record: " + (error.response?.data?.message || "Check console"));
        }
    };

    return (
        <div className="payroll-wrapper">
            <style>
                {`
                .payroll-wrapper { 
                    padding: 40px; 
                    background: #f8fafc; 
                    min-height: 100vh; 
                    font-family: 'Inter', system-ui, sans-serif;
                }

                .payroll-header { margin-bottom: 30px; }
                .payroll-header h2 { font-size: 24px; font-weight: 800; color: #1e293b; }

                .main-layout { 
                    display: grid; 
                    grid-template-columns: 320px 1fr; 
                    gap: 30px; 
                    max-width: 1400px;
                }

                .form-container {
                    background: #ffffff;
                    padding: 24px;
                    border-radius: 20px;
                    border: 1px solid #e2e8f0;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
                    height: fit-content;
                }

                .form-container h3 { font-size: 14px; text-transform: uppercase; letter-spacing: 1px; color: #64748b; margin-bottom: 20px; }

                .input-group { margin-bottom: 12px; }
                
                .payroll-input {
                    width: 100%;
                    padding: 12px 16px;
                    border-radius: 12px;
                    border: 1px solid #f1f5f9;
                    background: #f8fafc;
                    font-size: 13px;
                    font-weight: 600;
                    color: #1e293b;
                    outline: none;
                    transition: all 0.2s;
                    box-sizing: border-box;
                    appearance: none; /* Removes default arrow for cleaner look */
                }

                .payroll-input:focus {
                    background: #ffffff;
                    border-color: #6366f1;
                    box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
                }

                .create-btn {
                    width: 100%;
                    padding: 14px;
                    background: #6366f1;
                    color: white;
                    border: none;
                    border-radius: 12px;
                    font-weight: 700;
                    font-size: 14px;
                    cursor: pointer;
                    margin-top: 10px;
                    transition: all 0.2s;
                }

                .create-btn:hover { background: #4f46e5; transform: translateY(-1px); }

                .list-container { display: flex; flex-direction: column; gap: 15px; }

                .payroll-card {
                    background: #ffffff;
                    padding: 20px 30px;
                    border-radius: 16px;
                    border: 1px solid #e2e8f0;
                    display: grid;
                    grid-template-columns: 1.5fr 1fr 1fr 1fr 1fr 0.5fr;
                    align-items: center;
                    transition: all 0.2s;
                }

                .payroll-card:hover { border-color: #6366f1; transform: scale(1.005); }

                .emp-info .name { font-weight: 800; color: #1e293b; font-size: 14px; }
                .emp-info .id { 
                    font-size: 10px; 
                    font-weight: 800; 
                    background: #eef2ff; 
                    color: #6366f1; 
                    padding: 2px 6px; 
                    border-radius: 4px;
                    display: inline-block;
                    margin-top: 4px;
                }

                .amount { font-weight: 700; color: #1e293b; font-size: 14px; }
                .deduction { color: #ef4444; font-weight: 700; font-size: 13px; }
                .date-text { color: #94a3b8; font-size: 12px; font-weight: 600; text-align: right; }

                .list-header {
                    display: grid;
                    grid-template-columns: 1.5fr 1fr 1fr 1fr 1fr 0.5fr;
                    padding: 0 30px;
                    margin-bottom: 10px;
                    font-size: 11px;
                    font-weight: 800;
                    text-transform: uppercase;
                    color: #94a3b8;
                    letter-spacing: 0.5px;
                }
                `}
            </style>

            <div className="payroll-header">
                <h2>Payroll Management</h2>
            </div>

            <div className="main-layout">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="form-container">
                    <h3>Generate Payroll</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <input className="payroll-input" name="employeeId" placeholder="Employee ID" onChange={handleChange} value={formData.employeeId} required />
                        </div>
                        <div className="input-group">
                            <input className="payroll-input" name="employeeName" placeholder="Employee Name" onChange={handleChange} value={formData.employeeName} required />
                        </div>
                        <div className="input-group">
                            <input className="payroll-input" name="basicSalary" type="number" placeholder="Basic Salary (₹)" onChange={handleChange} value={formData.basicSalary} />
                        </div>
                        <div className="input-group">
                            <input className="payroll-input" name="hra" type="number" placeholder="HRA (₹)" onChange={handleChange} value={formData.hra} />
                        </div>
                        <div className="input-group">
                            <input className="payroll-input" name="allowances" type="number" placeholder="Allowances (₹)" onChange={handleChange} value={formData.allowances} />
                        </div>
                        <div className="input-group">
                            <input className="payroll-input" name="pf" type="number" placeholder="PF Deduction (₹)" onChange={handleChange} value={formData.pf} />
                        </div>
                        <div className="input-group">
                            <input className="payroll-input" name="tax" type="number" placeholder="Tax (₹)" onChange={handleChange} value={formData.tax} />
                        </div>
                        
                        {/* UPDATED MONTH SELECTOR */}
                        <div className="input-group">
                            <select className="payroll-input" name="month" onChange={handleChange} value={formData.month}>
                                {months.map(m => (
                                    <option key={m} value={`${m} 2026`}>{m} 2026</option>
                                ))}
                            </select>
                        </div>
                        
                        <button type="submit" className="create-btn">Create Record</button>
                    </form>
                </motion.div>

                <div className="list-container">
                    <div className="list-header">
                        <span>Employee</span>
                        <span>Basic</span>
                        <span>HRA</span>
                        <span>Allowances</span>
                        <span>PF / Tax</span>
                        <span style={{textAlign: 'right'}}>Date</span>
                    </div>
                    
                    <AnimatePresence>
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>Loading payroll records...</div>
                        ) : (
                            payrollData.map((item, index) => (
                                <motion.div 
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="payroll-card"
                                >
                                    <div className="emp-info">
                                        <div className="name">{item.employeeName}</div>
                                        <div className="id">{item.employee_id}</div>
                                    </div>
                                    <div className="amount">₹{item.basicSalary}</div>
                                    <div className="amount">₹{item.hra}</div>
                                    <div className="amount">₹{item.allowances}</div>
                                    <div className="deduction">₹{item.pf} / ₹{item.tax}</div>
                                    <div className="date-text">
                                        {new Date(item.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default PayrollPage;