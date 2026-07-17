import { useEffect, useState } from "react";
import FAQItem from "./FAQItem.jsx";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

function CourseFAQs() {
  const [faqs, setFaqs] = useState([]);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  const fetchFAQs = async () => {
    setStatus("loading");
    setError(null);

    try {
      const response = await fetch(`${API_URL}/faqs`);

      if (!response.ok) {
        throw new Error(`Unable to load FAQs. Error: ${response.status}`);
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("FAQ data is invalid.");
      }

      setFaqs(data);
      setStatus("succeeded");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to load FAQs.",
      );

      setStatus("failed");
    }
  };

  useEffect(() => {
    fetchFAQs();
  }, []);

  return (
    <section className="course-faq-section">
      <div className="course-extra-heading">
        <span>Support</span>
        <h2>Frequently Asked Questions</h2>
        <p>
          Find answers to common questions about studying and using this
          course.
        </p>
      </div>

      {status === "loading" && (
        <div className="faq-status">
          <div className="loading-spinner loading-spinner-small" />
          <p>Loading frequently asked questions...</p>
        </div>
      )}

      {status === "failed" && (
        <div className="faq-status faq-status-error">
          <p>{error}</p>

          <button type="button" onClick={fetchFAQs}>
            Retry
          </button>
        </div>
      )}

      {status === "succeeded" && faqs.length === 0 && (
        <div className="faq-status">
          <p>No frequently asked questions are available.</p>
        </div>
      )}

      {status === "succeeded" && faqs.length > 0 && (
        <div className="faq-list">
          {faqs.map((faq) => (
            <FAQItem
              key={faq.id}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default CourseFAQs;