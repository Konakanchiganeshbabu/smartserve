import React, { useState } from 'react';
import { 
  LuNavigation, LuFileText, LuMessageSquare, 
  LuCircleHelp, LuWrench, LuCalendarDays 
} from "react-icons/lu";
import './index.css';

const EarningsDashboard = ({ onUpdateSkillsClick }) => {
  const [viewMode, setViewMode] = useState('weekly');

  const data = {
    weekly: {
      amount: "₹10,000",
      points: "0,120 100,80 200,100 300,40 400,20 500,60 600,90",
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    },
    monthly: {
      amount: "₹45,200",
      points: "0,140 100,110 200,60 300,80 400,30 500,20 600,50",
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"]
    }
  };

  const quickActions = [
    { icon: <LuNavigation />, label: "Navigate to Job", color: "#1f5fd1" },
    { icon: <LuFileText />, label: "Submit Report", color: "#10b981" },
    { icon: <LuMessageSquare />, label: "Message Support", color: "#f59e0b" },
    { icon: <LuCircleHelp />, label: "Request Help", color: "#8b5cf6" },
    { 
      icon: <LuWrench />, 
      label: "Update Skills", 
      color: "#ef4444", 
      onClick: onUpdateSkillsClick // This opens the modal
    },
    { icon: <LuCalendarDays />, label: "Set Availability", color: "#06b6d4" },
  ];

  const currentData = data[viewMode];

  return (
    <div className="dashboard-grid-row">
      <div className="eo-card">
        <div className="eo-header">
          <div>
            <p className="eo-title">Earning's Overview</p>
            <h2 className="eo-amount">{currentData.amount}</h2>
          </div>
          <div className="eo-toggle">
            <button className={viewMode === 'weekly' ? 'active' : ''} onClick={() => setViewMode('weekly')}>Weekly</button>
            <button className={viewMode === 'monthly' ? 'active' : ''} onClick={() => setViewMode('monthly')}>Monthly</button>
          </div>
        </div>
        <div className="eo-chart-container">
          <svg viewBox="0 0 600 150" className="eo-svg">
            <defs>
              <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#1f5fd1', stopOpacity: 0.2 }} />
                <stop offset="100%" style={{ stopColor: '#1f5fd1', stopOpacity: 0 }} />
              </linearGradient>
            </defs>
            <path d={`M ${currentData.points} V 150 H 0 Z`} fill="url(#grad)" />
            <polyline fill="none" stroke="#1f5fd1" strokeWidth="3" points={currentData.points} />
          </svg>
          <div className="eo-days">
            {currentData.labels.map(label => <span key={label}>{label}</span>)}
          </div>
        </div>
      </div>

      <div className="qa-card">
        <p className="qa-title">Quick Actions</p>
        <div className="qa-grid">
          {quickActions.map((action, index) => (
            <div 
              key={index} 
              className="qa-item" 
              onClick={action.onClick} 
              style={{ cursor: action.onClick ? 'pointer' : 'default' }}
            >
              <div className="qa-icon" style={{ backgroundColor: `${action.color}15`, color: action.color }}>
                {action.icon}
              </div>
              <span>{action.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EarningsDashboard;