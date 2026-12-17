import { SectionHeader } from '../../components/common/SectionHeader';
import { CourseCard } from './CourseCard';
import { CourseDetailModal } from './CourseDetailModal';
import { CourseFilterBar } from './CourseFilterBar';
import './CoursesCatalog.css';

/**
 * Interactive courses catalog section.
 * Accepts state from `useCourses()` so data fetching stays decoupled from rendering.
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
  title = 'Structured Trading Courses',
  subtitle = 'Complete beginner-to-professional courses built for market clarity, disciplined risk management, and systematic strategy execution.',
}) {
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
            <p>No courses matched your current filter. Try clearing the search or choosing "All Courses".</p>
          </div>
        )}

        {!isLoading && !error && courses.length > 0 && (
          <div className="tc-catalog__grid">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onSelectCourse={onSelectCourse}
              />
            ))}
          </div>
        )}
      </div>

      <CourseDetailModal course={selectedCourse} onClose={() => onSelectCourse(null)} />
    </section>
  );
}
