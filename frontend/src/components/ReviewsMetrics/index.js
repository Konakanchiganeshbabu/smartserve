import API_BASE_URL from '../../config';
import React, { useState, useEffect, useCallback } from 'react';
import Cookies from "js-cookie";
import { LuStar } from "react-icons/lu";
import './index.css';

const ReviewsMetrics = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Helper to format Date
  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const fetchReviews = useCallback(async () => {
    const token = Cookies.get("smartserve_token");
    try {
      const response = await fetch(`${API_BASE_URL}/providers/reviews`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setReviews(data);
      }
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  // --- DYNAMIC CALCULATIONS ---
  const averageRating = reviews.length 
    ? (reviews.reduce((acc, rev) => acc + rev.rating, 0) / reviews.length).toFixed(1) 
    : "0.0";

  // Convert Rating to Percentage (e.g., 4.5/5 = 90%)
  const satisfactionPercent = reviews.length 
    ? Math.round((parseFloat(averageRating) / 5) * 100) 
    : 100;

  const metricData = [
    { label: "Job Completion Rate", percent: "96%", sub: "96% of accepted jobs completed" },
    { label: "On-Time Arrival", percent: "89%", sub: "89% punctual arrivals" },
    { 
      label: "Customer Satisfaction", 
      percent: `${satisfactionPercent}%`, 
      sub: `Based on ${reviews.length} original reviews` 
    },
    { label: "Response Time", percent: "82%", sub: "Avg. 4 min response time" }
  ];

  return (
    <div className="rm-layout">
      {/* --- LIVE RECENT REVIEWS --- */}
      <div className="rm-card">
        <div className="rm-header">
          <h3 className="rm-title">Recent Reviews</h3>
          <div className="rm-avg-pill"><LuStar className="star-fill" /> {averageRating}</div>
        </div>
        
        {loading ? (
          <p className="rm-sub-text">Loading reviews...</p>
        ) : reviews.length === 0 ? (
          <p className="rm-sub-text">No reviews received yet.</p>
        ) : (
          reviews.map((rev) => (
            <div className="rm-review-block" key={rev._id}>
              <div className="rm-user-info">
                <div className="rm-avatar">{rev.userId?.name?.[0] || "U"}</div>
                <div className="rm-meta">
                  <div className="rm-name-row">
                    <span className="rm-user-name">{rev.userId?.name || "Customer"}</span>
                    <span className="rm-time-stamp">{formatTimeAgo(rev.createdAt)}</span>
                  </div>
                  <div className="rm-star-row">
                    <div className="star-group">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <LuStar key={s} className={s <= rev.rating ? "star-active" : "star-dim"} />
                      ))}
                    </div>
                    <span className="rm-task-label">Verified Job</span>
                  </div>
                </div>
              </div>
              <p className="rm-text">{rev.review}</p>
            </div>
          ))
        )}
      </div>

      {/* --- PERFORMANCE METRICS --- */}
      <div className="rm-card">
        <h3 className="rm-title" style={{ marginBottom: '25px' }}>Performance Metrics</h3>
        {metricData.map((m, index) => (
          <div className="rm-metric-box" key={index}>
            <div className="rm-metric-labels">
              <span className="rm-label">{m.label}</span>
              <span className="rm-val">{m.percent}</span>
            </div>
            <div className="rm-bar-bg">
              <div className="rm-bar-fill" style={{ width: m.percent }}></div>
            </div>
            <p className="rm-sub-text">{m.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewsMetrics;