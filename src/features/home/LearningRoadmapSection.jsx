import { useState } from 'react';
import { SectionHeader } from '../../components/common/SectionHeader';
import './LearningRoadmapSection.css';

const GRAPH_POINTS = [
  { x: 70, y: 175 },
  { x: 240, y: 142 },
  { x: 410, y: 105 },
  { x: 580, y: 64 },
  { x: 750, y: 26 },
];

/**
 * Visualizes the 5-step learning journey both as an interactive trajectory graph
 * and as detailed progression cards.
 */
export function LearningRoadmapSection({ steps }) {
  const [activeIndex, setActiveIndex] = useState(4);

  const linePath = GRAPH_POINTS.map(
    (pt, index) => `${index === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`
  ).join(' ');

  const areaPath = `${linePath} L ${GRAPH_POINTS[GRAPH_POINTS.length - 1].x} 200 L ${GRAPH_POINTS[0].x} 200 Z`;

  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Progression Curve"
          title="Your Learning Journey"
          subtitle="Five connected stages designed to build calm competence step by step — from foundational terminology to independent market decisions."
          align="center"
        />

        <div className="tc-journey-graph" aria-label="Five-step learning journey trajectory graph">
          <div className="tc-journey-graph__head">
            <span>Capability &amp; Independence Curve</span>
            <strong>
              {steps[activeIndex]?.step}: {steps[activeIndex]?.title}
            </strong>
          </div>

          <svg
            viewBox="0 0 820 220"
            className="tc-journey-graph__svg"
            role="img"
            aria-label="Ascending 5-step learning curve from Foundation to Independence"
          >
            <defs>
              <linearGradient id="ttJourneyFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {[50, 100, 150, 200].map((yPos) => (
              <line
                key={yPos}
                x1="40"
                y1={yPos}
                x2="780"
                y2={yPos}
                stroke="#e2e8f0"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
            ))}

            <path d={areaPath} fill="url(#ttJourneyFill)" />
            <path
              d={linePath}
              fill="none"
              stroke="#059669"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {steps.map((item, index) => {
              const point = GRAPH_POINTS[index];
              const isActive = index === activeIndex;
              if (!point) return null;

              return (
                <g
                  key={item.step}
                  className="tc-journey-node"
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  style={{ cursor: 'pointer' }}
                >
                  <line
                    x1={point.x}
                    y1={point.y}
                    x2={point.x}
                    y2="200"
                    stroke={isActive ? '#059669' : '#cbd5e1'}
                    strokeDasharray="3 3"
                    strokeWidth={isActive ? '1.8' : '1'}
                  />
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={isActive ? '10' : '7'}
                    fill={isActive ? '#059669' : '#ffffff'}
                    stroke="#059669"
                    strokeWidth="3"
                  />
                  <text
                    x={point.x}
                    y={point.y - 16}
                    textAnchor="middle"
                    fill="#0b1324"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    {item.step}
                  </text>
                  <text
                    x={point.x}
                    y="214"
                    textAnchor="middle"
                    fill={isActive ? '#059669' : '#475569'}
                    fontSize="11"
                    fontWeight={isActive ? '700' : '600'}
                  >
                    {item.shortLabel || item.title}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="tc-roadmap__grid">
          {steps.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={item.step}
                className={`tc-roadmap-card ${isActive ? 'tc-roadmap-card--active' : ''}`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
              >
                <span className="tc-roadmap-card__step">{item.step}</span>
                <h3 className="tc-roadmap-card__title">{item.title}</h3>
                <p className="tc-roadmap-card__detail">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
