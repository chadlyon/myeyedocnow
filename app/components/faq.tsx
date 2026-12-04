"use client";

import { useState } from "react";

const questions = [
  {
    question: "What happens during a Dry Eye Disease evaluation?",
    answer:
      "Dr. Cho takes time to hear about your symptoms, review relevant health and lifestyle factors, and assess your tear film, eyelid margins, and eye surface. TFOS DEWS III emphasizes pairing symptoms with objective findings; together, these help identify contributing factors and guide a personalized plan.",
  },
  {
    question: "Do you accept vision or medical insurance?",
    answer:
      "Insurance details are being confirmed. Please contact the office before your visit to ask about your plan and available payment options.",
  },
  {
    question:
      "How is a Dry Eye Disease specialist different from a routine eye exam?",
    answer:
      "A routine eye exam often focuses on your vision and glasses or contact lens prescription. A Dry Eye Disease consultation looks more closely at symptoms and findings related to tear film stability, eyelid health, and the eye surface to help identify what may be contributing to discomfort.",
  },
  {
    question: "Where is the office located?",
    answer:
      "Dr. Cho's can see patients at many locations in Pennsylvania including Wayne, King of Prussia, and Pottstown. Please contact the office for more information.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="faq-section section-space" id="faq" aria-labelledby="faq-heading">
      <div className="section-shell faq-shell">
        <div className="faq-heading">
          <p className="eyebrow">Good to know</p>
          <h2 id="faq-heading">
            A few things you
            <br />
            <em>might be wondering.</em>
          </h2>
          <p>
            Clear answers can make the first step feel a little easier. Have
            another question? We&apos;re happy to hear from you.
          </p>
        </div>

        <div className="faq-list">
          {questions.map(({ question, answer }, index) => {
            const isOpen = openIndex === index;
            const questionId = `faq-question-${index + 1}`;
            const answerId = `faq-answer-${index + 1}`;

            return (
              <div className="faq-item" key={question}>
                <h3 className="faq-question-heading">
                  <button
                    className="faq-question"
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{question}</span>
                    <span className="faq-indicator" aria-hidden="true">
                      +
                    </span>
                  </button>
                </h3>
                <div
                  className={`faq-answer${isOpen ? " is-open" : ""}`}
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-answer-inner">
                    <p>{answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
