import { Award, Building2, Laptop, ShieldCheck } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { SectionHeader } from '../../components/common/SectionHeader';
import { academyInfo } from '../../config/academyInfo';
import './CampusSection.css';

/**
 * Highlights TradeTorque's Online, Offline, and 1-on-1 batch formats and 5-Year Mentor Support.
 */
export function CampusSection({ highlights }) {
  return (
    <section id="teaching-format" className="section">
      <div className="container tc-campus__grid">
        <div className="tc-campus__intro">
          <SectionHeader
            eyebrow="How We Teach"
            title="Live Online Classes Today, Offline Batches Coming Soon"
            subtitle="Choose convenient live online classes or pre-register for upcoming weekday and weekend offline batches — every course comes with 5 years mentor support."
          />

          <div className="tc-campus__status-card">
            <div className="tc-campus__status-row">
              <Laptop size={18} aria-hidden="true" />
              <div>
                <strong>Online Courses (Mon, Wed, Fri)</strong>
                <p>
                  9:30 PM to 10:30 PM · Essential (24 hrs / 2 Months) &amp; Pro (30 hrs / 2.5 Months).
                </p>
              </div>
              <Badge variant="emerald">Active</Badge>
            </div>

            <div className="tc-campus__status-row">
              <Building2 size={18} aria-hidden="true" />
              <div>
                <strong>Offline Batches (Weekday &amp; Weekend)</strong>
                <p>
                  Mon, Wed, Fri (11 AM–1 PM) &amp; Sat, Sun (10 AM–1 PM) · ₹5,000 Inaugural Off.
                </p>
              </div>
              <Badge variant="amber">Coming Soon</Badge>
            </div>

            <div className="tc-campus__status-row">
              <ShieldCheck size={18} aria-hidden="true" />
              <div>
                <strong>{academyInfo.mentorCredential.title}</strong>
                <p>
                  {academyInfo.mentorCredential.certification} · Reg. No:{' '}
                  {academyInfo.mentorCredential.registrationNumber}
                </p>
              </div>
              <Badge variant="navy">Verified</Badge>
            </div>

            <div className="tc-campus__status-row">
              <Award size={18} aria-hidden="true" />
              <div>
                <strong>5 Years Mentor Support</strong>
                <p>Ongoing doubt clearing, chart markups, and strategy guidance for all students.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="tc-campus__cards">
          {highlights.map((item) => (
            <article key={item.title} className="tc-campus-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
