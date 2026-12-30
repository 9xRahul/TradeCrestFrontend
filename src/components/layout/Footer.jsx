import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import footerLogoImg from '../../assets/tradetorque-footer-logo.png';
import { academyInfo } from '../../config/academyInfo';
import './Footer.css';

/**
 * Site-wide footer with smooth section links, page route links, course links,
 * academy office address, and educational disclaimer.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const scrollToSection = (event, sectionId) => {
    event.preventDefault();
    const runScroll = () => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    if (pathname !== '/') {
      navigate('/');
      setTimeout(runScroll, 60);
    } else {
      runScroll();
    }
  };

  return (
    <footer className="tc-footer">
      <div className="container tc-footer__grid">
        <div className="tc-footer__brand-col">
          <a
            href="#top"
            className="tc-footer__logo-wrap"
            aria-label={academyInfo.fullName}
            onClick={(e) => scrollToSection(e, 'top')}
          >
            <img
              src={footerLogoImg}
              alt={`${academyInfo.fullName} — Unlock Yourself`}
              className="tc-footer__logo-img"
            />
          </a>
          <p className="tc-footer__desc">{academyInfo.description}</p>
          <p className="tc-footer__status">
            {academyInfo.mentorCredential.title} · Series VIII (
            {academyInfo.mentorCredential.registrationNumber})
          </p>
        </div>

        <div>
          <h3 className="tc-footer__heading">Explore</h3>
          <ul className="tc-footer__list">
            {academyInfo.navigation.map((item) => (
              <li key={item.label}>
                {item.sectionId ? (
                  <a
                    href={`#${item.sectionId}`}
                    onClick={(e) => scrollToSection(e, item.sectionId)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link to={item.path}>{item.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="tc-footer__heading">Courses</h3>
          <ul className="tc-footer__list">
            <li>
              <a href="#courses" onClick={(e) => scrollToSection(e, 'courses')}>
                Online: Essential (Fundamentals &amp; Equity)
              </a>
            </li>
            <li>
              <a href="#courses" onClick={(e) => scrollToSection(e, 'courses')}>
                Online: Pro (Equity &amp; Derivatives)
              </a>
            </li>
            <li>
              <a href="#courses" onClick={(e) => scrollToSection(e, 'courses')}>
                Offline: Essential (Fundamentals &amp; Equity)
              </a>
            </li>
            <li>
              <a href="#courses" onClick={(e) => scrollToSection(e, 'courses')}>
                Offline: Pro (Equity &amp; Derivatives)
              </a>
            </li>
            <li>
              <a href="#courses" onClick={(e) => scrollToSection(e, 'courses')}>
                One-to-One Mentorship
              </a>
            </li>
            <li>
              <a href="#trading-floor" onClick={(e) => scrollToSection(e, 'trading-floor')}>
                Live Trading Floor (Tue &amp; Thu)
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="tc-footer__heading">Academy Office</h3>
          <ul className="tc-footer__contact-list">
            <li>
              <MapPin size={15} aria-hidden="true" />
              <span>{academyInfo.location.fullAddress}</span>
            </li>
            <li>
              <Clock size={15} aria-hidden="true" />
              <span>{academyInfo.contact.officeHours}</span>
            </li>
            <li>
              <Mail size={15} aria-hidden="true" />
              <span>{academyInfo.contact.email}</span>
            </li>
            <li>
              <Phone size={15} aria-hidden="true" />
              <span>{academyInfo.contact.phone}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="tc-footer__bottom">
        <div className="container tc-footer__bottom-inner">
          <p className="tc-footer__disclaimer">{academyInfo.disclaimer}</p>
          <p className="tc-footer__copyright">
            &copy; {currentYear} {academyInfo.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
