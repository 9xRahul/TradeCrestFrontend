import { useState } from 'react';
import { Calculator, Info, ShieldCheck } from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { formatCurrency } from './compoundingUtils';

function calculatePositionSizing({ capital, riskPct, entryPrice, stopLossPrice }) {
  const cap = parseFloat(capital);
  const pct = parseFloat(riskPct);
  const entry = parseFloat(entryPrice);
  const stop = parseFloat(stopLossPrice);

  if (
    !Number.isFinite(cap) ||
    cap <= 0 ||
    !Number.isFinite(pct) ||
    pct <= 0 ||
    !Number.isFinite(entry) ||
    entry <= 0 ||
    !Number.isFinite(stop) ||
    stop <= 0 ||
    entry === stop
  ) {
    return null;
  }

  const riskPerShare = Math.abs(entry - stop);
  const riskAmount = cap * (pct / 100);
  const quantity = Math.floor(riskAmount / riskPerShare);
  const direction = entry > stop ? 'Buy (Long)' : 'Sell (Short)';
  const positionValue = quantity * entry;

  return {
    riskPerShare,
    riskAmount,
    quantity,
    direction,
    positionValue,
  };
}

/**
 * Calculator 1: Position Sizing Calculator
 * Inputs: Capital, Risk per trade (%), Entry price, Stop loss price + Calculate button
 * Outputs: Risk per share, Risk Amount, Quantity to Buy/Sell
 */
export function PositionSizingCalculator() {
  const [form, setForm] = useState({
    capital: '100000',
    riskPct: '1',
    entryPrice: '250',
    stopLossPrice: '238',
  });

  const [result, setResult] = useState(() =>
    calculatePositionSizing({
      capital: '100000',
      riskPct: '1',
      entryPrice: '250',
      stopLossPrice: '238',
    })
  );
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleCalculate = (event) => {
    event.preventDefault();
    const computed = calculatePositionSizing(form);
    if (!computed) {
      setErrorMsg(
        'Enter positive values for Capital, Risk %, Entry Price, and Stop Loss (Entry and Stop Loss must differ).'
      );
      setResult(null);
      return;
    }
    setErrorMsg('');
    setResult(computed);
  };

  return (
    <section className="tc-calc-hero">
      <div className="container">
        <div className="tc-calc-hero__intro">
          <Badge variant="emerald">Position Sizing Calculator</Badge>
          <h1>Calculate exact share quantity before entering any trade</h1>
          <p className="tc-calc-hero__lede">
            Size every position mathematically based on your capital, maximum allowed risk per
            trade, entry price, and stop-loss distance.
          </p>
        </div>

        <div className="tc-calc-panel">
          <form className="tc-calc-ctl" onSubmit={handleCalculate} aria-label="Position Sizing Inputs">
            <div className="tc-calc-field">
              <label htmlFor="ps-capital">Capital (₹)</label>
              <input
                id="ps-capital"
                type="number"
                min="1"
                step="any"
                value={form.capital}
                onChange={handleChange('capital')}
                required
              />
            </div>

            <div className="tc-calc-field">
              <label htmlFor="ps-risk">Risk per trade (%)</label>
              <input
                id="ps-risk"
                type="number"
                min="0.1"
                max="100"
                step="0.1"
                value={form.riskPct}
                onChange={handleChange('riskPct')}
                required
              />
            </div>

            <div className="tc-calc-field">
              <label htmlFor="ps-entry">Entry Price (₹)</label>
              <input
                id="ps-entry"
                type="number"
                min="0.05"
                step="any"
                value={form.entryPrice}
                onChange={handleChange('entryPrice')}
                required
              />
            </div>

            <div className="tc-calc-field">
              <label htmlFor="ps-stop">Stop Loss Price (₹)</label>
              <input
                id="ps-stop"
                type="number"
                min="0.05"
                step="any"
                value={form.stopLossPrice}
                onChange={handleChange('stopLossPrice')}
                required
              />
            </div>

            <button type="submit" className="tc-calc-submit">
              <Calculator size={16} aria-hidden="true" />
              Calculate Position Size
            </button>

            {errorMsg && <p className="tc-calc-error">{errorMsg}</p>}

            <div className="tc-calc-info-box">
              <Info size={16} aria-hidden="true" />
              <p>
                Professional traders typically limit their risk exposure to{' '}
                <strong>1–2% of their trading capital</strong> per trade.
              </p>
            </div>
          </form>

          <div className="tc-calc-stage">
            <div className="tc-calc-cards">
              <article className="tc-calc-card tc-calc-card--double">
                <span className="tc-calc-card__tag">Risk Per Share</span>
                <div className="tc-calc-card__big">
                  <span className="tc-calc-card__num">
                    {result ? formatCurrency(result.riskPerShare, 'INR') : '–'}
                  </span>
                </div>
                <span className="tc-calc-card__exact">
                  |Entry − Stop Loss| · {result ? result.direction : 'Setup distance'}
                </span>
              </article>

              <article className="tc-calc-card tc-calc-card--triple">
                <span className="tc-calc-card__tag">Risk Amount</span>
                <div className="tc-calc-card__big">
                  <span className="tc-calc-card__num">
                    {result ? formatCurrency(result.riskAmount, 'INR') : '–'}
                  </span>
                </div>
                <span className="tc-calc-card__exact">
                  Maximum rupee loss if stop-loss triggers
                </span>
              </article>

              <article className="tc-calc-card tc-calc-card--quad">
                <span className="tc-calc-card__tag">Quantity to Buy / Sell</span>
                <div className="tc-calc-card__big">
                  <span className="tc-calc-card__num">
                    {result ? result.quantity.toLocaleString('en-IN') : '–'}
                  </span>
                  <span className="tc-calc-card__unit">shares / units</span>
                </div>
                <span className="tc-calc-card__exact">
                  {result
                    ? `Position Value: ${formatCurrency(result.positionValue, 'INR')}`
                    : 'Click Calculate'}
                </span>
              </article>
            </div>

            <div className="tc-calc-timeline">
              <div className="tc-calc-formula-note">
                <ShieldCheck size={18} aria-hidden="true" />
                <div>
                  <h3>How Position Sizing Protects Capital</h3>
                  <p>
                    <strong>Risk Amount</strong> = Capital × (Risk % ÷ 100) ·{' '}
                    <strong>Risk per Share</strong> = |Entry − Stop Loss| ·{' '}
                    <strong>Quantity</strong> = Floor(Risk Amount ÷ Risk per Share)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
