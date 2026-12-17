/**
 * Catalog of structured trading courses from Beginner to Professional level
 * offered by TradeCrest Trading Academy.
 */
export const COURSE_CATEGORIES = [
  'All Courses',
  'Market Foundations',
  'Technical Analysis',
  'Risk & Mindset',
  'Trading Strategies',
  'Derivatives & Pro',
  'Global Markets',
];

export const coursesData = [
  {
    id: 'course-01',
    slug: 'stock-market-fundamentals',
    code: 'TC-101',
    title: 'Stock Market & Investing Foundations',
    category: 'Market Foundations',
    level: 'Beginner',
    duration: '3 Weeks · 12 Sessions',
    deliveryMode: 'Live Online Classes',
    batchSchedule: 'Weekday & Weekend Batches',
    summary:
      'Build a rock-solid foundation in how equity markets operate, from demat & order mechanics to indices, market breadth, corporate actions, and institutional participants.',
    prerequisites: 'None — designed for complete beginners.',
    outcomes: [
      'Understand primary vs. secondary markets, NSE/BSE structure, and T+1 settlement cycles',
      'Execute market, limit, stop-loss, and GTT orders accurately without execution mistakes',
      'Interpret market capitalization, indices (Nifty 50, Bank Nifty), and sector rotation',
      'Read company filings, corporate actions, dividends, splits, and earnings calendars',
    ],
    syllabus: [
      {
        module: 'Module 1: Market Architecture',
        topics: ['Role of SEBI, NSE & BSE', 'Brokers, Demat & Trading Accounts', 'T+1 Settlement Mechanics'],
      },
      {
        module: 'Module 2: Order Execution & Liquidity',
        topics: ['Bid-Ask Spread & Depth', 'Market, Limit & Stop-Loss Orders', 'Pre-Open & Closing Sessions'],
      },
      {
        module: 'Module 3: Equity & Index Essentials',
        topics: ['Large, Mid & Small Cap Classification', 'How Indices Are Weighted', 'Corporate Actions & Dividends'],
      },
    ],
  },
  {
    id: 'course-02',
    slug: 'candlestick-patterns-chart-reading',
    code: 'TC-102',
    title: 'Candlestick Patterns & Chart Reading',
    category: 'Technical Analysis',
    level: 'Beginner to Intermediate',
    duration: '3 Weeks · 12 Sessions',
    deliveryMode: 'Live Online Classes',
    batchSchedule: 'Weekday & Weekend Batches',
    summary:
      'Learn how to read raw price charts fluently. Move beyond memorizing candle names to decoding buyer-seller order flow and key horizontal price zones.',
    prerequisites: 'Stock Market Foundations or basic familiarity with price charts.',
    outcomes: [
      'Decode OHLC (Open, High, Low, Close) price action across multiple timeframes',
      'Identify high-probability reversal and continuation candlestick formations in context',
      'Draw clean horizontal support, resistance, and supply-demand zones',
      'Filter out low-quality signals in choppy, sideways market regimes',
    ],
    syllabus: [
      {
        module: 'Module 1: Anatomy of a Candlestick',
        topics: ['Body vs. Wick Interpretation', 'Bullish & Bearish Momentum Bars', 'Timeframe Alignment'],
      },
      {
        module: 'Module 2: Key Chart Patterns',
        topics: ['Engulfing, Pin Bar & Doji Context', 'Double Tops, Bottoms & Triangles', 'Volume Confirmation'],
      },
      {
        module: 'Module 3: Support, Resistance & Zones',
        topics: ['Role Reversal Zones', 'Trendline Validation', 'Multi-Timeframe Chart Mapping'],
      },
    ],
  },
  {
    id: 'course-03',
    slug: 'price-action-market-structure-pro',
    code: 'TC-103',
    title: 'Price Action, Market Structure & Smart Money',
    category: 'Technical Analysis',
    level: 'Intermediate to Advanced',
    duration: '5 Weeks · 20 Sessions',
    deliveryMode: 'Live Online Classes',
    batchSchedule: 'Weekday & Weekend Batches',
    summary:
      'Advance from basic charting to institutional price action: map multi-timeframe market structure, liquidity sweeps, breakout traps, and momentum confirmation.',
    prerequisites: 'Completion of Candlestick & Chart Reading or equivalent experience.',
    outcomes: [
      'Map swing structure, Break of Structure (BOS), and Change of Character (CHoCH) objectively',
      'Distinguish genuine institutional breakouts from stop-hunts and liquidity traps',
      'Combine EMA trend filters, RSI divergence, and Volume Profile effectively',
      'Build systematic pre-market chart markups with clear invalidation levels',
    ],
    syllabus: [
      {
        module: 'Module 1: Advanced Market Structure',
        topics: ['Higher-Timeframe Bias Mapping', 'BOS vs. CHoCH Transitions', 'Liquidity Sweeps & Traps'],
      },
      {
        module: 'Module 2: Volume & Momentum Confirmation',
        topics: ['EMA Ribbon Trend Filters', 'RSI Divergence & Regime Shifts', 'Volume Profile & High-Volume Nodes'],
      },
      {
        module: 'Module 3: High-Probability Setups',
        topics: ['Breakout & Retest Frameworks', 'Pullback Continuation Entries', 'Relative Strength Screening'],
      },
    ],
  },
  {
    id: 'course-04',
    slug: 'risk-management-position-sizing',
    code: 'TC-104',
    title: 'Quantitative Risk Management & Position Sizing',
    category: 'Risk & Mindset',
    level: 'Beginner to Professional',
    duration: '2 Weeks · 8 Sessions',
    deliveryMode: 'Live Online Classes',
    batchSchedule: 'Weekday & Weekend Batches',
    summary:
      'Capital preservation is what separates professionals from amateurs. Master mathematical position sizing, portfolio heat, expectancy, and drawdown recovery.',
    prerequisites: 'None — essential for every trader from beginner to professional.',
    outcomes: [
      'Calculate exact share or lot quantities using fixed-fractional risk per trade',
      'Place structural and ATR-based stop-losses anchored to trade invalidation',
      'Model win rate, risk-to-reward expectancy, and maximum portfolio heat',
      'Audit performance using professional trade-journaling metrics (R-multiples & Sharpe)',
    ],
    syllabus: [
      {
        module: 'Module 1: The Math of Longevity',
        topics: ['1%–2% Capital Risk Rule', 'Asymmetry of Drawdowns', 'Expectancy & R-Multiples'],
      },
      {
        module: 'Module 2: Dynamic Sizing & Stops',
        topics: ['Fixed Fractional & Volatility Sizing', 'ATR & Structure-Based Stops', 'Portfolio Heat & Loss Limits'],
      },
      {
        module: 'Module 3: Quantitative Journaling',
        topics: ['Building a Pro Trade Log', 'Tagging Setup vs. Execution Errors', 'Monthly Equity Curve Audits'],
      },
    ],
  },
  {
    id: 'course-05',
    slug: 'trading-psychology-discipline',
    code: 'TC-105',
    title: 'Trading Psychology & Systematic Execution',
    category: 'Risk & Mindset',
    level: 'Beginner to Professional',
    duration: '2 Weeks · 8 Sessions',
    deliveryMode: 'Live Online Classes',
    batchSchedule: 'Weekday & Weekend Batches',
    summary:
      'Bridge the gap between strategy knowledge and calm, consistent execution. Overcome FOMO, hesitation, and tilt using institutional-grade routines.',
    prerequisites: 'None — valuable for new learners and active traders scaling capital.',
    outcomes: [
      'Identify behavioral biases including FOMO, loss aversion, and revenge sizing',
      'Build a repeatable pre-market preparation and post-market debrief routine',
      'Think in probabilities across 20-trade sample sizes rather than single outcomes',
      'Execute written trading plans consistently under high-volatility sessions',
    ],
    syllabus: [
      {
        module: 'Module 1: Behavioral Biases in Markets',
        topics: ['Loss Aversion & Disposition Effect', 'FOMO & Overconfidence Cycles', 'Confirmation Bias'],
      },
      {
        module: 'Module 2: Pro Execution Habits',
        topics: ['Probabilistic Thinking', 'Managing Winning & Losing Streaks', 'Rule-Based Checklists'],
      },
    ],
  },
  {
    id: 'course-06',
    slug: 'intraday-swing-trading-strategies',
    code: 'TC-106',
    title: 'Intraday, Swing & Momentum Trading Strategies',
    category: 'Trading Strategies',
    level: 'Intermediate to Advanced',
    duration: '5 Weeks · 20 Sessions',
    deliveryMode: 'Live Online Classes',
    batchSchedule: 'Weekday & Weekend Batches',
    summary:
      'Master complete rule-based playbooks for both same-day intraday momentum and multi-day swing trading, including stock scanning, scaling, and trade management.',
    prerequisites: 'Technical Analysis & Risk Management.',
    outcomes: [
      'Build automated watchlists and screeners for high-relative-volume momentum stocks',
      'Trade opening range breakouts, VWAP pullbacks, and gap-and-go workflows',
      'Manage multi-day swing positions with trailing stops and partial profit scaling',
      'Create a written, backtested trading playbook matched to your schedule and capital',
    ],
    syllabus: [
      {
        module: 'Module 1: Intraday Pro Playbook',
        topics: ['Pre-Market Catalyst Screening', 'Opening Range & VWAP Strategies', 'Session Timing & Tape Reading'],
      },
      {
        module: 'Module 2: Swing & Momentum Playbook',
        topics: ['Daily & Weekly Breakout Scans', 'Sector Leadership Rotation', 'Pyramiding & Trailing Rules'],
      },
      {
        module: 'Module 3: Execution & Optimization',
        topics: ['Slippage, Costs & Liquidity Fit', 'Backtesting Your Edge', 'Live Simulation Walkthroughs'],
      },
    ],
  },
  {
    id: 'course-07',
    slug: 'futures-options-pro-strategies',
    code: 'TC-107',
    title: 'Futures & Options (F&O) Pro Strategies & Hedging',
    category: 'Derivatives & Pro',
    level: 'Advanced to Professional',
    duration: '6 Weeks · 24 Sessions',
    deliveryMode: 'Live Online Classes',
    batchSchedule: 'Weekday & Weekend Batches',
    summary:
      'Go from derivatives mechanics to professional multi-leg options trading. Master Greeks, Implied Volatility, option selling spreads, hedging, and live adjustments.',
    prerequisites: 'Market Foundations, Technical Analysis, and Risk Management.',
    outcomes: [
      'Analyze Option Chains, Open Interest (OI) shifts, PCR, and Max Pain dynamics',
      'Apply Delta, Gamma, Theta, and Vega along with IV Rank/Percentile to select strategies',
      'Construct defined-risk spreads: Bull/Bear Spreads, Iron Condors, Strangles & Calendars',
      'Execute adjustment rules, margin optimization, and portfolio hedging techniques',
    ],
    syllabus: [
      {
        module: 'Module 1: Futures & Option Chain Mastery',
        topics: ['Spot vs. Futures Basis & Rollover', 'Calls, Puts & Payoff Geometry', 'OI Buildup & IV Analysis'],
      },
      {
        module: 'Module 2: Option Greeks & Volatility',
        topics: ['Delta, Gamma, Theta & Vega', 'IV Crush & Skew Mechanics', 'Directional vs. Non-Directional Edge'],
      },
      {
        module: 'Module 3: Pro Multi-Leg Strategies',
        topics: ['Vertical Spreads & Iron Condors', 'Ratio Spreads & Calendar Hedges', 'Live Adjustment & Risk Rules'],
      },
    ],
  },
  {
    id: 'course-08',
    slug: 'global-markets-commodities-portfolio',
    code: 'TC-108',
    title: 'Global Markets, Commodities & Portfolio Mastery',
    category: 'Global Markets',
    level: 'Intermediate to Professional',
    duration: '4 Weeks · 16 Sessions',
    deliveryMode: 'Live Online Classes',
    batchSchedule: 'Weekday & Weekend Batches',
    summary:
      'Expand into multi-asset trading and long-term wealth structuring across MCX commodities, global currency macro drivers, index ETFs, and cross-asset rotation.',
    prerequisites: 'Stock Market Foundations & Technical Analysis.',
    outcomes: [
      'Trade MCX Gold, Silver, and Crude Oil around global inventory and macro sessions',
      'Analyze currency pairs, central bank rate cycles, bond yields, and DXY correlations',
      'Structure a core-satellite portfolio combining active trading with ETF compounding',
      'Navigate major economic calendars (RBI, Fed, CPI, GDP) with controlled risk',
    ],
    syllabus: [
      {
        module: 'Module 1: Commodity Markets',
        topics: ['MCX Metals & Energy Contracts', 'Global Session Liquidity Windows', 'Inventory & Macro Catalysts'],
      },
      {
        module: 'Module 2: Currency & Global Macro',
        topics: ['USD/INR & Major FX Drivers', 'Interest Rates & Yield Correlations', 'Event Risk Management'],
      },
      {
        module: 'Module 3: Multi-Asset Portfolio Design',
        topics: ['Core-Satellite Asset Allocation', 'Index & Sector ETF Strategies', 'Rebalancing & Tax-Aware Discipline'],
      },
    ],
  },
];
