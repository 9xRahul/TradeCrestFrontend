import { useEffect } from 'react';
import { Award, CalendarDays, CheckCircle2, Clock, Info, ShieldCheck, Sparkles, Video, X } from 'lucide-react';
import { academyInfo } from '../../config/academyInfo';
import { Badge } from '../../components/common/Badge';
import './CourseDetailModal.css';

/**
 * Accessible modal showing batch schedules, fees, 5 years mentor support,
 * outcomes, and full syllabus modules for a selected course.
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
              <Badge variant={course.mode === 'online' ? 'emerald' : 'navy'}>
                {course.deliveryMode}
              </Badge>
              <Badge variant="default">{course.code}</Badge>
              {course.isComingSoon ? (
                <span className="tc-coming-soon-pill">
                  <span className="tc-coming-soon-pill__dot" aria-hidden="true" />
                  Coming Soon
                </span>
              ) : (
                <Badge variant="emerald">{course.statusLabel}</Badge>
              )}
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
              <span>Duration &amp; Hours</span>
              <strong>
                <Clock size={14} aria-hidden="true" /> {course.duration} · {course.totalHours}
              </strong>
            </div>
            <div>
              <span>Fee</span>
              <strong>
                {course.offerFee ? (
                  <>
                    <del className="tc-modal__old-fee">{course.fee}</del> {course.offerFee}{' '}
                    <span className="tc-modal__offer-tag">({course.offerDiscount})</span>
                  </>
                ) : (
                  course.fee
                )}
              </strong>
            </div>
            <div>
              <span>Support</span>
              <strong>
                <Award size={14} aria-hidden="true" /> {course.mentorSupport}
              </strong>
            </div>
          </div>

          <div className="tc-modal__mentor-banner">
            <ShieldCheck size={16} aria-hidden="true" />
            <span>
              <strong>Course Taken By:</strong> {academyInfo.mentorCredential.title} ·{' '}
              {academyInfo.mentorCredential.certification} (Reg. No:{' '}
              {academyInfo.mentorCredential.registrationNumber})
            </span>
          </div>

          {course.offerLabel && (
            <div className="tc-modal__offer-banner">
              <Sparkles size={16} aria-hidden="true" />
              <span>
                <strong>{course.offerLabel}:</strong> Pay {course.offerFee} instead of{' '}
                {course.fee}
                {course.mode === 'offline' ? ' when offline batches open.' : ' during our inaugural offer.'}
              </span>
            </div>
          )}

          <div className="tc-modal__section">
            <h3>Batch Timings &amp; Schedule</h3>
            <div className="tc-modal__batches">
              {course.batches.map((batch) => (
                <div key={batch.name} className="tc-modal__batch-card">
                  <div className="tc-modal__batch-head">
                    <strong>{batch.name}</strong>
                    <Badge variant="default">
                      {batch.duration} · {batch.totalHours}
                    </Badge>
                  </div>
                  <p>
                    <CalendarDays size={14} aria-hidden="true" />
                    {batch.days} · {batch.timing}
                  </p>
                  <p className="tc-modal__batch-hours">
                    {batch.hoursPerClass} · {batch.hoursPerWeek} · {batch.numClasses}
                    {batch.remarks ? ` · ${batch.remarks}` : ''}
                  </p>
                  <p className="tc-modal__batch-fee">
                    <Video size={14} aria-hidden="true" />
                    Fee:{' '}
                    {batch.offerFee ? (
                      <>
                        <del>{batch.fee}</del> <strong>{batch.offerFee}</strong> (Inaugural Offer)
                      </>
                    ) : (
                      <strong>{batch.fee}</strong>
                    )}
                  </p>
                </div>
              ))}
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
              {course.isComingSoon
                ? 'Offline batches are launching soon with a ₹5,000 Inaugural Offer. '
                : 'Ready to join our next live online batch? '}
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
              for upcoming batch dates and seat reservation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
