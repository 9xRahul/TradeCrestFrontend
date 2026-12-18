import { SectionHeader } from '../../components/common/SectionHeader';
import './LearningRoadmapSection.css';

/**
 * Visualizes the recommended 4-stage beginner-to-foundation learning path.
 */
export function LearningRoadmapSection({ steps }) {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Beginner to Professional"
          title="4-Stage Trading Mastery Roadmap"
          subtitle="Progress step by step through Equity Basics, Price Action, and Derivatives — supported by 5 years of ongoing mentorship."
          align="center"
        />

        <div className="tc-roadmap__grid">
          {steps.map((item) => (
            <div key={item.step} className="tc-roadmap-card">
              <span className="tc-roadmap-card__step">Stage {item.step}</span>
              <h3 className="tc-roadmap-card__title">{item.title}</h3>
              <p className="tc-roadmap-card__detail">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
