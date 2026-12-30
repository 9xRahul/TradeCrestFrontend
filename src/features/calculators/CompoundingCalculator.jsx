import { useMemo, useState } from 'react';
import { AlertCircle, Calculator } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import {
  COMPOUNDING_RULES,
  CURRENCY_OPTIONS,
  LADDER_YEARS,
  REFERENCE_RATES,
  exactRate,
  exactYears,
  formatCurrency,
  formatOneDecimal,
} from './compoundingUtils';
import './CompoundingCalculator.css';

/**
 * Interactive Money Multiple Time Calculators (Rule of 72, 114, 144)
 * with Find Time / Find Rate modes, timeline bars, compounding ladder, and reference table.
 */
export function CompoundingCalculator() {
  const [mode, setMode] = useState('years');
  const [rateInput, setRateInput] = useState('12');
  const [yearsInput, setYearsInput] = useState('8');
  const [amountInput, setAmountInput] = useState('100000');
  const [currency, setCurrency] = useState('INR');

  const rate = parseFloat(rateInput);
  const years = parseFloat(yearsInput);
  const amount = parseFloat(amountInput);

  const isRateValid = Number.isFinite(rate) && rate > 0;
  const isYearsValid = Number.isFinite(years) && years > 0;
  const hasAmount = Number.isFinite(amount) && amount > 0;

  const cards = useMemo(() => {
    return COMPOUNDING_RULES.map((rule) => {
      if (mode === 'years') {
        const ruleValue = isRateValid ? formatOneDecimal(rule.n / rate) : '–';
        const exactValue = isRateValid ? formatOneDecimal(exactYears(rule.k, rate)) : '–';
        return {
          ...rule,
          tag: rule.label,
          bigValue: ruleValue,
          unit: 'years',
          exactText: `Exact: ${exactValue} years`,
          barValue: isRateValid ? rule.n / rate : 0,
          barText: isRateValid ? `${ruleValue} yrs` : '–',
          growthLabel: hasAmount
            ? { from: formatCurrency(amount, currency), verb: 'grows to', to: formatCurrency(amount * rule.k, currency) }
            : null,
        };
      }

      const ruleValue = isYearsValid ? formatOneDecimal(rule.n / years) : '–';
      const exactValue = isYearsValid ? formatOneDecimal(exactRate(rule.k, years)) : '–';
      return {
        ...rule,
        tag: `Return needed to ${rule.verb} in ${isYearsValid ? formatOneDecimal(years) : '–'} years`,
        bigValue: ruleValue,
        unit: '% a year',
        exactText: `Exact: ${exactValue}% a year`,
        barValue: isYearsValid ? rule.n / years : 0,
        barText: isYearsValid ? `${ruleValue}%` : '–',
        growthLabel: hasAmount
          ? { from: formatCurrency(amount, currency), verb: 'would become', to: formatCurrency(amount * rule.k, currency) }
          : null,
      };
    });
  }, [mode, rate, years, amount, currency, isRateValid, isYearsValid, hasAmount]);

  const maxBarValue = useMemo(
    () => Math.max(...cards.map((c) => c.barValue), 1),
    [cards]
  );

  const ladderRows = useMemo(() => {
    if (mode !== 'years' || !isRateValid) return [];
    const maxMultiple = Math.pow(1 + rate / 100, 30);
    return LADDER_YEARS.map((yr) => {
      const multiple = Math.pow(1 + rate / 100, yr);
      return {
        years: yr,
        multipleLabel: `${formatOneDecimal(multiple)}×`,
        widthPercent: Math.min(100, (multiple / maxMultiple) * 100),
      };
    });
  }, [mode, rate, isRateValid]);

  const timelineTitle =
    mode === 'years'
      ? isRateValid
        ? `Timeline at ${formatOneDecimal(rate)}% a year`
        : 'Timeline'
      : isYearsValid
        ? `Yearly return needed over ${formatOneDecimal(years)} years`
        : 'Return needed';

  return (
    <div className="tc-calc-page">
      <section className="tc-calc-hero">
        <div className="container">
          <div className="tc-calc-hero__intro">
            <Badge variant="emerald">
              <Calculator size={13} aria-hidden="true" />
              Compounding Calculator
            </Badge>
            <h1>Wealth creation runs on time and compounding</h1>
            <p className="tc-calc-hero__lede">
              See how long compounding takes to double, triple or quadruple an amount,
              using the Rule of 72, Rule of 114 and Rule of 144. Enter a yearly return to
              estimate the time. These calculators only do the maths; they don&apos;t predict
              or promise any return.
            </p>
          </div>

          <div className="tc-calc-panel">
            <div className="tc-calc-ctl">
              <div className="tc-calc-seg" role="group" aria-label="What to calculate">
                <button
                  type="button"
                  aria-pressed={mode === 'years'}
                  onClick={() => setMode('years')}
                >
                  Find the time
                </button>
                <button
                  type="button"
                  aria-pressed={mode === 'rate'}
                  onClick={() => setMode('rate')}
                >
                  Find the rate
                </button>
              </div>

              {mode === 'years' ? (
                <div className="tc-calc-field">
                  <label htmlFor="tc-calc-rate">Yearly return (%)</label>
                  <input
                    id="tc-calc-rate"
                    type="number"
                    min="0.1"
                    max="100"
                    step="0.1"
                    inputMode="decimal"
                    value={rateInput}
                    onChange={(e) => setRateInput(e.target.value)}
                  />
                  <input
                    type="range"
                    min="1"
                    max="36"
                    step="0.5"
                    aria-label="Yearly return slider"
                    value={Number.isFinite(rate) ? Math.min(36, Math.max(1, rate)) : 12}
                    onChange={(e) => setRateInput(e.target.value)}
                  />
                </div>
              ) : (
                <div className="tc-calc-field">
                  <label htmlFor="tc-calc-years">Years you have in mind</label>
                  <input
                    id="tc-calc-years"
                    type="number"
                    min="0.5"
                    max="100"
                    step="0.5"
                    inputMode="decimal"
                    value={yearsInput}
                    onChange={(e) => setYearsInput(e.target.value)}
                  />
                  <input
                    type="range"
                    min="1"
                    max="40"
                    step="0.5"
                    aria-label="Years slider"
                    value={Number.isFinite(years) ? Math.min(40, Math.max(1, years)) : 8}
                    onChange={(e) => setYearsInput(e.target.value)}
                  />
                </div>
              )}

              <div className="tc-calc-field">
                <label htmlFor="tc-calc-amt">Starting amount (optional)</label>
                <div className="tc-calc-amount-row">
                  <select
                    aria-label="Currency"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                  >
                    {CURRENCY_OPTIONS.map((opt) => (
                      <option key={opt.code} value={opt.code}>
                        {opt.symbol}
                      </option>
                    ))}
                  </select>
                  <input
                    id="tc-calc-amt"
                    type="number"
                    min="0"
                    step="1000"
                    inputMode="decimal"
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                  />
                </div>
                <p className="tc-calc-hint">
                  Assumes the return compounds once a year and nothing is added or
                  withdrawn.
                </p>
              </div>
            </div>

            <div className="tc-calc-results">
              <div className="tc-calc-cards">
                {cards.map((card) => (
                  <article key={card.title} className="tc-calc-card">
                    <h3>{card.title}</h3>
                    <span className="tc-calc-card__tag">{card.tag}</span>
                    <div className="tc-calc-card__big">
                      {card.bigValue}
                      <small>{card.unit}</small>
                    </div>
                    <div className="tc-calc-card__sub">{card.exactText}</div>
                    {card.growthLabel && (
                      <div className="tc-calc-card__val">
                        {card.growthLabel.from} {card.growthLabel.verb}{' '}
                        <strong>{card.growthLabel.to}</strong>
                      </div>
                    )}
                  </article>
                ))}
              </div>

              <div className="tc-calc-timeline">
                <h3>{timelineTitle}</h3>
                <div className="tc-calc-bars">
                  {cards.map((card) => (
                    <div key={card.title} className="tc-calc-bar">
                      <span>{card.k}× money</span>
                      <div className="tc-calc-bar__track">
                        <div
                          className="tc-calc-bar__fill"
                          style={{ width: `${(card.barValue / maxBarValue) * 100}%` }}
                        />
                      </div>
                      <strong>{card.barText}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="tc-calc-section-head">
            <h2>Why time matters more than you expect</h2>
            <p>
              Compounding means each year&apos;s growth is earned on the growth before it.
              That is why the gap between doubling and quadrupling is the same length as
              the first doubling: 4× is simply 2× twice. Starting earlier, staying invested
              and keeping costs low give compounding more years to work.
            </p>
          </div>

          <div className="tc-calc-ladder">
            {mode === 'years' && isRateValid ? (
              ladderRows.map((row) => (
                <div key={row.years} className="tc-calc-bar tc-calc-bar--ladder">
                  <span>{row.years} yrs</span>
                  <div className="tc-calc-bar__track tc-calc-bar__track--light">
                    <div
                      className="tc-calc-bar__fill tc-calc-bar__fill--dark"
                      style={{ width: `${row.widthPercent}%` }}
                    />
                  </div>
                  <strong>{row.multipleLabel}</strong>
                </div>
              ))
            ) : (
              <p className="tc-calc-muted">
                Switch to &ldquo;Find the time&rdquo; and enter a rate to see this.
              </p>
            )}
          </div>
          <p className="tc-calc-sub">
            At the rate you entered, starting from 1×. Exact compounding, one decimal
            place.
          </p>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <h2 className="tc-calc-heading">How the three rules work</h2>
          <div className="tc-calc-how">
            {COMPOUNDING_RULES.map((rule) => (
              <article key={rule.title} className="tc-calc-how__card">
                <h3>{rule.title}</h3>
                <p>
                  {rule.label}. <code>{rule.formula}</code>. {rule.example}
                </p>
              </article>
            ))}
          </div>
          <p className="tc-calc-note-copy">
            These are shortcuts for the exact formula, years = ln(multiple) ÷ ln(1 +
            rate). They are closest for returns between about 6% and 10% a year. At higher
            rates they overstate the time a little, and at very low rates they understate
            it, so each card also shows the exact figure.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="tc-calc-heading">Quick reference</h2>
          <div className="tc-calc-table-wrap">
            <table className="tc-calc-table">
              <thead>
                <tr>
                  <th>Yearly return</th>
                  <th>2× (Rule of 72)</th>
                  <th>3× (Rule of 114)</th>
                  <th>4× (Rule of 144)</th>
                </tr>
              </thead>
              <tbody>
                {REFERENCE_RATES.map((refRate) => {
                  const isHighlighted =
                    mode === 'years' && isRateValid && Math.abs(refRate - rate) < 1e-9;
                  return (
                    <tr
                      key={refRate}
                      className={isHighlighted ? 'tc-calc-table__hl' : ''}
                    >
                      <td>{refRate}%</td>
                      {COMPOUNDING_RULES.map((rule) => (
                        <td key={rule.n}>{formatOneDecimal(rule.n / refRate)} yrs</td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="tc-calc-sub">
            Years by the rule of thumb. Your current rate is highlighted when it&apos;s in
            the list.
          </p>

          <div className="tc-calc-disclaimer" role="note">
            <AlertCircle size={18} aria-hidden="true" />
            <p>
              <strong>For education only.</strong> These calculators only do arithmetic on
              the rate you type in. They are not investment advice, and no rate is
              assured. Real returns change from year to year, can be negative, and are
              reduced by fees, taxes and inflation.
            </p>
          </div>
          <p className="tc-calc-footnote">
            Rule-of-thumb figures are rounded to one decimal place. Exact figures assume
            yearly compounding.
          </p>
        </div>
      </section>
    </div>
  );
}
