import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { RefundPolicyModal } from '../../components/common/RefundPolicyModal';
import { SectionHeader } from '../../components/common/SectionHeader';
import './FaqSection.css';

/**
 * Interactive FAQ accordion answering common beginner and academy questions.
 */
export function FaqSection({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);
  const [refundOpen, setRefundOpen] = useState(false);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="section section--muted">
      <div className="container tc-faq__container">
        <SectionHeader
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          subtitle="Clear answers about who this course is for, schedules, mentor support, SEBI disclaimer, and our 100% refund policy."
          align="center"
        />

        <div className="tc-faq__list">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className={`tc-faq-item ${isOpen ? 'tc-faq-item--open' : ''}`}>
                <button
                  type="button"
                  className="tc-faq-item__trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(item.id)}
                >
                  <span>{item.question}</span>
                  <ChevronDown size={18} className="tc-faq-item__chevron" aria-hidden="true" />
                </button>
                {isOpen && (
                  <div className="tc-faq-item__answer">
                    <p>
                      {item.answer}
                      {item.hasRefundPolicyLink && (
                        <>
                          <button
                            type="button"
                            className="tc-faq-item__link-btn"
                            onClick={() => setRefundOpen(true)}
                          >
                            Detailed Refund Policy
                          </button>
                          .
                        </>
                      )}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <RefundPolicyModal isOpen={refundOpen} onClose={() => setRefundOpen(false)} />
    </section>
  );
}
