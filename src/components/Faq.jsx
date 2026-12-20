import { useState } from 'react';
import { Link } from 'react-router-dom';
import { WHITE_LABEL_FAQS as faqs } from '../data/platformsData';

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section id="faq" className="section-faq">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header-center">
          <span className="badge-green">Frequently Asked Questions</span>
          <h2 className="section-title">
            Everything You Need to Know About <span className="glow-gradient-text">Our White-Label License</span>
          </h2>
          <p className="section-description">
            Clear, technical answers regarding all 7 platform deliverables, commercial resale rights,
            mobile app compilation, AWS infrastructure, and bespoke customization.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="faq-list">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className={`faq-card glass-panel ${isOpen ? 'faq-card-open' : ''}`}>
                <button
                  onClick={() => toggle(idx)}
                  className="faq-question-btn"
                  aria-expanded={isOpen}
                >
                  <span className="faq-q-text">{faq.question}</span>
                  <span className="faq-toggle-icon">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="faq-answer-content">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Support Callout */}
        <div className="faq-footer-callout">
          <span>Want to inspect every module, report &amp; API capability?</span>
          <Link to="/platforms" className="faq-ask-link" style={{ marginRight: '16px' }}>
            Browse 7-Platform Explorer &rarr;
          </Link>
          <a
            href="https://wa.me/917621908664?text=Hi%2C%20I%20have%20a%20specific%20question%20regarding%20the%20SavoryOps%20White%20Label%20source%20code"
            target="_blank"
            rel="noopener noreferrer"
            className="faq-ask-link"
          >
            Ask Us on WhatsApp (+91 7621908664) &rarr;
          </a>
        </div>
      </div>
    </section>
  );
};

export default Faq;
