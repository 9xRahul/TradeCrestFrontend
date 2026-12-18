import { useState } from 'react';
import { Clock, Info, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SectionHeader } from '../../components/common/SectionHeader';
import { academyInfo } from '../../config/academyInfo';
import { academyService } from '../../services/academyService';
import './LocationContactSection.css';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  interestedCourse: 'Online Courses — Basics & Equity (Essential BEQ)',
  message: '',
};

/**
 * Displays Thodupuzha, Kerala (685608) location details and a backend-ready
 * inquiry preview form (runs locally in static mode without requiring a server).
 */
export function LocationContactSection({ courses = [] }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submissionNote, setSubmissionNote] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await academyService.submitInquiry(formData);
      setSubmissionNote(response.message);
      setFormData(INITIAL_FORM);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container tc-contact__grid">
        <div className="tc-contact__info">
          <SectionHeader
            eyebrow="Get in Touch"
            title="Admissions & Office Location"
            subtitle="Have questions about our live online trading courses or upcoming batch schedules? Reach our team anytime during office hours."
          />

          <div className="tc-contact__card">
            <div className="tc-contact__item">
              <MapPin size={19} aria-hidden="true" />
              <div>
                <h3>Academy Office</h3>
                <p>{academyInfo.location.fullAddress}</p>
              </div>
            </div>

            <div className="tc-contact__item">
              <Clock size={19} aria-hidden="true" />
              <div>
                <h3>Office &amp; Market Desk Hours</h3>
                <p>{academyInfo.contact.officeHours}</p>
                <small>{academyInfo.contact.marketLabHours}</small>
              </div>
            </div>

            <div className="tc-contact__item">
              <Phone size={19} aria-hidden="true" />
              <div>
                <h3>Phone</h3>
                <p>{academyInfo.contact.phone}</p>
              </div>
            </div>

            <div className="tc-contact__item">
              <Mail size={19} aria-hidden="true" />
              <div>
                <h3>Email</h3>
                <p>{academyInfo.contact.email}</p>
              </div>
            </div>
          </div>

          <div className="tc-contact__pin-banner">
            <strong>Live Online Classes:</strong> Accessible from anywhere, with our head
            office based in {academyInfo.location.shortAddress}.
          </div>
        </div>

        <div className="tc-contact__form-wrap">
          <div className="tc-contact__form-header">
            <h3>Online Batch Inquiry</h3>
            <p>
              Ask about upcoming weekday or weekend live online batches, syllabus
              details, or choosing the right starting level.
            </p>
          </div>

          <form className="tc-contact__form" onSubmit={handleSubmit}>
            <div className="tc-field">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your name"
              />
            </div>

            <div className="tc-field">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98XXX XXXXX"
              />
            </div>

            <div className="tc-field">
              <label htmlFor="interestedCourse">Course of Interest</label>
              <select
                id="interestedCourse"
                name="interestedCourse"
                value={formData.interestedCourse}
                onChange={handleChange}
              >
                {courses.length > 0 ? (
                  courses.map((course) => (
                    <option
                      key={course.id}
                      value={`${course.category} — ${course.title}`}
                    >
                      {course.mode === 'online' ? 'Online' : 'Offline (Coming Soon)'} —{' '}
                      {course.title} ({course.offerFee ? `${course.offerFee} w/ ₹5,000 Off` : course.fee})
                    </option>
                  ))
                ) : (
                  <option value="Online Courses — Basics & Equity (Essential BEQ)">
                    Online — Basics &amp; Equity (Essential BEQ) (₹15,000)
                  </option>
                )}
              </select>
            </div>

            <div className="tc-field">
              <label htmlFor="message">Questions or Preferred Batch Timing</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Ask about syllabus, weekend vs. weekday batches, or your skill level..."
              />
            </div>

            <button
              type="submit"
              className="tc-contact__submit"
              disabled={isSubmitting}
            >
              <Send size={16} aria-hidden="true" />
              {isSubmitting ? 'Sending Inquiry...' : 'Submit Inquiry'}
            </button>

            {submissionNote && (
              <div className="tc-contact__feedback" role="status">
                <Info size={16} aria-hidden="true" />
                <p>{submissionNote}</p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
