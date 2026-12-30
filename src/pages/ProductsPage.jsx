import { BookMarked, Bot, CheckCircle2 } from 'lucide-react';
import forexAlgoLogo from '../assets/forex-algo-logo.png';
import indianAlgoLogo from '../assets/indian-algo-logo.png';
import { Badge } from '../components/common/Badge';
import { PageBanner } from '../components/common/PageBanner';
import { SectionHeader } from '../components/common/SectionHeader';
import { academyInfo } from '../config/academyInfo';
import { academyService } from '../services/academyService';
import './ProductsPage.css';

const PRODUCT_ICONS = {
  'product-trading-journal': BookMarked,
};

const PRODUCT_LOGOS = {
  'product-algo-indian': indianAlgoLogo,
  'product-algo-forex': forexAlgoLogo,
};

/**
 * TradeTorque Products Tab:
 * 1. Trading Journal
 * 2. Algo (2.1 Indian Market Coming Soon, 2.2 Forex Algo Coming Soon)
 */
export function ProductsPage() {
  const products = academyService.getProducts();

  const handleInquiry = (productTitle) => {
    const text = `Hi TradeTorque Academy! Please notify me / share details about: ${productTitle}.`;
    window.open(
      `https://wa.me/${academyInfo.contact.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <>
      <PageBanner
        eyebrow="TradeTorque Ecosystem"
        title="Trading Tools & Algo Products"
        subtitle="Built around process, discipline, and strict risk management — explore our Trading Journal and upcoming rule-based Algo suites."
      />

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Products Suite"
            title="Journal & Systematic Execution"
            subtitle="Designed for disciplined tracking across equity, derivatives, and global sessions."
          />

          <div className="tc-products-grid">
            {products.map((product) => {
              const Icon = PRODUCT_ICONS[product.id] || Bot;
              const logoSrc = PRODUCT_LOGOS[product.id];
              return (
                <article
                  key={product.id}
                  className={`tc-product-card ${
                    product.isComingSoon ? 'tc-product-card--coming-soon' : ''
                  }`}
                >
                  <div className="tc-product-card__top">
                    <div className="tc-product-card__title-group">
                      <span
                        className={`tc-product-card__icon ${
                          logoSrc ? 'tc-product-card__icon--image' : ''
                        }`}
                        aria-hidden={!logoSrc}
                      >
                        {logoSrc ? (
                          <img
                            src={logoSrc}
                            alt=""
                            className="tc-product-card__icon-img"
                          />
                        ) : (
                          <Icon size={20} />
                        )}
                      </span>
                      <div>
                        <span className="tc-product-card__num">
                          {product.number} · {product.category}
                        </span>
                      </div>
                    </div>

                    {product.isComingSoon ? (
                      <span className="tc-coming-soon-pill">
                        <span className="tc-coming-soon-pill__dot" aria-hidden="true" />
                        {product.status}
                      </span>
                    ) : (
                      <Badge variant="emerald">{product.status}</Badge>
                    )}
                  </div>

                  <h3>{product.title}</h3>
                  <p className="tc-product-card__desc">{product.description}</p>

                  <ul className="tc-product-card__features">
                    {product.features.map((feat) => (
                      <li key={feat}>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className="tc-product-card__cta"
                    onClick={() => handleInquiry(product.title)}
                  >
                    {product.isComingSoon ? 'Notify Me When Launched' : 'Request Journal Access'}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
