import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Send, X } from 'lucide-react';
import { academyInfo } from '../../config/academyInfo';
import { academyService } from '../../services/academyService';
import './WhatsAppWidget.css';

const QUICK_TOPICS = [
  {
    label: 'Online Courses & One-to-One',
    message:
      'Hi TradeTorque Academy! Please share details for the Mon, Wed, Fri 9:30 PM Online Courses or One-to-One Mentorship.',
  },
  {
    label: 'Offline ₹5,000 Offer',
    message:
      'Hi TradeTorque Academy! I would like to know more about the upcoming Offline batches (Weekday Mon/Wed/Fri or Weekend Sat/Sun) with the ₹5,000 Inaugural Offer.',
  },
  {
    label: '5-Yr Mentor Support',
    message:
      'Hi TradeTorque Academy! I want to know more about the 5 years mentor support and which course fits me best.',
  },
];

function WhatsAppIcon({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.84 2.04.91 2.19.08.15.13.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.07.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

/**
 * Always-visible bottom-right floating WhatsApp Contact Us launcher and popup card.
 */
export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState(academyInfo.contact.whatsappDefaultMessage);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleOpenWhatsApp = (event) => {
    event.preventDefault();
    const baseText = message.trim() || academyInfo.contact.whatsappDefaultMessage;
    const lead = academyService.getSavedLead();
    const savedName = (lead.fullName || '').trim();
    const hasNameInText = /name:/i.test(baseText);
    const nameSuffix =
      savedName && !hasNameInText
        ? `\nName: ${savedName}${lead.phone?.trim() ? `, Phone: ${lead.phone.trim()}` : ''}`
        : '';
    const url = `https://wa.me/${academyInfo.contact.whatsapp}?text=${encodeURIComponent(
      `${baseText}${nameSuffix}`
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const widgetMarkup = (
    <div className="tc-wa-widget" aria-live="polite">
      {isOpen && (
        <section
          className="tc-wa-popup"
          role="dialog"
          aria-label="Contact us on WhatsApp"
        >
          <header className="tc-wa-popup__header">
            <div className="tc-wa-popup__agent">
              <span className="tc-wa-popup__avatar" aria-hidden="true">
                <WhatsAppIcon size={20} />
              </span>
              <div>
                <strong>{academyInfo.fullName}</strong>
                <small>
                  <span className="tc-wa-popup__online-dot" aria-hidden="true" />
                  Admissions Desk · WhatsApp
                </small>
              </div>
            </div>

            <button
              type="button"
              className="tc-wa-popup__close"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp contact popup"
            >
              <X size={18} />
            </button>
          </header>

          <div className="tc-wa-popup__body">
            <div className="tc-wa-popup__bubble">
              Hello! Have questions about our trading courses or live online batch
              timings? Message us directly on WhatsApp.
            </div>

            <div className="tc-wa-popup__topics" aria-label="Quick message topics">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic.label}
                  type="button"
                  className={`tc-wa-popup__topic ${
                    message === topic.message ? 'tc-wa-popup__topic--active' : ''
                  }`}
                  onClick={() => setMessage(topic.message)}
                >
                  {topic.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleOpenWhatsApp} className="tc-wa-popup__form">
              <label htmlFor="tc-wa-message" className="tc-wa-sr-only">
                WhatsApp message
              </label>
              <textarea
                id="tc-wa-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
              />
              <button type="submit" className="tc-wa-popup__send">
                <Send size={15} aria-hidden="true" />
                Chat on WhatsApp
              </button>
            </form>
          </div>
        </section>
      )}

      <button
        type="button"
        className={`tc-wa-launcher ${isOpen ? 'tc-wa-launcher--open' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close WhatsApp contact popup' : 'Contact us on WhatsApp'}
      >
        <span className="tc-wa-launcher__label">Contact Us</span>
        <span className="tc-wa-launcher__circle" aria-hidden="true">
          {isOpen ? <X size={22} /> : <WhatsAppIcon size={24} />}
        </span>
      </button>
    </div>
  );

  return createPortal(widgetMarkup, document.body);
}
