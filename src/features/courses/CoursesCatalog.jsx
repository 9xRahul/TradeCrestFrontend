import { Award, Building2, Sparkles, Video } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { SectionHeader } from '../../components/common/SectionHeader';
import { INAUGURAL_OFFER, MENTOR_SUPPORT_LABEL } from '../../data/coursesData';
import { CourseCard } from './CourseCard';
import { CourseDetailModal } from './CourseDetailModal';
import { CourseFilterBar } from './CourseFilterBar';
import './CoursesCatalog.css';

/**
 * Interactive courses catalog displaying Online Courses first,
 * followed by Offline Courses (Coming Soon with Inaugural Offer).
 */
export function CoursesCatalog({
  courses,
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  selectedCourse,
  onSelectCourse,
  isLoading,
  error,
  showFilters = true,
  eyebrow = 'Curriculum · Beginner to Professional',
  title = 'Online & Offline Trading Courses',
  subtitle = 'Start right away with live online evening batches, or explore our upcoming weekday and weekend offline batches — all classes are taken by our NISM Certified Mentor (Series VIII) with 5 years mentor support.',
}) {
  const onlineCourses = courses.filter((course) => course.mode === 'online');
  const offlineCourses = courses.filter((course) => course.mode === 'offline');

  return (
    <section id="courses" className="section section--muted">
      <div className="container">
        <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />

        {showFilters && (
          <CourseFilterBar
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={onSelectCategory}
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
          />
        )}

        {isLoading && <p className="tc-catalog__state">Loading courses...</p>}
        {error && <p className="tc-catalog__state tc-catalog__state--error">{error}</p>}

        {!isLoading && !error && courses.length === 0 && (
          <div className="tc-catalog__empty">
            <p>
              No courses matched your current filter. Try clearing the search or choosing
              &ldquo;All Courses&rdquo;.
            </p>
          </div>
        )}

        {!isLoading && !error && courses.length > 0 && (
          <div className="tc-catalog__groups">
            {onlineCourses.length > 0 && (
              <div className="tc-course-group">
                <div className="tc-course-group__header">
                  <div className="tc-course-group__title-wrap">
                    <span className="tc-course-group__icon" aria-hidden="true">
                      <Video size={18} />
                    </span>
                    <div>
                      <h3>Online Courses</h3>
                      <p>Monday, Wednesday, Friday · 9:30 PM to 10:30 PM</p>
                    </div>
                  </div>
                  <div className="tc-course-group__tags">
                    <Badge variant="emerald">Enrolling Now</Badge>
                    <Badge variant="default">
                      <Award size={13} aria-hidden="true" />
                      {MENTOR_SUPPORT_LABEL}
                    </Badge>
                  </div>
                </div>

                <div className="tc-catalog__grid">
                  {onlineCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      onSelectCourse={onSelectCourse}
                    />
                  ))}
                </div>
              </div>
            )}

            {offlineCourses.length > 0 && (
              <div className="tc-course-group">
                <div className="tc-course-group__header">
                  <div className="tc-course-group__title-wrap">
                    <span
                      className="tc-course-group__icon tc-course-group__icon--offline"
                      aria-hidden="true"
                    >
                      <Building2 size={18} />
                    </span>
                    <div>
                      <h3>Offline Classroom Courses</h3>
                      <p>Weekday (Mon–Fri, 11 AM–1 PM) &amp; Weekend (Sat &amp; Sun, 10 AM–1:30 PM)</p>
                    </div>
                  </div>
                  <div className="tc-course-group__tags">
                    <span className="tc-coming-soon-pill">
                      <span className="tc-coming-soon-pill__dot" aria-hidden="true" />
                      Coming Soon
                    </span>
                    <Badge variant="default">
                      <Award size={13} aria-hidden="true" />
                      {MENTOR_SUPPORT_LABEL}
                    </Badge>
                  </div>
                </div>

                <div className="tc-inaugural-banner" role="note">
                  <div className="tc-inaugural-banner__shine" aria-hidden="true" />
                  <div className="tc-inaugural-banner__badge">
                    <Sparkles size={15} aria-hidden="true" />
                    {INAUGURAL_OFFER.badge}
                  </div>
                  <div className="tc-inaugural-banner__text">
                    <strong>{INAUGURAL_OFFER.headline}</strong>
                    <span>{INAUGURAL_OFFER.description}</span>
                  </div>
                </div>

                <div className="tc-catalog__grid">
                  {offlineCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      onSelectCourse={onSelectCourse}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <CourseDetailModal course={selectedCourse} onClose={() => onSelectCourse(null)} />
    </section>
  );
}
