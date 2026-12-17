import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import footerLogoImg from '../../assets/tradecrest-footer-logo.jpg';
import { academyInfo } from '../../config/academyInfo';
import './Footer.css';

/**
 * Site-wide footer with smooth section links, foundational track summary,
 * academy office address, and educational disclaimer.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (event, sectionId) => {
    event.preventDefault();
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
            Live Online Classes · Beginner to Professional
          </p>
        </div>

        <div>
          <h3 className="tc-footer__heading">Explore</h3>
          <ul className="tc-footer__list">
            {academyInfo.navigation.map((item) => (
              <li key={item.sectionId}>
                <a
                  href={`#${item.sectionId}`}
                  onClick={(e) => scrollToSection(e, item.sectionId)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="tc-footer__heading">Core Curriculum</h3>
          <ul className="tc-footer__list">
            <li>
              <a href="#courses" onClick={(e) => scrollToSection(e, 'courses')}>
                Stock Market Foundations
              </a>
            </li>
            <li>
              <a href="#courses" onClick={(e) => scrollToSection(e, 'courses')}>
                Candlesticks &amp; Chart Reading
              </a>
            </li>
            <li>
              <a href="#courses" onClick={(e) => scrollToSection(e, 'courses')}>
                Price Action &amp; Smart Money
              </a>
            </li>
            <li>
              <a href="#courses" onClick={(e) => scrollToSection(e, 'courses')}>
                Quantitative Risk &amp; Psychology
              </a>
            </li>
            <li>
              <a href="#courses" onClick={(e) => scrollToSection(e, 'courses')}>
                F&amp;O Pro Strategies &amp; Hedging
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
            &copy; {currentYear} {academyInfo.fullName} · {academyInfo.location.shortAddress}
          </p>
        </div>
      </div>
    </footer>
  );
}
