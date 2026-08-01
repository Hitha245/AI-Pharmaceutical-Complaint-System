import ComplaintForm from "../components/complaint/ComplaintForm";
import AIAssistant from "../components/ai/AIAssistant";

import "../styles/complaints.css";

function Complaints() {
  return (
    <div className="page">

      <h1 className="title">
        AI Complaint Management System
      </h1>

      <div className="complaints-layout">

        <div className="card left">
          <ComplaintForm />
        </div>

        <div className="card right">
          <AIAssistant />
        </div>

      </div>

    </div>
  );
}

export default Complaints;