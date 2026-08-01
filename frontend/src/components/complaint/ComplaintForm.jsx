import { useSelector } from "react-redux";
import api from "../../services/api";
import "../../styles/complaintForm.css";

function ComplaintForm() {
  const complaintData =
    useSelector((state) => state.complaint.complaint) || {};

  const saveComplaint = async () => {
    if (Object.keys(complaintData).length === 0) {
      alert("Please upload a complaint first.");
      return;
    }

    try {
      await api.post("/save/", complaintData);
      alert("✅ Complaint saved successfully!");
    } catch (error) {
      console.error(error);
      alert("❌ Failed to save complaint.");
    }
  };

  return (
    <div>
      <h2 className="form-title">Complaint Details</h2>

      <div className="form-group">
        <label>Complaint Source</label>
        <input value={complaintData.complaint_source || ""} readOnly />
      </div>

      <div className="row">
        <div className="form-group">
          <label>Customer Name</label>
          <input value={complaintData.customer_name || ""} readOnly />
        </div>

        <div className="form-group">
          <label>Product Name</label>
          <input value={complaintData.product_name || ""} readOnly />
        </div>
      </div>

      <div className="row">
        <div className="form-group">
          <label>Strength</label>
          <input value={complaintData.product_strength || ""} readOnly />
        </div>

        <div className="form-group">
          <label>Batch Number</label>
          <input value={complaintData.batch_number || ""} readOnly />
        </div>
      </div>

      <div className="row">
        <div className="form-group">
          <label>Manufacturing Date</label>
          <input value={complaintData.manufacturing_date || ""} readOnly />
        </div>

        <div className="form-group">
          <label>Expiry Date</label>
          <input value={complaintData.expiry_date || ""} readOnly />
        </div>
      </div>

      <div className="row">
        <div className="form-group">
          <label>Quantity Affected</label>
          <input value={complaintData.quantity_affected || ""} readOnly />
        </div>

        <div className="form-group">
          <label>Complaint Type</label>
          <input value={complaintData.complaint_type || ""} readOnly />
        </div>
      </div>

      <div className="row">
        <div className="form-group">
          <label>Complaint Date</label>
          <input value={complaintData.complaint_date || ""} readOnly />
        </div>

        <div className="form-group">
          <label>Severity</label>
          <input value={complaintData.severity || ""} readOnly />
        </div>
      </div>

      <div className="form-group">
        <label>Priority</label>
        <input value={complaintData.priority || ""} readOnly />
      </div>

      <div className="form-group">
        <label>Complaint Description</label>
        <textarea
          rows="5"
          value={complaintData.complaint_description || ""}
          readOnly
        />
      </div>

      <button className="save-btn" onClick={saveComplaint}>
        💾 Save Complaint
      </button>
    </div>
  );
}

export default ComplaintForm;