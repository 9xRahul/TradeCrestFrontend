import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CampusSection } from '../features/about/CampusSection';
import { LocationContactSection } from '../features/contact/LocationContactSection';
import { CoursesCatalog } from '../features/courses/CoursesCatalog';
import { FaqSection } from '../features/home/FaqSection';
import { HeroSection } from '../features/home/HeroSection';
import { LearningRoadmapSection } from '../features/home/LearningRoadmapSection';
import { PillarsSection } from '../features/home/PillarsSection';
import { ReviewsSection } from '../features/home/ReviewsSection';
import { useCourses } from '../hooks/useCourses';
import { academyService } from '../services/academyService';

/**
 * Main single-page academy view composing all sections:
 * Hero, Pillars, Foundational Courses, Roadmap, Teaching Format, FAQs, and Contact.
 */
export function HomePage({ initialSection = null }) {
  const { hash } = useLocation();

  const {
    courses,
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

  const pillars = academyService.getAcademyPillars();
  const roadmap = academyService.getLearningRoadmap();
  const campusHighlights = academyService.getCampusHighlights();
  const reviews = academyService.getStudentReviews();
  const faqItems = academyService.getFaqItems();

  useEffect(() => {
    const targetId = initialSection || (hash ? hash.replace('#', '') : null);
    if (!targetId) return;

    const timer = setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);

    return () => clearTimeout(timer);
  }, [initialSection, hash]);

  return (
    <>
      <HeroSection totalCourses={courses.length || 8} />
      <PillarsSection pillars={pillars} />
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
      />
      <LearningRoadmapSection steps={roadmap} />
      <CampusSection highlights={campusHighlights} />
      <ReviewsSection reviews={reviews} />
      <FaqSection items={faqItems} />
      <LocationContactSection courses={courses} />
    </>
  );
}
