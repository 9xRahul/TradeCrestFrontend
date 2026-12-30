import { PageBanner } from '../components/common/PageBanner';
import { LocationContactSection } from '../features/contact/LocationContactSection';
import { FaqSection } from '../features/home/FaqSection';
import { useCourses } from '../hooks/useCourses';
import { academyService } from '../services/academyService';

/**
 * Campus location (Thodupuzha, Kerala 685608) and inquiry preview page.
 */
export function ContactPage() {
  const { courses } = useCourses();
  const faqItems = academyService.getFaqItems();

  return (
    <>
      <PageBanner
        eyebrow="Contact & Office"
        title="Connect With TradeTorque Academy"
        subtitle="Reach our admissions desk for upcoming live online class schedules, syllabus details, and general inquiries."
      />
      <LocationContactSection courses={courses} />
      <FaqSection items={faqItems} />
    </>
  );
}
