import { ArrowRight, Award, BookOpen, CalendarDays, CheckCircle2, Sparkles, Video } from 'lucide-react';
import { academyInfo } from '../../config/academyInfo';
import { Badge } from '../../components/common/Badge';
import './HeroSection.css';

const MINI_CANDLES = [
  { id: 1, height: 15, wick: 22, offset: 2, bull: true, delay: '0s' },
  { id: 2, height: 18, wick: 25, offset: 12, bull: true, delay: '0.2s' },
  { id: 3, height: 11, wick: 19, offset: 9, bull: false, delay: '0.4s' },
  { id: 4, height: 20, wick: 28, offset: 18, bull: true, delay: '0.6s' },
  { id: 5, height: 22, wick: 30, offset: 28, bull: true, delay: '0.8s' },
  { id: 6, height: 12, wick: 20, offset: 24, bull: false, delay: '1s' },
  { id: 7, height: 22, wick: 30, offset: 34, bull: true, delay: '1.2s' },
  { id: 8, height: 24, wick: 32, offset: 44, bull: true, delay: '1.4s' },
  { id: 9, height: 26, wick: 34, offset: 52, bull: true, delay: '1.6s' },
];

/**
 * Primary landing hero introducing TradeCrest Trading Academy's Online & Offline courses.
 */
export function HeroSection() {
  const scrollToSection = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="top" className="tc-hero">
      <div className="container tc-hero__grid">
        <div className="tc-hero__content">
          <div className="tc-hero__badges">
            <Badge variant="navy">
              <Video size={13} aria-hidden="true" />
              Live Online Classes
            </Badge>
            <Badge variant="emerald">
              <Award size={13} aria-hidden="true" />
              5 Years Mentor Support
            </Badge>
            <Badge variant="amber">
              <Sparkles size={13} aria-hidden="true" />
              Offline Coming Soon · ₹5,000 Off
            </Badge>
          </div>

          <h1 className="tc-hero__title">
            Master Trading from Basics to{' '}
            <span>Equity &amp; Derivatives</span>
          </h1>

          <p className="tc-hero__subtitle">
            {academyInfo.fullName} offers structured{' '}
            <strong>Essential BEQ (Basics &amp; Equity)</strong> and{' '}
            <strong>Pro. BEQ (Basics, Equity &amp; Derivatives)</strong> programs — all
            courses are taken by a <strong>NISM Certified Mentor (Series VIII)</strong>{' '}
            and include <strong>5 years mentor support</strong>.
          </p>

          <div className="tc-hero__actions">
            <a
              href="#courses"
              onClick={(e) => scrollToSection(e, 'courses')}
              className="tc-btn tc-btn--primary"
            >
              <BookOpen size={18} aria-hidden="true" />
              Explore Online &amp; Offline Courses
              <ArrowRight size={16} className="tc-btn__arrow" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="tc-btn tc-btn--secondary"
            >
              Contact Admissions
            </a>
          </div>

          <ul className="tc-hero__highlights">
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{academyInfo.mentorCredential.title} (Series VIII)</span>
            </li>
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>5 years mentor support</span>
            </li>
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>₹5,000 inaugural offer on offline</span>
            </li>
          </ul>
        </div>

        <aside className="tc-hero__panel" aria-label="Academy overview card">
          <div className="tc-hero__panel-header">
            <span className="tc-hero__panel-kicker">Program Snapshot</span>
            <Badge variant="emerald">5-Yr Support</Badge>
          </div>

          <div className="tc-hero__chart-strip" aria-hidden="true">
            <svg
              className="tc-hero__trend-svg"
              viewBox="0 0 260 64"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M4 60 C 44 50, 74 52, 108 42 C 146 32, 174 34, 212 20 C 232 13, 244 9, 256 5"
                className="tc-hero__trend-path"
              />
            </svg>
            <div className="tc-hero__candles">
              {MINI_CANDLES.map((candle) => (
                <span
                  key={candle.id}
                  className={`tc-mini-candle ${
                    candle.bull ? 'tc-mini-candle--bull' : 'tc-mini-candle--bear'
                  }`}
                  style={{
                    '--candle-offset': `${candle.offset}px`,
                    '--candle-delay': candle.delay,
                  }}
                >
                  <span
                    className="tc-mini-candle__wick"
                    style={{ height: `${candle.wick}px` }}
                  />
                  <span
                    className="tc-mini-candle__body"
                    style={{ height: `${candle.height}px` }}
                  />
                </span>
              ))}
            </div>
          </div>

          <dl className="tc-hero__stats">
            <div className="tc-hero__stat">
              <dt>Online Courses (Enrolling Now)</dt>
              <dd>Essential BEQ (₹15,000) · Pro. BEQ (₹20,000)</dd>
            </div>
            <div className="tc-hero__stat">
              <dt>Online Class Timing</dt>
              <dd>Mon, Wed, Fri · 9:30 PM – 10:30 PM</dd>
            </div>
            <div className="tc-hero__stat">
              <dt>Offline Batches (Coming Soon)</dt>
              <dd className="tc-hero__stat--accent">
                <CalendarDays size={15} aria-hidden="true" />
                Weekday &amp; Weekend · ₹5,000 Off Offer
              </dd>
            </div>
            <div className="tc-hero__stat">
              <dt>Mentorship &amp; Certification</dt>
              <dd>
                {academyInfo.mentorCredential.title} ·{' '}
                {academyInfo.mentorCredential.certification}
              </dd>
            </div>
            <div className="tc-hero__stat">
              <dt>Registration &amp; Support</dt>
              <dd>
                Reg. No: {academyInfo.mentorCredential.registrationNumber} · 5 Years Support
              </dd>
            </div>
          </dl>

          <div className="tc-hero__panel-footer">
            <p>
              Inaugural Offer: ₹5,000 off across all offline courses (Essential BEQ &amp;
              Pro. BEQ).
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
