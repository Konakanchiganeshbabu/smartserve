import React from 'react';
import { LuWallet, LuChartBar } from "react-icons/lu";
import { AiOutlineFileDone } from "react-icons/ai";
import { CiStar } from "react-icons/ci";
import './index.css';

const ProviderStats = ({ todayEarnings, completedJobs, totalEarnings }) => {
  const statsData = [
    {
      id: 1,
      label: "TODAY'S EARNINGS",
      value: `₹${todayEarnings || 0}`,
      trend: "+0%", 
      isPositive: true,
      icon: <LuWallet />,
      colorClass: "pst-blue"
    },
    {
      id: 2,
      label: "COMPLETED JOBS",
      value: completedJobs || 0,
      trend: "Total",
      isPositive: true,
      icon: <AiOutlineFileDone />,
      colorClass: "pst-green"
    },
    {
      id: 3,
      label: "AVG. RATING",
      value: "4.87", 
      trend: "+0.02",
      isPositive: true,
      icon: <CiStar />,
      colorClass: "pst-orange"
    },
    {
      id: 4,
      label: "TOTAL EARNINGS",
      value: `₹${totalEarnings || 0}`,
      trend: "Lifetime",
      isPositive: true,
      icon: <LuChartBar />,
      colorClass: "pst-purple"
    }
  ];

  return (
    <div className="pst-container">
      {statsData.map((stat) => (
        <div key={stat.id} className="pst-card">
          <div className="pst-content">
            <p className="pst-label">{stat.label}</p>
            <h2 className="pst-value">{stat.value}</h2>
            <p className={`pst-trend ${stat.isPositive ? 'pos' : 'neg'}`}>
              {stat.isPositive ? '↗' : '↘'} {stat.trend}
            </p>
          </div>
          <div className={`pst-icon-box ${stat.colorClass}`}>
            {stat.icon}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProviderStats;