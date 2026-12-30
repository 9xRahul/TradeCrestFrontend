import { useState } from 'react';
import { Clock, Info, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SectionHeader } from '../../components/common/SectionHeader';
import { academyInfo } from '../../config/academyInfo';
import { academyService } from '../../services/academyService';
import './LocationContactSection.css';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  interestedCourse: 'Online Courses — Fundamentals & Equity',
  message: '',
};

/**
 * Displays office details and a backend-ready inquiry form
 * (runs locally in static mode without requiring a server).
 */
export function LocationContactSection({ courses = [] }) {
  const savedLead = academyService.getSavedLead();
  const [formData, setFormData] = useState({
    ...INITIAL_FORM,
    fullName: savedLead.fullName || '',
    phone: savedLead.phone || '',
  });
  const [submissionNote, setSubmissionNote] = useState(null);
  const [waError, setWaError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'fullName') {
      setWaError('');
      academyService.saveLead({ fullName: value });
    } else if (name === 'phone') {
      academyService.saveLead({ phone: value });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setWaError('');
    try {
      academyService.saveLead({
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
      });
      const response = await academyService.submitInquiry(formData);
      setSubmissionNote(response.message);
      setFormData((prev) => ({ ...prev, message: '' }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppInquiry = () => {
    const name = formData.fullName.trim();
    const phone = formData.phone.trim();
    if (!name) {
      setWaError('Please enter your name in the enquiry form before sending on WhatsApp.');
      document.getElementById('fullName')?.focus();
      return;
    }
    setWaError('');
    const phoneText = phone ? ` (Phone: ${phone})` : '';
    const extraMsg = formData.message.trim() ? ` Notes: ${formData.message.trim()}` : '';
    const text = `Hi TradeTorque Academy! Inquiry from ${name}${phoneText} regarding ${formData.interestedCourse}.${extraMsg}`;
    window.open(
      `https://wa.me/${academyInfo.contact.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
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
                  courses.map((course) => {
                    const modeTag =
                      course.mode === 'online'
                        ? 'Online'
                        : course.mode === 'offline'
                          ? 'Offline (Coming Soon)'
                          : '1-on-1 Mentorship';
                    return (
                      <option
                        key={course.id}
                        value={`${course.category} — ${course.title}`}
                      >
                        {modeTag} — {course.title} (
                        {course.offerFee ? `${course.offerFee} w/ ₹5,000 Off` : course.fee})
                      </option>
                    );
                  })
                ) : (
                  <option value="Online Courses — Fundamentals & Equity">
                    Online — Fundamentals &amp; Equity (Essential · ₹15,000)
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

            <div className="tc-contact__actions">
              <button
                type="submit"
                className="tc-contact__submit"
                disabled={isSubmitting}
              >
                <Send size={16} aria-hidden="true" />
                {isSubmitting ? 'Sending Inquiry...' : 'Submit Inquiry'}
              </button>

              <button
                type="button"
                className="tc-contact__wa-btn"
                onClick={handleWhatsAppInquiry}
              >
                Send on WhatsApp
              </button>
            </div>

            {waError && (
              <p className="tc-contact__error" role="alert">
                {waError}
              </p>
            )}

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
