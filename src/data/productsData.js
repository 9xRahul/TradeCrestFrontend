/**
 * TradeTorque Trading Tools & Algorithmic Products catalog.
 */

export const productsCatalog = [
  {
    id: 'product-trading-journal',
    number: '01',
    category: 'Trader Workspace',
    title: 'Trading Journal',
    status: 'Available for Students · Early Access',
    isComingSoon: false,
    description:
      'A structured performance and psychology journal built around the TradeTorque framework — track R-multiples, risk per trade, setup quality, emotional discipline, and monthly ROI accurately.',
    features: [
      'Pre-trade checklist & setup tagging (Price Action, SMC, Swing, F&O)',
      'Automated risk-reward & expectancy analytics',
      'Mistake pattern review to stop repeating impulsive trades',
    ],
  },
  {
    id: 'product-algo-indian',
    number: '02.1',
    category: 'Algo Suite',
    title: 'Indian Market Algo',
    status: 'Coming Soon',
    isComingSoon: true,
    description:
      'Rule-based systematic execution and backtested workflows engineered for NSE Equity and Index Derivatives, prioritizing risk limits and disciplined deployment.',
    features: [
      'Strict daily drawdown and per-trade capital protection controls',
      'Transparent backtest metrics and paper-trading validation',
      'Designed exclusively as rule-based execution tooling — not blind signal selling',
    ],
  },
  {
    id: 'product-algo-forex',
    number: '02.2',
    category: 'Algo Suite',
    title: 'Forex Algo',
    status: 'Coming Soon',
    isComingSoon: true,
    description:
      'Session-aware systematic trading engine focused on liquidity zones, strict spread filters, and fixed-fractional risk across major currency pairs.',
    features: [
      'Liquidity & session-window execution filters',
      'Automated stop-loss sizing per equity percentage',
      'Comprehensive trade log export for performance auditing',
    ],
  },
];
