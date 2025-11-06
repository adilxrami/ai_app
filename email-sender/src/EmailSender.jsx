import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./index.css";

export default function EmailSender() {
  const [emails, setEmails] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // 🧩 Extract all emails from any text
  const extractEmails = (text) => {
    const regex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    const found = text.match(regex);
    return found ? [...new Set(found.map((e) => e.trim().toLowerCase()))] : [];
  };

  const sendEmails = async () => {
    if (loading) return;

    const recipients = extractEmails(emails);

    if (!recipients.length || !subject || !body) {
      alert("Please include at least one valid email, a subject, and a message.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/send-emails", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, body, recipients }),
      });

      const result = await response.json();
      alert(result.message || result.error);
    } catch (error) {
      alert("Failed to send emails: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="email-container">
      <div data-aos="zoom-in" className="email-card">
        <h2 data-aos="fade-up" className="email-title">
          ✉️ Bulk Email Sender
        </h2>

        <div className="space-y-5" data-aos="fade-up" data-aos-delay="200">
          <textarea
            placeholder="Paste text, emails, or any content (we’ll find all emails automatically)"
            value={emails}
            onChange={(e) => setEmails(e.target.value)}
            className="email-textarea h-32"
          />

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="email-input"
          />

          <textarea
            placeholder="Email body..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="email-textarea"
          />

          <button
            onClick={sendEmails}
            disabled={loading}
            className="email-button"
          >
            {loading ? "Sending..." : "🚀 Send Emails"}
          </button>
        </div>

        <p data-aos="fade-up" data-aos-delay="400" className="email-footer">
          Designed with ❤️ for professionals
        </p>
      </div>
    </div>
  );
}
