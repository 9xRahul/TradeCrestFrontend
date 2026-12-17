import { useEffect } from 'react';
import { BookOpen, CheckCircle2, Clock, Info, Video, X } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import './CourseDetailModal.css';

/**
 * Accessible modal showing detailed syllabus modules and outcomes for a selected course.
 */
export function CourseDetailModal({ course, onClose }) {
  useEffect(() => {
    if (!course) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div
      className="tc-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div className="tc-modal" onClick={(e) => e.stopPropagation()}>
        <div className="tc-modal__header">
          <div>
            <div className="tc-modal__badges">
              <Badge variant="emerald">{course.category}</Badge>
              <Badge variant="default">{course.code}</Badge>
              <Badge variant="amber">{course.batchSchedule}</Badge>
            </div>
            <h2 id="course-modal-title" className="tc-modal__title">
              {course.title}
            </h2>
          </div>

          <button
            type="button"
            className="tc-modal__close"
            onClick={onClose}
            aria-label="Close course syllabus"
          >
            <X size={20} />
          </button>
        </div>

        <div className="tc-modal__body">
          <p className="tc-modal__summary">{course.summary}</p>

          <div className="tc-modal__meta-grid">
            <div>
              <span>Duration</span>
              <strong>
                <Clock size={14} aria-hidden="true" /> {course.duration}
              </strong>
            </div>
            <div>
              <span>Level</span>
              <strong>
                <BookOpen size={14} aria-hidden="true" /> {course.level}
              </strong>
            </div>
            <div>
              <span>Class Format</span>
              <strong>
                <Video size={14} aria-hidden="true" /> {course.deliveryMode}
              </strong>
            </div>
          </div>

          <div className="tc-modal__section">
            <h3>What You Will Learn</h3>
            <ul className="tc-modal__outcomes">
              {course.outcomes.map((outcome) => (
                <li key={outcome}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="tc-modal__section">
            <h3>Module Syllabus</h3>
            <div className="tc-modal__modules">
              {course.syllabus.map((item) => (
                <div key={item.module} className="tc-modal__module-card">
                  <h4>{item.module}</h4>
                  <ul>
                    {item.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="tc-modal__prereq">
            <strong>Prerequisites:</strong> {course.prerequisites}
          </div>

          <div className="tc-modal__notice">
            <Info size={17} aria-hidden="true" />
            <p>
              Interested in joining our next live online batch for this course?{' '}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                  setTimeout(() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }, 50);
                }}
              >
                Contact our admissions desk
              </a>{' '}
              for upcoming batch dates and timings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
