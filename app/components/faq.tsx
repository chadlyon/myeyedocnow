"use client";

import { useState } from "react";

const questions = [
  {
    question: "What happens during a dry eye evaluation?",
    answer:
      "Dr. Cho takes time for a comprehensive assessment of your tear quality, eyelid health, and everyday factors that may affect your eyes. Together, you can use what she learns to build a care plan tailored to you.",
  },
  {
    question: "Do you accept vision or medical insurance?",
    answer:
      "Insurance details are being confirmed. Please contact the office before your visit to ask about your plan and available payment options.",
  },
  {
    question: "How is a dry eye specialist different from a routine eye exam?",
    answer:
      "A routine eye exam often focuses on your vision and glasses or contact lens prescription. A dedicated dry eye consultation takes a closer look at possible causes of discomfort, including inflammation and tear film instability.",
  },
  {
    question: "Where is the office located?",
    answer:
      "The office is at 85 Old Eagle School Rd, Suite 203, Wayne, PA 19087. Please contact the office for parking information.",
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
