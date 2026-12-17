import { BookOpen, Compass, ShieldCheck, Users } from 'lucide-react';
import { SectionHeader } from '../../components/common/SectionHeader';
import './PillarsSection.css';

const ICON_MAP = {
  Users,
  ShieldCheck,
  BookOpen,
  Compass,
};

/**
 * Highlights the four core educational principles of TradeCrest Academy.
 */
export function PillarsSection({ pillars }) {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Our Approach"
          title="Why Learn Trading at TradeCrest?"
          subtitle="We focus on structured fundamentals, clear chart interpretation, and strict risk control rather than hype or market tips."
          align="center"
        />

        <div className="tc-pillars__grid">
          {pillars.map((pillar) => {
            const IconComponent = ICON_MAP[pillar.icon] || BookOpen;
            return (
              <article key={pillar.id} className="tc-pillar-card">
                <div className="tc-pillar-card__icon" aria-hidden="true">
                  <IconComponent size={22} />
                </div>
                <h3 className="tc-pillar-card__title">{pillar.title}</h3>
                <p className="tc-pillar-card__desc">{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
