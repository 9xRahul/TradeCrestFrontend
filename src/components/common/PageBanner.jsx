import './PageBanner.css';

/**
 * Reusable inner-page hero header for Courses, Academy, and Contact pages.
 */
export function PageBanner({ eyebrow, title, subtitle }) {
  return (
    <section className="tc-page-banner">
      <div className="container">
        {eyebrow && <span className="tc-page-banner__eyebrow">{eyebrow}</span>}
        <h1 className="tc-page-banner__title">{title}</h1>
        {subtitle && <p className="tc-page-banner__subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}
