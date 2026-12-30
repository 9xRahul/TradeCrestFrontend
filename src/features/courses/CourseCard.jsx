import { ArrowRight, Award, CalendarDays, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import './CourseCard.css';

/**
 * Displays an online or offline course card with batch schedules,
 * duration, fee (plus Inaugural Offer for offline), and 5 Years Mentor Support.
 */
export function CourseCard({ course, onSelectCourse }) {
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelectCourse(course);
    }
  };

  return (
    <article
      className={`tc-course-card ${course.isComingSoon ? 'tc-course-card--coming-soon' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={`View syllabus for ${course.title} (${course.category})`}
      onClick={() => onSelectCourse(course)}
      onKeyDown={handleKeyDown}
    >
      {course.isComingSoon && (
        <div className="tc-course-card__shimmer" aria-hidden="true" />
      )}

      <div className="tc-course-card__top">
        <div className="tc-course-card__badges">
          <Badge variant={course.mode === 'online' ? 'emerald' : 'navy'}>
            {course.deliveryMode}
          </Badge>
          <Badge variant="default">{course.code}</Badge>
        </div>

        {course.isComingSoon ? (
          <span className="tc-coming-soon-pill">
            <span className="tc-coming-soon-pill__dot" aria-hidden="true" />
            Coming Soon
          </span>
        ) : (
          <Badge variant="emerald">{course.statusLabel}</Badge>
        )}
      </div>

      <h3 className="tc-course-card__title">{course.title}</h3>
      <p className="tc-course-card__instructor">
        <ShieldCheck size={14} aria-hidden="true" />
        <span>{course.instructor}</span>
      </p>
      <p className="tc-course-card__summary">{course.summary}</p>

      <div className="tc-course-card__batches">
        {course.batches.map((batch) => (
          <div key={batch.name} className="tc-batch-row">
            <div className="tc-batch-row__head">
              <strong>{batch.name}</strong>
              <span>
                <Clock size={13} aria-hidden="true" />
                {batch.duration} · {batch.totalHours}
              </span>
            </div>
            <div className="tc-batch-row__schedule">
              <CalendarDays size={13} aria-hidden="true" />
              <span>
                {batch.days} · {batch.timing}
              </span>
            </div>
            <div className="tc-batch-row__meta">
              <span>{batch.hoursPerClass}</span>
              <span>{batch.hoursPerWeek}</span>
              <span>{batch.numClasses}</span>
              {batch.remarks && <span className="tc-batch-row__remark">{batch.remarks}</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="tc-course-card__pricing">
        <div className="tc-course-card__fee-wrap">
          <span className="tc-course-card__fee-label">Course Fee</span>
          {course.offerFee ? (
            <div className="tc-course-card__fee-offer">
              <del className="tc-course-card__fee-old">{course.fee}</del>
              <strong className="tc-course-card__fee-new">{course.offerFee}</strong>
              <span className="tc-offer-chip">
                <Sparkles size={12} aria-hidden="true" />
                {course.offerDiscount}
              </span>
            </div>
          ) : (
            <strong className="tc-course-card__fee-new">{course.fee}</strong>
          )}
        </div>

        <span className="tc-mentor-pill">
          <Award size={14} aria-hidden="true" />
          {course.mentorSupport}
        </span>
      </div>

      <div className="tc-course-card__footer">
        <span className="tc-course-card__level">{course.level}</span>
        <span className="tc-course-card__btn">
          View Syllabus
          <ArrowRight size={15} className="tc-course-card__btn-arrow" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
