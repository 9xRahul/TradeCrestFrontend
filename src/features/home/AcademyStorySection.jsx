import { Briefcase, Compass, Droplets, Layers, TrendingUp } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { SectionHeader } from '../../components/common/SectionHeader';
import './AcademyStorySection.css';

const AUDIENCE_ICON_MAP = {
  Compass,
  TrendingUp,
  Briefcase,
  Layers,
};

/**
 * Editorial About Us & Philosophy section:
 * - Stop Guessing. Start Understanding
 * - Why "TradeTorque"?
 * - Liquidity Principle
 * - Who TradeTorque Is For
 */
export function AcademyStorySection({ story, audience }) {
  return (
    <section id="about" className="section">
      <div className="container tc-story">
        <div className="tc-story__editorial-grid">
          <div className="tc-story__lead-card">
            <Badge variant="emerald">{story.stopGuessing.eyebrow}</Badge>
            <h2 className="tc-story__title">{story.stopGuessing.title}</h2>
            {story.stopGuessing.paragraphs.map((text) => (
              <p key={text} className="tc-story__text">
                {text}
              </p>
            ))}
          </div>

          <div className="tc-story__side-stack">
            <article className="tc-story__card">
              <h3>{story.whyTradeTorque.title}</h3>
              {story.whyTradeTorque.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </article>

            <article className="tc-story__card tc-story__card--liquidity">
              <div className="tc-story__liquidity-head">
                <span className="tc-story__liquidity-icon" aria-hidden="true">
                  <Droplets size={18} />
                </span>
                <span className="tc-story__kicker">{story.liquidityPrinciple.badge}</span>
              </div>
              <h3>{story.liquidityPrinciple.title}</h3>
              <p>{story.liquidityPrinciple.description}</p>
            </article>
          </div>
        </div>

        <div className="tc-story__audience">
          <SectionHeader
            eyebrow="About TradeTorque"
            title="Who TradeTorque Is For"
            subtitle="Whether you are placing your very first trade or refining years of self-taught screen time, our structured framework meets you where you are."
            align="center"
          />

          <div className="tc-audience__grid">
            {audience.map((item) => {
              const IconComponent = AUDIENCE_ICON_MAP[item.icon] || Compass;
              return (
                <article key={item.id} className="tc-audience-card">
                  <div className="tc-audience-card__top">
                    <span className="tc-audience-card__icon" aria-hidden="true">
                      <IconComponent size={20} />
                    </span>
                    <Badge variant="navy">{item.tag}</Badge>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
