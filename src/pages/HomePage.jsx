import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CampusSection } from '../features/about/CampusSection';
import { LocationContactSection } from '../features/contact/LocationContactSection';
import { CoursesCatalog } from '../features/courses/CoursesCatalog';
import { AcademyStorySection } from '../features/home/AcademyStorySection';
import { CourseModulesSection } from '../features/home/CourseModulesSection';
import { DemoAndFloorSection } from '../features/home/DemoAndFloorSection';
import { FaqSection } from '../features/home/FaqSection';
import { HeroSection } from '../features/home/HeroSection';
import { LearningRoadmapSection } from '../features/home/LearningRoadmapSection';
import { PillarsSection } from '../features/home/PillarsSection';
import { ReviewsSection } from '../features/home/ReviewsSection';
import { useCourses } from '../hooks/useCourses';
import { academyService } from '../services/academyService';

/**
 * Main landing page view aligned with Website Contents:
 * Learners explore the academy story, philosophy, 5-step journey curve,
 * and all 10 course modules before seeing batch pricing, followed by the
 * 100% refund promise, Live Trading Floor, 15-min Demo booking, Reviews, FAQ, and Contact.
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

  const story = academyService.getAcademyStory();
  const whoIsItFor = academyService.getWhoIsItFor();
  const pillars = academyService.getAcademyPillars();
  const roadmap = academyService.getLearningRoadmap();
  const courseModules = academyService.getCourseModulesList();
  const campusHighlights = academyService.getCampusHighlights();
  const refundPromise = academyService.getRefundPromise();
  const liveTradingFloor = academyService.getLiveTradingFloor();
  const demoClassInfo = academyService.getDemoClassInfo();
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
      <HeroSection />
      <AcademyStorySection story={story} audience={whoIsItFor} />
      <PillarsSection pillars={pillars} />
      <LearningRoadmapSection steps={roadmap} />
      <CourseModulesSection modules={courseModules} />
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
      <DemoAndFloorSection
        refundPromise={refundPromise}
        tradingFloor={liveTradingFloor}
        demoClass={demoClassInfo}
      />
      <CampusSection highlights={campusHighlights} />
      <ReviewsSection reviews={reviews} />
      <FaqSection items={faqItems} />
      <LocationContactSection courses={courses} />
    </>
  );
}
