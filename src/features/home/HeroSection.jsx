import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, Video } from 'lucide-react';
import { academyInfo } from '../../config/academyInfo';
import { Badge } from '../../components/common/Badge';
import './HeroSection.css';

const MINI_CANDLES = [
  { id: 1, height: 22, wick: 34, offset: 8, bull: true, delay: '0s' },
  { id: 2, height: 14, wick: 26, offset: 14, bull: false, delay: '0.25s' },
  { id: 3, height: 26, wick: 38, offset: 16, bull: true, delay: '0.5s' },
  { id: 4, height: 18, wick: 30, offset: 24, bull: true, delay: '0.75s' },
  { id: 5, height: 15, wick: 28, offset: 21, bull: false, delay: '1s' },
  { id: 6, height: 28, wick: 42, offset: 28, bull: true, delay: '1.25s' },
  { id: 7, height: 32, wick: 44, offset: 34, bull: true, delay: '1.5s' },
  { id: 8, height: 18, wick: 28, offset: 38, bull: false, delay: '1.75s' },
  { id: 9, height: 36, wick: 48, offset: 42, bull: true, delay: '2s' },
];

/**
 * Primary landing hero introducing TradeCrest Trading Academy and its online curriculum.
 */
export function HeroSection({ totalCourses = 8 }) {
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
            <Badge variant="emerald">Beginner to Professional</Badge>
          </div>

          <h1 className="tc-hero__title">
            Master Trading from Beginner to{' '}
            <span>Professional Execution</span>
          </h1>

          <p className="tc-hero__subtitle">
            {academyInfo.fullName} offers structured{' '}
            <strong>live online trading classes</strong> designed to take you from market
            foundations to institutional price action, quantitative risk management, and
            professional derivatives strategies.
          </p>

          <div className="tc-hero__actions">
            <a
              href="#courses"
              onClick={(e) => scrollToSection(e, 'courses')}
              className="tc-btn tc-btn--primary"
            >
              <BookOpen size={18} aria-hidden="true" />
              Explore {totalCourses} Trading Courses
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
              <span>Live interactive mentorship</span>
            </li>
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Risk-first curriculum</span>
            </li>
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>No tips or false promises</span>
            </li>
          </ul>
        </div>

        <aside className="tc-hero__panel" aria-label="Academy overview card">
          <div className="tc-hero__panel-header">
            <span className="tc-hero__panel-kicker">Program Snapshot</span>
            <Badge variant="emerald">Online Batches</Badge>
          </div>

          <div className="tc-hero__chart-strip" aria-hidden="true">
            <svg
              className="tc-hero__trend-svg"
              viewBox="0 0 260 64"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M4 54 C 34 44, 52 48, 78 36 C 105 24, 125 32, 154 20 C 185 8, 212 18, 256 6"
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
              <dt>Curriculum Scope</dt>
              <dd>{totalCourses} Structured Trading Courses</dd>
            </div>
            <div className="tc-hero__stat">
              <dt>Class Format</dt>
              <dd>Live Online Interactive Sessions</dd>
            </div>
            <div className="tc-hero__stat">
              <dt>Batch Schedule</dt>
              <dd className="tc-hero__stat--accent">
                <CalendarDays size={15} aria-hidden="true" />
                Weekday &amp; Weekend Sessions
              </dd>
            </div>
            <div className="tc-hero__stat">
              <dt>Skill Levels</dt>
              <dd>Beginner, Intermediate, Advanced &amp; Professional</dd>
            </div>
          </dl>

          <div className="tc-hero__panel-footer">
            <p>
              Covering Equities, Price Action, Smart Money, Quantitative Risk, Psychology,
              Intraday/Swing, F&amp;O Pro Spreads, and Global Markets.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
