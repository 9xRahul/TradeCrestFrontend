import { useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { RefundPolicyModal } from '../../components/common/RefundPolicyModal';
import { academyInfo } from '../../config/academyInfo';
import { academyService } from '../../services/academyService';
import './DemoAndFloorSection.css';

/**
 * Combines:
 * 1. Our Promise: 100% Fee Refund (with Detailed Refund Policy modal link)
 * 2. Live Trading Floor (Launching Soon!)
 * 3. Book Your Free 15-Minute Demo Class scheduler
 */
export function DemoAndFloorSection({ refundPromise, tradingFloor, demoClass }) {
  const savedLead = academyService.getSavedLead();
  const [refundOpen, setRefundOpen] = useState(false);
  const [name, setName] = useState(savedLead.fullName || '');
  const [phone, setPhone] = useState(savedLead.phone || '');
  const [selectedSlot, setSelectedSlot] = useState(demoClass.slots[0] || '');
  const [confirmation, setConfirmation] = useState('');
  const [waError, setWaError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleNameChange = (value) => {
    setName(value);
    setWaError('');
    academyService.saveLead({ fullName: value });
  };

  const handlePhoneChange = (value) => {
    setPhone(value);
    academyService.saveLead({ phone: value });
  };

  const handleDemoSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setWaError('');
    try {
      academyService.saveLead({ fullName: name.trim(), phone: phone.trim() });
      const response = await academyService.submitInquiry({
        fullName: name.trim(),
        phone: phone.trim(),
        interestedCourse: `Free 15-Minute Demo Class (${selectedSlot})`,
        message: 'Requested free 15-minute demo session.',
      });
      setConfirmation(
        response.message ||
          'Demo request received! Our TradeTorque mentor desk will confirm your 15-minute slot shortly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const openWhatsAppReservation = (text) => {
    const url = `https://wa.me/${academyInfo.contact.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleDemoWhatsApp = () => {
    const latestLead = academyService.getSavedLead();
    const effectiveName = name.trim() || (latestLead.fullName || '').trim();
    const effectivePhone = phone.trim() || (latestLead.phone || '').trim();

    if (!effectiveName) {
      setWaError('Please enter your name in the form before booking via WhatsApp.');
      document.getElementById('demoName')?.focus();
      return;
    }

    setWaError('');
    const phonePart = effectivePhone ? `, Phone: ${effectivePhone}` : '';
    openWhatsAppReservation(
      `Hi TradeTorque! I'd like to book a free 15-minute demo class (${selectedSlot}). Name: ${effectiveName}${phonePart}`
    );
  };

  const handleFloorReserveWhatsApp = () => {
    const latestLead = academyService.getSavedLead();
    const effectiveName = name.trim() || (latestLead.fullName || '').trim();
    const nameSuffix = effectiveName ? ` Name: ${effectiveName}.` : '';
    openWhatsAppReservation(
      `Hi TradeTorque! I would like to reserve a seat for the upcoming Live Trading Floor (Tue/Thu 9:00 AM – 3:30 PM).${nameSuffix}`
    );
  };

  return (
    <section id="demo" className="section section--muted">
      <div className="container tc-df-stack">
        {/* 100% Fee Refund Promise */}
        <div className="tc-promise-banner">
          <div className="tc-promise-banner__content">
            <Badge variant="emerald">
              <ShieldCheck size={14} aria-hidden="true" />
              {refundPromise.eyebrow}
            </Badge>
            <h2>{refundPromise.title}</h2>
            <p>{refundPromise.description}</p>
          </div>
          <button
            type="button"
            className="tc-promise-banner__btn"
            onClick={() => setRefundOpen(true)}
          >
            {refundPromise.ctaLabel}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Live Trading Floor + Schedule a 15-Minute Demo */}
        <div className="tc-df-grid">
          <article id="trading-floor" className="tc-floor-card">
            <div className="tc-floor-card__top">
              <span className="tc-floor-card__icon" aria-hidden="true">
                <Users size={20} />
              </span>
              <span className="tc-coming-soon-pill">
                <span className="tc-coming-soon-pill__dot" aria-hidden="true" />
                {tradingFloor.badge}
              </span>
            </div>

            <h3>{tradingFloor.title}</h3>
            <p className="tc-floor-card__desc">{tradingFloor.description}</p>

            <dl className="tc-floor-card__details">
              {tradingFloor.highlights.map((item) => (
                <div key={item.label} className="tc-floor-detail">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>

            <button
              type="button"
              className="tc-floor-card__cta"
              onClick={handleFloorReserveWhatsApp}
            >
              <Sparkles size={15} aria-hidden="true" />
              Reserve Seat in Advance
            </button>
          </article>

          <article className="tc-demo-card">
            <div className="tc-demo-card__head">
              <Badge variant="navy">
                <CalendarClock size={14} aria-hidden="true" />
                {demoClass.eyebrow}
              </Badge>
              <h3>{demoClass.title}</h3>
              <p>{demoClass.description}</p>
            </div>

            <form className="tc-demo-form" onSubmit={handleDemoSubmit}>
              <div className="tc-demo-form__row">
                <div className="tc-field">
                  <label htmlFor="demoName">Full Name</label>
                  <input
                    id="demoName"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="Your name"
                  />
                </div>
                <div className="tc-field">
                  <label htmlFor="demoPhone">WhatsApp / Phone</label>
                  <input
                    id="demoPhone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                  />
                </div>
              </div>

              <div className="tc-field">
                <label htmlFor="demoSlot">Preferred 15-Minute Window</label>
                <select
                  id="demoSlot"
                  value={selectedSlot}
                  onChange={(e) => setSelectedSlot(e.target.value)}
                >
                  {demoClass.slots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div className="tc-demo-form__actions">
                <button type="submit" className="tc-demo-form__submit" disabled={submitting}>
                  {submitting ? 'Booking...' : 'Schedule Free Demo'}
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="tc-demo-form__wa"
                  onClick={handleDemoWhatsApp}
                >
                  Book via WhatsApp
                </button>
              </div>

              {waError && (
                <p className="tc-demo-form__error" role="alert">
                  {waError}
                </p>
              )}

              {confirmation && (
                <div className="tc-demo-form__confirm" role="status">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{confirmation}</span>
                </div>
              )}
            </form>
          </article>
        </div>
      </div>

      <RefundPolicyModal isOpen={refundOpen} onClose={() => setRefundOpen(false)} />
    </section>
  );
}
