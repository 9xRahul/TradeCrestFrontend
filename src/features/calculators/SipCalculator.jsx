import { useMemo, useState } from 'react';
import { Sparkles, TrendingUp } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { formatCurrency, formatOneDecimal } from './compoundingUtils';

const YEAR_OPTIONS = [1, 3, 5, 10, 15];

function computeSipSeries(monthlySip, annualRate, years) {
  const monthlyRate = annualRate / 12 / 100;
  const totalMonths = years * 12;
  const yearlyPoints = [];

  let balance = 0;
  for (let m = 1; m <= totalMonths; m++) {
    balance = (balance + monthlySip) * (1 + monthlyRate);
    if (m % 12 === 0) {
      const yr = m / 12;
      yearlyPoints.push({
        year: yr,
        invested: monthlySip * m,
        corpus: balance,
        returns: balance - monthlySip * m,
      });
    }
  }

  const totalInvestment = monthlySip * totalMonths;
  const finalCorpus = balance;
  const estimatedReturns = finalCorpus - totalInvestment;

  // Benchmark: ₹1,000/month for 1 year (12 installments) evaluated on the 13th month
  let exampleBalance = 0;
  for (let m = 1; m <= 12; m++) {
    exampleBalance = (exampleBalance + 1000) * (1 + monthlyRate);
  }
  const valueAtMonth13 = exampleBalance * (1 + monthlyRate);
  const exampleInvested = 12000;
  const exampleGain = valueAtMonth13 - exampleInvested;
  const examplePct = (exampleGain / exampleInvested) * 100;

  return {
    totalInvestment,
    estimatedReturns,
    finalCorpus,
    yearlyPoints,
    exampleMonth13: {
      invested: exampleInvested,
      valueAtMonth13,
      gain: exampleGain,
      pct: examplePct,
    },
  };
}

/**
 * Calculator 2: SIP Calculator
 * Inputs: Monthly SIP (₹), Expected Annual Return (%), Years dropdown (1/3/5/10/15)
 * Outputs: Total Investment, Estimated Returns, Final Corpus + Growth Graph + 13th-month benchmark
 */
