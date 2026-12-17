import './Badge.css';

/**
 * Reusable status/category pill.
 * Variants: 'default' | 'emerald' | 'amber' | 'navy'
 */
export function Badge({ children, variant = 'default', className = '' }) {
  return <span className={`tc-badge tc-badge--${variant} ${className}`}>{children}</span>;
}
