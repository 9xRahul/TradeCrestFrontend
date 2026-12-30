import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import logoImg from '../../assets/tradetorque-logo.png';
import markImg from '../../assets/tradecrest-mark.png';
import { academyInfo } from '../../config/academyInfo';
import './Navbar.css';

/**
 * Primary top navigation bar supporting both same-page section scrolling
 * and standalone page routes (such as Calculators).
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleSectionNav = (event, sectionId) => {
    event.preventDefault();
    setMenuOpen(false);
    setActiveSection(sectionId);

    const scrollToTarget = () => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (pathname !== '/') {
      navigate('/');
      setTimeout(scrollToTarget, 60);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header className="tc-navbar">
      <div className="container tc-navbar__inner">
        <a
          href="#top"
          className="tc-navbar__brand"
          aria-label={academyInfo.fullName}
          onClick={(e) => handleSectionNav(e, 'top')}
        >
          <img
            src={markImg}
            alt=""
            aria-hidden="true"
            className="tc-navbar__mark-img"
          />
          <img
            src={logoImg}
            alt={academyInfo.fullName}
            className="tc-navbar__logo-img"
          />
        </a>

        <nav
          className={`tc-navbar__nav ${menuOpen ? 'tc-navbar__nav--open' : ''}`}
          aria-label="Primary navigation"
        >
          {academyInfo.navigation.map((item) => {
            if (!item.sectionId) {
              const isRouteActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={`tc-navbar__link ${
                    isRouteActive ? 'tc-navbar__link--active' : ''
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            const isSectionActive = pathname === '/' && activeSection === item.sectionId;
            return (
              <a
                key={item.sectionId}
                href={`#${item.sectionId}`}
                onClick={(e) => handleSectionNav(e, item.sectionId)}
                className={`tc-navbar__link ${
                  isSectionActive ? 'tc-navbar__link--active' : ''
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#courses"
            className="tc-navbar__mobile-location"
            onClick={(e) => handleSectionNav(e, 'courses')}
          >
            <span>View Courses</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </nav>

        <div className="tc-navbar__actions">
          <a
            href="#courses"
            className="tc-navbar__location-pill"
            onClick={(e) => handleSectionNav(e, 'courses')}
          >
            <span>View Courses</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="tc-navbar__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
