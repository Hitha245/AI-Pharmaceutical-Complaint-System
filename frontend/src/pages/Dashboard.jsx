import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    high: 0,
    urgent: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get("/dashboard/");
      setStats(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <h1>🏥 AI Complaint Management System</h1>
        <p>Welcome back! Here's an overview of your complaint management dashboard.</p>
      </div>

      <div className="stats-container">

        <div className="stat-card blue">
          <h2>{stats.total}</h2>
          <p>Total Complaints</p>
        </div>

        <div className="stat-card orange">
          <h2>{stats.high}</h2>
          <p>High Severity</p>
        </div>

        <div className="stat-card red">
          <h2>{stats.urgent}</h2>
          <p>Urgent Priority</p>
        </div>

      </div>

      <div className="recent-card">
        <h2>📋 Dashboard Overview</h2>

        <p>
          This dashboard provides a quick summary of pharmaceutical customer complaints.
        </p>

        <ul>
          <li>📄 Upload complaint PDFs</li>
          <li>🤖 Extract complaint details using AI</li>
          <li>💾 Save complaints to MySQL</li>
          <li>💬 Chat with AI about complaints</li>
          <li>📜 View complaint history</li>
        </ul>

      </div>

    </div>
  );
}

export default Dashboard;