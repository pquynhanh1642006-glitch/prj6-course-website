import { useState } from "react";

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen((currentValue) => !currentValue);
  };

  return (
    <article className={`faq-item ${isOpen ? "faq-item-open" : ""}`}>
      <button
        type="button"
        className="faq-question"
        onClick={handleToggle}
        aria-expanded={isOpen}
      >
        <span>{question}</span>

        <span className="faq-arrow" aria-hidden="true">
          {isOpen ? "↑" : "↓"}
        </span>
      </button>

      {isOpen && (
        <div className="faq-answer">
          <p>{answer}</p>
        </div>
      )}
    </article>
  );
}

export default FAQItem;