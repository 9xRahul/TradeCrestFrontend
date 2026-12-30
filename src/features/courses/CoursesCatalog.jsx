import { Award, Building2, Layers, Sparkles, UserCheck, Video } from 'lucide-react';
import cryptoLogo from '../../assets/crypto-logo.png';
import forexLogo from '../../assets/forex-algo-logo.png';
import indianLogo from '../../assets/indian-algo-logo.png';
import { Badge } from '../../components/common/Badge';
import { SectionHeader } from '../../components/common/SectionHeader';
import { COURSE_SUBDIVISIONS, INAUGURAL_OFFER, MENTOR_SUPPORT_LABEL } from '../../data/coursesData';
import { CourseCard } from './CourseCard';
import { CourseDetailModal } from './CourseDetailModal';
import { CourseFilterBar } from './CourseFilterBar';
import './CoursesCatalog.css';

const SUBDIVISION_LOGOS = {
  'sub-indian-market': indianLogo,
  'sub-forex': forexLogo,
  'sub-crypto': cryptoLogo,
};

/**
 * Interactive courses catalog displaying Online Courses first,
 * followed by Offline Courses (Coming Soon with Inaugural Offer) and One-to-One Mentorship.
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
  eyebrow = 'Programs & Fees · Beginner to Professional',
  title = 'Online, Offline & One-to-One Tracks',
  subtitle = 'Now that you have reviewed the 10 course modules above, choose the batch format that matches your schedule and budget — all tracks include our NISM Certified Mentor and 5 years mentor support.',
}) {
  const onlineCourses = courses.filter((course) => course.mode === 'online');
  const offlineCourses = courses.filter((course) => course.mode === 'offline');
  const mentorshipCourses = courses.filter((course) => course.mode === 'mentorship');

  return (
    <section id="courses" className="section section--muted">
      <div className="container">
        <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />

        {/* Courses Subdivisions: Indian Market (Stocks & Derivatives), Forex (Coming Soon), Crypto (Coming Soon) */}
        <div className="tc-subdivisions" aria-label="Course Market Subdivisions">
          {COURSE_SUBDIVISIONS.map((sub) => {
            const logoSrc = SUBDIVISION_LOGOS[sub.id];
            return (
              <article
                key={sub.id}
                className={`tc-subdivision-card ${
                  sub.isComingSoon ? 'tc-subdivision-card--soon' : 'tc-subdivision-card--active'
                }`}
              >
                <div className="tc-subdivision-card__head">
                  <div className="tc-subdivision-card__title-wrap">
                    <span
                      className={`tc-subdivision-card__icon ${
                        logoSrc ? 'tc-subdivision-card__icon--image' : ''
                      }`}
                      aria-hidden="true"
                    >
                      {logoSrc && (
                        <img
                          src={logoSrc}
                          alt=""
                          className="tc-subdivision-card__icon-img"
                        />
                      )}
                    </span>
                    <h3>{sub.title}</h3>
                  </div>

                  {sub.isComingSoon ? (
                    <span className="tc-coming-soon-pill">
                      <span className="tc-coming-soon-pill__dot" aria-hidden="true" />
                      {sub.status}
                    </span>
                  ) : (
                    <Badge variant="emerald">{sub.status}</Badge>
                  )}
                </div>

                <p className="tc-subdivision-card__desc">{sub.description}</p>

                {sub.tracks.length > 0 && (
                  <div className="tc-subdivision-tracks">
                    {sub.tracks.map((track) => (
                      <div key={track.name} className="tc-subdivision-track">
                        <strong>
                          <Layers size={13} aria-hidden="true" />
                          {track.name}
                        </strong>
                        <span>{track.detail}</span>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>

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
                      <p>Weekday (Mon, Wed, Fri) · 9:30 PM to 10:30 PM · 1 hr/class</p>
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
                      <p>
                        Weekday (Mon, Wed, Fri · 11 AM–1 PM) &amp; Weekend (Sat, Sun · 10 AM–1 PM)
                      </p>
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

            {mentorshipCourses.length > 0 && (
              <div className="tc-course-group">
                <div className="tc-course-group__header">
                  <div className="tc-course-group__title-wrap">
                    <span className="tc-course-group__icon" aria-hidden="true">
                      <UserCheck size={18} />
                    </span>
                    <div>
                      <h3>One-to-One Mentorship</h3>
                      <p>Personalized Full Course (All 10 Modules) · Tailored Timings</p>
                    </div>
                  </div>
                  <div className="tc-course-group__tags">
                    <Badge variant="navy">Full Course · ₹50,000</Badge>
                    <Badge variant="default">
                      <Award size={13} aria-hidden="true" />
                      {MENTOR_SUPPORT_LABEL}
                    </Badge>
                  </div>
                </div>

                <div className="tc-catalog__grid">
                  {mentorshipCourses.map((course) => (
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
