import { ArrowRight, Clock, Video } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import './CourseCard.css';

/**
 * Displays a single foundational trading course summary card.
 * Clicking the card or its button opens the full syllabus modal.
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
      className="tc-course-card"
      role="button"
      tabIndex={0}
      aria-label={`View syllabus for ${course.title}`}
      onClick={() => onSelectCourse(course)}
      onKeyDown={handleKeyDown}
    >
      <div className="tc-course-card__top">
        <div className="tc-course-card__badges">
          <Badge variant="emerald">{course.category}</Badge>
          <Badge variant="default">{course.code}</Badge>
        </div>
        <span className="tc-course-card__level">{course.level}</span>
      </div>

      <h3 className="tc-course-card__title">{course.title}</h3>
      <p className="tc-course-card__summary">{course.summary}</p>

      <div className="tc-course-card__meta">
        <span>
          <Clock size={14} aria-hidden="true" />
          {course.duration}
        </span>
        <span>
          <Video size={14} aria-hidden="true" />
          {course.deliveryMode}
        </span>
      </div>

      <div className="tc-course-card__footer">
        <span className="tc-course-card__status">{course.batchSchedule}</span>
        <span className="tc-course-card__btn">
          View Syllabus
          <ArrowRight size={15} className="tc-course-card__btn-arrow" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
