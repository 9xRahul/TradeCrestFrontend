import { useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  ShieldCheck,
  Sparkles,
  Ticket,
  Users,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { RefundPolicyModal } from '../../components/common/RefundPolicyModal';
import { academyInfo } from '../../config/academyInfo';
import { academyService } from '../../services/academyService';
import './DemoAndFloorSection.css';

const FLOOR_ICONS = [CalendarClock, Ticket, Sparkles];

/**
 * Displays:
 * 1. Our Promise: 100% Fee Refund (with Detailed Refund Policy modal link)
 * 2. Live Trading Floor (Launching Soon!)
 */
export function DemoAndFloorSection({ refundPromise, tradingFloor }) {
  const [refundOpen, setRefundOpen] = useState(false);

  const handleFloorReserveWhatsApp = () => {
    const latestLead = academyService.getSavedLead();
    const effectiveName = (latestLead.fullName || '').trim();
    const nameSuffix = effectiveName ? ` Name: ${effectiveName}.` : '';
    const text = `Hi TradeTorque! I would like to reserve a seat for the upcoming Live Trading Floor (Tue/Thu 9:00 AM – 3:30 PM).${nameSuffix}`;
    window.open(
      `https://wa.me/${academyInfo.contact.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="trading-floor" className="section section--muted">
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

        {/* Live Trading Floor */}
        <article className="tc-floor-card">
          <div className="tc-floor-card__header">
            <div className="tc-floor-card__title-group">
              <span className="tc-floor-card__icon" aria-hidden="true">
                <Users size={22} />
              </span>
              <div>
                <span className="tc-floor-card__eyebrow">Shared Trader Workspace</span>
                <h3>{tradingFloor.title}</h3>
              </div>
            </div>

            <span className="tc-coming-soon-pill">
              <span className="tc-coming-soon-pill__dot" aria-hidden="true" />
              {tradingFloor.badge}
            </span>
          </div>

          <p className="tc-floor-card__desc">{tradingFloor.description}</p>

          <dl className="tc-floor-card__grid">
            {tradingFloor.highlights.map((item, idx) => {
              const Icon = FLOOR_ICONS[idx] || Sparkles;
              return (
                <div key={item.label} className="tc-floor-detail">
                  <div className="tc-floor-detail__head">
                    <span className="tc-floor-detail__icon" aria-hidden="true">
                      <Icon size={15} />
                    </span>
                    <dt>{item.label}</dt>
                  </div>
                  <dd>{item.value}</dd>
                </div>
              );
            })}
          </dl>

          <div className="tc-floor-card__footer">
            <p className="tc-floor-card__note">
              Trade alongside peers with structured discipline — Tuesday &amp; Thursday market sessions.
            </p>
            <button
              type="button"
              className="tc-floor-card__cta"
              onClick={handleFloorReserveWhatsApp}
            >
              <Sparkles size={15} aria-hidden="true" />
              Reserve Seat in Advance
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>

      <RefundPolicyModal isOpen={refundOpen} onClose={() => setRefundOpen(false)} />
    </section>
  );
}