export function SipCalculator() {
  const [monthlyInput, setMonthlyInput] = useState('5000');
  const [annualRateInput, setAnnualRateInput] = useState('12');
  const [years, setYears] = useState(5);

  const monthlySip = Math.max(parseFloat(monthlyInput) || 0, 0);
  const annualRate = Math.max(parseFloat(annualRateInput) || 0, 0);

  const data = useMemo(
    () => computeSipSeries(monthlySip, annualRate, years),
    [monthlySip, annualRate, years]
  );

  const maxCorpus = Math.max(
    data.finalCorpus,
    data.totalInvestment,
    1
  );

  // SVG chart coordinates (viewBox 640 x 210)
  const chartW = 640;
  const chartH = 210;
  const padX = 48;
  const padY = 20;
  const usableW = chartW - padX * 2;
  const usableH = chartH - padY * 2;

  const pointsWithCoords = data.yearlyPoints.map((pt, idx) => {
    const x =
      data.yearlyPoints.length === 1
        ? padX + usableW
        : padX + (idx / (data.yearlyPoints.length - 1)) * usableW;
    const yCorpus = padY + usableH - (pt.corpus / maxCorpus) * usableH;
    const yInvested = padY + usableH - (pt.invested / maxCorpus) * usableH;
    return { ...pt, x, yCorpus, yInvested };
  });

  const corpusPath =
    pointsWithCoords.length > 0
      ? `M ${padX} ${padY + usableH} ` +
        pointsWithCoords.map((p) => `L ${p.x.toFixed(1)} ${p.yCorpus.toFixed(1)}`).join(' ')
      : '';

  const investedPath =
    pointsWithCoords.length > 0
      ? `M ${padX} ${padY + usableH} ` +
        pointsWithCoords.map((p) => `L ${p.x.toFixed(1)} ${p.yInvested.toFixed(1)}`).join(' ')
      : '';

  const corpusAreaPath =
    pointsWithCoords.length > 0
      ? `${corpusPath} L ${pointsWithCoords[pointsWithCoords.length - 1].x.toFixed(1)} ${(padY + usableH).toFixed(1)} Z`
      : '';

  const investedSharePct =
    data.finalCorpus > 0 ? Math.round((data.totalInvestment / data.finalCorpus) * 100) : 0;

  return (
    <section className="tc-calc-hero">
      <div className="container">
        <div className="tc-calc-hero__intro">
          <Badge variant="emerald">SIP Wealth Calculator</Badge>
          <h1>See how systematic monthly investing compounds over time</h1>
          <p className="tc-calc-hero__lede">
            Project your Total Investment, Estimated Returns, and Final Corpus across 1, 3,
            5, 10, or 15 years — complete with a growth curve and the 13th-month benchmark example.
          </p>
        </div>

        <div className="tc-calc-panel">
          <div className="tc-calc-ctl">
            <div className="tc-calc-field">
              <label htmlFor="sip-monthly">Monthly SIP (₹)</label>
              <input
                id="sip-monthly"
                type="number"
                min="100"
                step="500"
                value={monthlyInput}
                onChange={(e) => setMonthlyInput(e.target.value)}
              />
              <input
                type="range"
                min="500"
                max="100000"
                step="500"
                value={Math.min(Math.max(monthlySip || 500, 500), 100000)}
                onChange={(e) => setMonthlyInput(e.target.value)}
                aria-label="Monthly SIP slider"
              />
            </div>

            <div className="tc-calc-field">
              <label htmlFor="sip-rate">Expected Annual Return (%)</label>
              <input
                id="sip-rate"
                type="number"
                min="1"
                max="40"
                step="0.5"
                value={annualRateInput}
                onChange={(e) => setAnnualRateInput(e.target.value)}
              />
              <input
                type="range"
                min="1"
                max="30"
                step="0.5"
                value={Math.min(Math.max(annualRate || 1, 1), 30)}
                onChange={(e) => setAnnualRateInput(e.target.value)}
                aria-label="Expected return slider"
              />
            </div>

            <div className="tc-calc-field">
              <label htmlFor="sip-years">Investment Duration (Years)</label>
              <select
                id="sip-years"
                className="tc-calc-select"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
              >
                {YEAR_OPTIONS.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr} {yr === 1 ? 'Year' : 'Years'}
                  </option>
                ))}
              </select>
            </div>

            <div className="tc-sip-benchmark">
              <div className="tc-sip-benchmark__head">
                <Sparkles size={15} aria-hidden="true" />
                <span>₹1,000/mo · 13th Month Example</span>
              </div>
              <p>
                Investing <strong>₹1,000/month</strong> for 1 year (₹12,000 total) at{' '}
                <strong>{annualRate}% p.a.</strong> grows on the <strong>13th month</strong>{' '}
                to{' '}
                <strong>
                  {formatCurrency(Math.round(data.exampleMonth13.valueAtMonth13), 'INR')}
                </strong>{' '}
                — generating{' '}
                <strong className="tc-sip-benchmark__pct">
                  +{formatOneDecimal(data.exampleMonth13.pct)}%
                </strong>{' '}
                ({formatCurrency(Math.round(data.exampleMonth13.gain), 'INR')} return).
              </p>
              <button
                type="button"
                className="tc-sip-benchmark__btn"
                onClick={() => {
                  setMonthlyInput('1000');
                  setYears(1);
                }}
              >
                Apply ₹1,000 · 1 Year to Chart
              </button>
            </div>
          </div>

          <div className="tc-calc-stage">
            <div className="tc-calc-cards">
              <article className="tc-calc-card tc-calc-card--double">
                <span className="tc-calc-card__tag">Total Investment</span>
                <div className="tc-calc-card__big">
                  <span className="tc-calc-card__num">
                    {formatCurrency(Math.round(data.totalInvestment), 'INR')}
                  </span>
                </div>
                <span className="tc-calc-card__exact">
                  {years * 12} monthly SIP installments
                </span>
              </article>

              <article className="tc-calc-card tc-calc-card--triple">
                <span className="tc-calc-card__tag">Estimated Returns</span>
                <div className="tc-calc-card__big">
                  <span className="tc-calc-card__num">
                    {formatCurrency(Math.round(data.estimatedReturns), 'INR')}
                  </span>
                </div>
                <span className="tc-calc-card__exact">
                  {data.totalInvestment > 0
                    ? `+${formatOneDecimal((data.estimatedReturns / data.totalInvestment) * 100)}% wealth gain`
                    : 'Compound growth'}
                </span>
              </article>

              <article className="tc-calc-card tc-calc-card--quad">
                <span className="tc-calc-card__tag">Final Corpus</span>
                <div className="tc-calc-card__big">
                  <span className="tc-calc-card__num">
                    {formatCurrency(Math.round(data.finalCorpus), 'INR')}
                  </span>
                </div>
                <span className="tc-calc-card__exact">
                  After {years} {years === 1 ? 'year' : 'years'} at {annualRate}% p.a.
                </span>
              </article>
            </div>

            <div className="tc-calc-timeline">
              <div className="tc-sip-chart__head">
                <div className="tc-sip-chart__title">
                  <TrendingUp size={17} aria-hidden="true" />
                  <h3>Growth Representation ({years} {years === 1 ? 'Year' : 'Years'})</h3>
                </div>
                <div className="tc-sip-legend">
                  <span>
                    <i className="tc-sip-dot tc-sip-dot--corpus" /> Total Corpus
                  </span>
                  <span>
                    <i className="tc-sip-dot tc-sip-dot--invested" /> Amount Invested
                  </span>
                </div>
              </div>

              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="tc-sip-svg"
                role="img"
                aria-label="SIP investment vs final corpus growth chart"
              >
                <defs>
                  <linearGradient id="ttSipFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {[0.25, 0.5, 0.75, 1].map((ratio) => {
                  const y = padY + usableH * (1 - ratio);
                  return (
                    <line
                      key={ratio}
                      x1={padX}
                      y1={y}
                      x2={chartW - padX}
                      y2={y}
                      stroke="#e2e8f0"
                      strokeDasharray="4 4"
                    />
                  );
                })}

                {corpusAreaPath && <path d={corpusAreaPath} fill="url(#ttSipFill)" />}
                {investedPath && (
                  <path
                    d={investedPath}
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="2.2"
                    strokeDasharray="5 4"
                  />
                )}
                {corpusPath && (
                  <path d={corpusPath} fill="none" stroke="#059669" strokeWidth="3.2" />
                )}

                {pointsWithCoords.map((pt) => (
                  <g key={pt.year}>
                    <circle cx={pt.x} cy={pt.yCorpus} r="4.5" fill="#059669" />
                    <text
                      x={pt.x}
                      y={chartH - 4}
                      textAnchor="middle"
                      fill="#475569"
                      fontSize="10.5"
                      fontWeight="600"
                    >
                      Yr {pt.year}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="tc-sip-split-bar" aria-label="Invested vs returns split">
                <div
                  className="tc-sip-split-bar__invested"
                  style={{ width: `${investedSharePct}%` }}
                />
                <div
                  className="tc-sip-split-bar__returns"
                  style={{ width: `${Math.max(100 - investedSharePct, 0)}%` }}
                />
              </div>
              <div className="tc-sip-split-meta">
                <span>Invested Share: {investedSharePct}%</span>
                <span>Estimated Returns Share: {Math.max(100 - investedSharePct, 0)}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
