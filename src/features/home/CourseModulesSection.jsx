import { BookOpen } from 'lucide-react';
import { SectionHeader } from '../../components/common/SectionHeader';
import './CourseModulesSection.css';

/**
 * Displays the complete 10-module curriculum for the TradeTorque Stock Market Trading Course
 * so learners can review every topic before viewing batch formats and fees.
 */
export function CourseModulesSection({ modules }) {
  return (
    <section id="curriculum" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Complete Syllabus"
          title="TradeTorque Stock Market Trading Course"
          subtitle="A structured programme that takes you from market fundamentals to advanced trading concepts, so you can analyse markets with clarity and trade with discipline as an independent trader."
          align="center"
        />

        <div className="tc-modules__grid">
          {modules.map((mod) => (
            <article key={mod.number} className="tc-module-card">
              <div className="tc-module-card__head">
                <span className="tc-module-card__num">{mod.number}</span>
                <span className="tc-module-card__icon" aria-hidden="true">
                  <BookOpen size={15} />
                </span>
              </div>
              <h3 className="tc-module-card__title">{mod.title}</h3>
              <p className="tc-module-card__desc">{mod.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
