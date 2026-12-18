import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SectionHeader } from '../../components/common/SectionHeader';
import './FaqSection.css';

/**
 * Interactive FAQ accordion answering common beginner and academy questions.
 */
export function FaqSection({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="section section--muted">
      <div className="container tc-faq__container">
        <SectionHeader
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          subtitle="Clear answers about our Online & Offline batch timings, ₹5,000 Inaugural Offer, and 5 years mentor support."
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
                {isOpen && <p className="tc-faq-item__answer">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
