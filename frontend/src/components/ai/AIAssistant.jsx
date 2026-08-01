import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import "../../styles/aiAssistant.css";

import api from "../../services/api";
import { setComplaint } from "../../redux/complaintSlice";

function AIAssistant() {
  const dispatch = useDispatch();

  const complaintData =
  useSelector((state) => state.complaint.complaint) || {};


  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [chat, setChat] = useState([
    {
      sender: "AI",
      text: "👋 Hello! Upload a complaint PDF and I'll extract the complaint. Then ask me anything about it.",
    },
  ]);

  const uploadFile = async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const response = await api.post("/upload/", formData);

      // Save complaint in Redux
     dispatch(setComplaint(response.data));

      setChat([
        {
          sender: "AI",
          text: "✅ Complaint extracted successfully! Ask me anything about this complaint.",
        },
      ]);
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    if (!complaintData || Object.keys(complaintData).length === 0) {
      alert("Please upload a complaint first.");
      return;
    }

    const userMessage = message;

    setChat((prev) => [
      ...prev,
      {
        sender: "You",
        text: userMessage,
      },
    ]);

    setMessage("");

    try {
      const response = await api.post("/chat/", {
        complaint: complaintData,
        message: userMessage,
      });

      setChat((prev) => [
        ...prev,
        {
          sender: "AI",
          text: response.data.reply,
        },
      ]);
    } catch (error) {
      console.error(error);

      setChat((prev) => [
        ...prev,
        {
          sender: "AI",
          text: "❌ Unable to get AI response.",
        },
      ]);
    }
  };

  return (
  <div className="ai-card">

    <h2>AI Complaint Intake Assistant</h2>

    <div className="upload-box">

      <label>

        <div className="upload-icon">📄</div>

        <div className="upload-title">
          Upload Complaint PDF
        </div>

        <div className="upload-subtitle">
          Click to browse your PDF
        </div>

        <input
          className="file-input"
          type="file"
          accept=".pdf"
          onChange={uploadFile}
        />

      </label>

    </div>

    <progress
  className="progress-bar"
  value={loading ? 100 : 0}
  max="100"
/>
    <p className="status-text">
      {loading
        ? "Extracting complaint..."
        : "Waiting for complaint upload..."}
    </p>

    <div className="chat-box">

      {chat.map((msg, index) => (

        <div
          key={index}
          className={
            msg.sender === "AI"
              ? "chat-message ai"
              : "chat-message user"
          }
        >

          <div className="bubble">
            {msg.text}
          </div>

        </div>

      ))}

    </div>

    <div className="chat-input">

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask AI..."
      />

      <button onClick={sendMessage}>
        Send
      </button>

    </div>

  </div>
);}
export default AIAssistant;