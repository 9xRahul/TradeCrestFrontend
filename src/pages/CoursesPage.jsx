import { PageBanner } from '../components/common/PageBanner';
import { CoursesCatalog } from '../features/courses/CoursesCatalog';
import { LearningRoadmapSection } from '../features/home/LearningRoadmapSection';
import { useCourses } from '../hooks/useCourses';
import { academyService } from '../services/academyService';

/**
 * Dedicated courses catalog page with filtering, search, and syllabus modals.
 */
export function CoursesPage() {
  const {
    filteredCourses,
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    selectedCourse,
    setSelectedCourse,
    isLoading,
    error,
  } = useCourses();

  const roadmap = academyService.getLearningRoadmap();

  return (
    <>
      <PageBanner
        eyebrow="Basic Trading Curriculum"
        title="Foundational Trading Courses"
        subtitle="Browse all foundational trading courses offered through our live online classes. Click any course to inspect its modules and outcomes."
      />
      <CoursesCatalog
        courses={filteredCourses}
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCourse={selectedCourse}
        onSelectCourse={setSelectedCourse}
        isLoading={isLoading}
        error={error}
        eyebrow="8 Core Modules"
        title="All Basic Courses"
        subtitle="Filter by subject area or search by topic to inspect module outcomes and prerequisites."
      />
      <LearningRoadmapSection steps={roadmap} />
    </>
  );
}
