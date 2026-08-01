import { Link, useLocation } from "react-router-dom";

import {
  LayoutDashboard,
  FileText,
  History,
  ShieldCheck,
} from "lucide-react";

import "../../styles/sidebar.css";

function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar">

      <div className="sidebar-top">

        <div className="logo-icon">
          <ShieldCheck size={28} />
        </div>

        <div>
          <h2>AI Complaint</h2>
          <span>Management System</span>
        </div>

      </div>

      <nav className="sidebar-nav">

        <Link
          to="/"
          className={location.pathname === "/" ? "active" : ""}
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>

        <Link
          to="/complaints"
          className={location.pathname === "/complaints" ? "active" : ""}
        >
          <FileText size={20} />
          <span>Complaints</span>
        </Link>

        <Link
          to="/history"
          className={location.pathname === "/history" ? "active" : ""}
        >
          <History size={20} />
          <span>History</span>
        </Link>

      </nav>

      <div className="sidebar-footer">

        <p>Powered by</p>

        <strong>LangGraph + Groq</strong>

      </div>

    </aside>
  );
}

export default Sidebar;