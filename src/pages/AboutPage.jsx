import { PageBanner } from '../components/common/PageBanner';
import { CampusSection } from '../features/about/CampusSection';
import { FaqSection } from '../features/home/FaqSection';
import { PillarsSection } from '../features/home/PillarsSection';
import { academyService } from '../services/academyService';

/**
 * Academy philosophy, teaching formats, and FAQ page.
 */
export function AboutPage() {
  const pillars = academyService.getAcademyPillars();
  const campusHighlights = academyService.getCampusHighlights();
  const faqItems = academyService.getFaqItems();

  return (
    <>
      <PageBanner
        eyebrow="About TradeTorque"
        title="Calm, Clear, Disciplined Trading Education"
        subtitle="Learn how our mentor-led programs build market clarity and analytical independence without false shortcuts or tip-selling."
      />
      <CampusSection highlights={campusHighlights} />
      <PillarsSection pillars={pillars} />
      <FaqSection items={faqItems} />
    </>
  );
}
