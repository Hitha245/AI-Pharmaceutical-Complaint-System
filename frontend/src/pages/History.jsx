import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/history.css";

function History() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await api.get("/history/");
      setComplaints(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load complaint history.");
    }
  };

  const deleteComplaint = async (id) => {
    if (!window.confirm("Are you sure you want to delete this complaint?"))
      return;

    try {
      await api.delete(`/history/${id}`);
      fetchComplaints();
    } catch (error) {
      console.error(error);
      alert("Failed to delete complaint.");
    }
  };

  return (
    <div className="history">

      <h1 className="title">Complaint History</h1>

      <div className="history-card">

        {complaints.length === 0 ? (
          <p>No complaints found.</p>
        ) : (
          <table className="history-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Severity</th>
                <th>Priority</th>
                <th>Complaint Type</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {complaints.map((item) => (

                <tr key={item.id}>

                  <td>{item.id}</td>

                  <td>{item.customer_name}</td>

                  <td>{item.product_name}</td>

                  <td>
                    <span
                      className={
                        item.severity === "High"
                          ? "badge-high"
                          : item.severity === "Medium"
                          ? "badge-medium"
                          : "badge-low"
                      }
                    >
                      {item.severity}
                    </span>
                  </td>

                  <td>
                    <span
                      className={
                        item.priority === "Urgent"
                          ? "badge-urgent"
                          : "badge-normal"
                      }
                    >
                      {item.priority}
                    </span>
                  </td>

                  <td>{item.complaint_type}</td>

                  <td>{item.complaint_date}</td>

                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteComplaint(item.id)}
                    >
                      🗑 Delete
                    </button>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>
        )}

      </div>

    </div>
  );
}

export default History;