import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

/**
 * Fallback view for unmatched routes.
 */
export function NotFoundPage() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center', maxWidth: '560px' }}>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>Page Not Found</h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
          The page you requested does not exist on TradeTorque Academy.
        </p>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.75rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--color-navy-900)',
            color: 'var(--color-text-inverse)',
            fontWeight: 600,
          }}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
