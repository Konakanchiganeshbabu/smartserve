import API_BASE_URL from '../../config';
import React, { useState, useEffect, useCallback } from "react";
import { LuNavigation } from "react-icons/lu";
import { MdPersonOutline } from "react-icons/md";
import { IoLocationOutline, IoCallOutline } from "react-icons/io5";
import Cookies from "js-cookie";
import { ThreeDots } from 'react-loader-spinner';
import './index.css';

const ProviderActiveJob = ({ onJobCompleted }) => {
    const [activeJob, setActiveJob] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const fetchActiveJob = useCallback(async () => {
        const token = Cookies.get("smartserve_token");
        try {
            const response = await fetch(`${API_BASE_URL}/provider/active-job`, {
                headers: { "Authorization": `Bearer ${token}` }
            });
            const data = await response.json();
            setActiveJob(data);
        } catch (error) {
            console.error("Error fetching active job", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchActiveJob();
    }, [fetchActiveJob]);

    const handleMarkComplete = async () => {
        const amount = prompt("Enter the service amount received:");
        if (!amount) return;

        const token = Cookies.get("smartserve_token");
        try {
            const response = await fetch(`${API_BASE_URL}/bookings/complete/${activeJob._id}`, {
                method: "PATCH",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}` 
                },
                body: JSON.stringify({ paidAmount: amount })
            });

            if (response.ok) {
                alert("Job completed!");
                fetchActiveJob(); // Re-fetch to see the next job in queue
                if (onJobCompleted) onJobCompleted(); // Update stats in Dashboard
            }
        } catch (error) {
            alert("Failed to complete job");
        }
    };

    if (isLoading) {
        return (
            <div className="ajc-loader-container">
                <ThreeDots color="#10609D" height={30} width={30} />
            </div>
        );
    }

    if (!activeJob) {
        return (
            <div className="ajc-wrapper no-job">
                <p className="no-active-job-dec">No active jobs at the moment. Check your bookings tab!</p>
            </div>
        );
    }

    return (
        <div className="ajc-wrapper">
            <div className="ajc-info-section">
                <div className="ajc-icon-badge"><LuNavigation /></div>
                <div className="ajc-text-content">
                    <div className="ajc-status-header">
                        <span className="ajc-live-dot"></span> 
                        <span className="ajc-status-text">Current Focus: {activeJob.serviceName}</span>
                    </div>
                    <div className="ajc-meta-row">
                        <div className="ajc-meta-item">
                            <MdPersonOutline className="ajc-meta-icon"/>
                            <span>{activeJob.userId?.name}</span>
                        </div>
                        <div className="ajc-meta-item">
                            <IoLocationOutline className="ajc-meta-icon"/>
                            <span>{activeJob.userId?.area}, {activeJob.userId?.city}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="ajc-actions">
                <a href={`tel:${activeJob.userId?.contactNumber}`} className="ajc-btn ajc-btn-call">
                    <IoCallOutline /> <span>Call</span>
                </a>
                <button className="ajc-btn ajc-btn-nav" onClick={() => alert("Opening Maps...")}>
                    <LuNavigation /> <span>Map</span>
                </button>
                <button className="ajc-btn ajc-btn-done" onClick={handleMarkComplete}>
                    Mark Complete
                </button>
            </div>
        </div>
    );
};

export default ProviderActiveJob;