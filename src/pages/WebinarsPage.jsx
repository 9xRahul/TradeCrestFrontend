import { CalendarDays, CheckCircle2, Clock, History, Sparkles, Video } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { PageBanner } from '../components/common/PageBanner';
import { SectionHeader } from '../components/common/SectionHeader';
import { academyInfo } from '../config/academyInfo';
import { academyService } from '../services/academyService';
import './WebinarsPage.css';

/**
 * Upcoming Webinar & Past Webinar History Page.
 */
export function WebinarsPage() {
  const { upcoming, past } = academyService.getWebinars();

  const handleRegister = (webinarTitle) => {
    const text = `Hi TradeTorque Academy! I would like to register for the upcoming webinar: "${webinarTitle}".`;
    window.open(
      `https://wa.me/${academyInfo.contact.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <>
      <PageBanner
        eyebrow="Webinars · Live & Archive"
        title="TradeTorque Trading Webinars"
        subtitle="Join upcoming live educational workshops conducted by our NISM Certified Mentor or browse past session highlights."
      />

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Upcoming Schedule"
            title="Upcoming Webinars"
            subtitle="Reserve your free seat for upcoming interactive workshops covering market liquidity, chart structure, and capital protection."
          />

          <div className="tc-webinar-grid">
            {upcoming.map((item) => (
              <article key={item.id} className="tc-webinar-card tc-webinar-card--upcoming">
                <div className="tc-webinar-card__top">
                  <Badge variant="emerald">
                    <Sparkles size={13} aria-hidden="true" />
                    Upcoming Live Session
                  </Badge>
                  <Badge variant="navy">{item.mode}</Badge>
                </div>

                <h3>{item.title}</h3>
                <p className="tc-webinar-card__summary">{item.summary}</p>

                <div className="tc-webinar-card__meta">
                  <span>
                    <CalendarDays size={15} aria-hidden="true" />
                    {item.date}
                  </span>
                  <span>
                    <Clock size={15} aria-hidden="true" />
                    {item.time}
                  </span>
                  <span>
                    <Video size={15} aria-hidden="true" />
                    {item.mentor}
                  </span>
                </div>

                <ul className="tc-webinar-card__topics">
                  {item.topics.map((topic) => (
                    <li key={topic}>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="tc-webinar-card__cta"
                  onClick={() => handleRegister(item.title)}
                >
                  Reserve Free Seat on WhatsApp
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <SectionHeader
            eyebrow="Archive"
            title="Past Webinars History"
            subtitle="Completed workshops and community training sessions covered by TradeTorque mentors."
          />

          <div className="tc-past-webinar-grid">
            {past.map((item) => (
              <article key={item.id} className="tc-past-webinar-card">
                <div className="tc-past-webinar-card__head">
                  <span className="tc-past-webinar-card__icon" aria-hidden="true">
                    <History size={16} />
                  </span>
                  <Badge variant="default">{item.date}</Badge>
                </div>
                <h3>{item.title}</h3>
                <p>{item.takeaway}</p>
                <div className="tc-past-webinar-card__stats">
                  <span>{item.duration}</span>
                  <span>{item.attendees}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
