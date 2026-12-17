import { CalendarDays, Laptop, Users } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { SectionHeader } from '../../components/common/SectionHeader';
import './CampusSection.css';

/**
 * Highlights TradeCrest's live online class format and structured mentorship approach.
 */
export function CampusSection({ highlights }) {
  return (
    <section id="academy" className="section">
      <div className="container tc-campus__grid">
        <div className="tc-campus__intro">
          <SectionHeader
            eyebrow="How We Teach"
            title="Live Online Classes Built Around Real Chart Practice"
            subtitle="Every course is delivered through live online sessions so learners get structured explanations, real-time chart walkthroughs, and direct mentor Q&A."
          />

          <div className="tc-campus__status-card">
            <div className="tc-campus__status-row">
              <Laptop size={18} aria-hidden="true" />
              <div>
                <strong>Live Online Delivery</strong>
                <p>Interactive online classes conducted in structured small cohorts.</p>
              </div>
              <Badge variant="emerald">Live Classes</Badge>
            </div>

            <div className="tc-campus__status-row">
              <CalendarDays size={18} aria-hidden="true" />
              <div>
                <strong>Flexible Batch Timings</strong>
                <p>Weekday and weekend online batches for students and working professionals.</p>
              </div>
              <Badge variant="default">Flexible</Badge>
            </div>

            <div className="tc-campus__status-row">
              <Users size={18} aria-hidden="true" />
              <div>
                <strong>Direct Mentor Feedback</strong>
                <p>Ask questions live, review chart markups, and refine your trade journal.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="tc-campus__cards">
          {highlights.map((item) => (
            <article key={item.title} className="tc-campus-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
