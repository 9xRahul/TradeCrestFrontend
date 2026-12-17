import './SectionHeader.css';

/**
 * Consistent heading block for page sections.
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
}) {
  return (
    <div
      className={`tc-section-header tc-section-header--${align} ${
        dark ? 'tc-section-header--dark' : ''
      }`}
    >
      {eyebrow && <span className="tc-section-header__eyebrow">{eyebrow}</span>}
      <h2 className="tc-section-header__title">{title}</h2>
      {subtitle && <p className="tc-section-header__subtitle">{subtitle}</p>}
    </div>
  );
}
