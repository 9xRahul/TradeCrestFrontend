/**
 * TradeCrest Trading Academy Course Catalog.
 * Ordered with Online Courses first, followed by Offline Courses (Coming Soon).
 * All courses include 5 Years Mentor Support.
 */
export const COURSE_CATEGORIES = [
  'All Courses',
  'Online Courses',
  'Offline Courses',
];

export const INAUGURAL_OFFER = {
  badge: 'Inaugural Offer',
  discountAmount: '₹5,000 Off',
  headline: '₹5,000 Off on All Offline Courses',
  description:
    'Early-bird inaugural discount applicable across both Weekday and Weekend offline batches.',
};

export const MENTOR_SUPPORT_LABEL = '5 Years Mentor Support';
export const CERTIFIED_MENTOR_LABEL = 'Taught by NISM Certified Mentor (Series VIII)';

export const coursesData = [
  {
    id: 'online-essential-beq',
    slug: 'online-basics-and-equity',
    code: 'Essential BEQ · Online',
    mode: 'online',
    title: 'Basics & Equity (Essential BEQ)',
    category: 'Online Courses',
    level: 'Beginner to Professional',
    deliveryMode: 'Live Online Classes',
    statusLabel: 'Enrolling Now',
    isComingSoon: false,
    duration: '2 Months',
    fee: '₹15,000',
    mentorSupport: MENTOR_SUPPORT_LABEL,
    instructor: CERTIFIED_MENTOR_LABEL,
    summary:
      'Complete equity market mastery from zero to independent trading. Covers market foundations, candlestick & price action analysis, stock selection, intraday/swing workflows, and quantitative risk management.',
    prerequisites: 'None — designed for beginners and aspiring equity traders.',
    batches: [
      {
        name: 'Online Batch',
        days: 'Monday, Wednesday, Friday',
        timing: '9:30 PM to 10:30 PM',
        duration: '2 Months',
        fee: '₹15,000',
      },
    ],
    outcomes: [
      'Master stock market architecture, NSE/BSE order execution, and index mechanics',
      'Read candlesticks, market structure, support/resistance, and price action setups fluently',
      'Screen stocks and execute rule-based intraday and multi-day swing strategies',
      'Apply 1%–2% risk management, position sizing, and trade journaling with 5 years mentor support',
    ],
    syllabus: [
      {
        module: 'Module 1: Market & Equity Foundations',
        topics: [
          'NSE/BSE Architecture & Demat Setup',
          'Order Types, Liquidity & T+1 Settlement',
          'Indices, Sectors & Corporate Actions',
        ],
      },
      {
        module: 'Module 2: Candlesticks & Price Action',
        topics: [
          'Candlestick Psychology & Key Patterns',
          'Support, Resistance & Trend Structure',
          'Breakouts, Retests & Volume Confirmation',
        ],
      },
      {
        module: 'Module 3: Equity Strategies & Risk Control',
        topics: [
          'Intraday & Swing Trading Frameworks',
          'Quantitative Position Sizing & Stop-Losses',
          'Trading Psychology & 5-Year Mentor Review',
        ],
      },
    ],
  },
  {
    id: 'online-pro-beq',
    slug: 'online-basics-equity-and-derivatives',
    code: 'Pro. BEQ · Online',
    mode: 'online',
    title: 'Basics, Equity & Derivatives (Pro. BEQ)',
    category: 'Online Courses',
    level: 'Beginner to Professional',
    deliveryMode: 'Live Online Classes',
    statusLabel: 'Enrolling Now',
    isComingSoon: false,
    duration: '2.5 Months',
    fee: '₹20,000',
    mentorSupport: MENTOR_SUPPORT_LABEL,
    instructor: CERTIFIED_MENTOR_LABEL,
    summary:
      'Our comprehensive flagship online program covering everything in Basics & Equity plus complete Futures & Options (F&O) mastery — Option Chain analysis, Greeks, volatility, spreads, and hedging.',
    prerequisites: 'None — starts from fundamentals and progresses to professional F&O.',
    batches: [
      {
        name: 'Online Batch',
        days: 'Monday, Wednesday, Friday',
        timing: '9:30 PM to 10:30 PM',
        duration: '2.5 Months',
        fee: '₹20,000',
      },
    ],
    outcomes: [
      'Complete command of Equity fundamentals, Price Action, and Risk Management',
      'Understand Futures pricing, margin mechanics, Option Chains, and Open Interest (OI)',
      'Apply Option Greeks (Delta, Gamma, Theta, Vega) and Implied Volatility in live setups',
      'Construct defined-risk spreads, hedges, and adjustments backed by 5 years mentor support',
    ],
    syllabus: [
      {
        module: 'Module 1: Market Basics & Price Action',
        topics: [
          'Market Structure & Order Execution',
          'Candlestick Context & Multi-Timeframe Charts',
          'Intraday & Swing Equity Setups',
        ],
      },
      {
        module: 'Module 2: Risk & Trading Psychology',
        topics: [
          'Fixed-Fractional Position Sizing',
          'Expectancy, R-Multiples & Drawdown Control',
          'Systematic Pre-Market Checklists',
        ],
      },
      {
        module: 'Module 3: Derivatives (Futures & Options)',
        topics: [
          'Futures Contracts, Margin & Expiry Settlement',
          'Option Chain, OI Shifts & Greeks Mastery',
          'Vertical Spreads, Iron Condors & Hedging',
        ],
      },
    ],
  },
  {
    id: 'offline-essential-beq',
    slug: 'offline-basics-and-equity',
    code: 'Essential BEQ · Offline',
    mode: 'offline',
    title: 'Basics & Equity (Essential BEQ)',
    category: 'Offline Courses',
    level: 'Beginner to Professional',
    deliveryMode: 'In-Person Classroom',
    statusLabel: 'Coming Soon',
    isComingSoon: true,
    duration: '1 Month',
    fee: '₹20,000',
    offerDiscount: '₹5,000 Off',
    offerFee: '₹15,000',
    offerLabel: 'Inaugural Offer: ₹5,000 Off',
    mentorSupport: MENTOR_SUPPORT_LABEL,
    instructor: CERTIFIED_MENTOR_LABEL,
    summary:
      'Intensive in-person classroom training covering Market Basics, Candlesticks, Price Action, Equity Intraday/Swing strategies, and Risk Management — with Weekday and Weekend batch flexibility.',
    prerequisites: 'None — suitable for complete beginners and active learners.',
    batches: [
      {
        name: 'Weekday Offline Batch',
        days: 'Monday to Friday',
        timing: '11:00 AM to 01:00 PM',
        duration: '1 Month',
        fee: '₹20,000',
        offerFee: '₹15,000',
      },
      {
        name: 'Weekend Offline Batch',
        days: 'Sat & Sun',
        timing: '10:00 AM to 1:30 PM',
        duration: '1 Month',
        fee: '₹20,000',
        offerFee: '₹15,000',
      },
    ],
    outcomes: [
      'Hands-on classroom chart practice covering equity market mechanics and execution',
      'Identify high-probability candlestick, support/resistance, and trend continuation setups',
      'Build a personal equity intraday and swing watchlist with strict stop-loss discipline',
      'Receive 5 years of ongoing mentor support after classroom completion',
    ],
    syllabus: [
      {
        module: 'Module 1: Equity Market Foundations',
        topics: [
          'Exchange Mechanics, Brokers & Order Types',
          'Market Capitalization & Sector Rotation',
          'Reading Corporate Actions & News',
        ],
      },
      {
        module: 'Module 2: Charting & Price Action Lab',
        topics: [
          'Candlestick Anatomy & Key Zones',
          'Multi-Timeframe Trend & Breakout Analysis',
          'Volume & Momentum Indicators',
        ],
      },
      {
        module: 'Module 3: Equity Trading & Risk Discipline',
        topics: [
          'Intraday & Swing Strategy Workflows',
          'Position Sizing & Capital Protection',
          'Trade Journaling & Live Doubt Clearing',
        ],
      },
    ],
  },
  {
    id: 'offline-pro-beq',
    slug: 'offline-basics-equity-and-derivatives',
    code: 'Pro. BEQ · Offline',
    mode: 'offline',
    title: 'Basics, Equity & Derivatives (Pro. BEQ)',
    category: 'Offline Courses',
    level: 'Beginner to Professional',
    deliveryMode: 'In-Person Classroom',
    statusLabel: 'Coming Soon',
    isComingSoon: true,
    duration: '1.5 Months',
    fee: '₹25,000',
    offerDiscount: '₹5,000 Off',
    offerFee: '₹20,000',
    offerLabel: 'Inaugural Offer: ₹5,000 Off',
    mentorSupport: MENTOR_SUPPORT_LABEL,
    instructor: CERTIFIED_MENTOR_LABEL,
    summary:
      'Complete in-person classroom program from Market Basics and Equity Price Action to Futures & Options (F&O) Greeks, Option Chain reading, and multi-leg hedging strategies.',
    prerequisites: 'None — progresses from complete basics through Equity & Derivatives.',
    batches: [
      {
        name: 'Weekday Offline Batch',
        days: 'Monday to Friday',
        timing: '11:00 AM to 01:00 PM',
        duration: '1.5 Months',
        fee: '₹25,000',
        offerFee: '₹20,000',
      },
      {
        name: 'Weekend Offline Batch',
        days: 'Sat & Sun',
        timing: '10:00 AM to 1:30 PM',
        duration: '1.5 Months',
        fee: '₹25,000',
        offerFee: '₹20,000',
      },
    ],
    outcomes: [
      'Master Equity Technical Analysis, Price Action, and Institutional Risk Management',
      'Decode Futures pricing, Option Chains, Implied Volatility, and Option Greeks',
      'Build defined-risk option spreads, hedging structures, and adjustment plans',
      'Includes 5 years mentor support for continuous post-course guidance',
    ],
    syllabus: [
      {
        module: 'Module 1: Equity & Price Action Mastery',
        topics: [
          'Market Foundations & Order Mechanics',
          'Candlesticks, Zones & Market Structure',
          'Intraday & Swing Playbooks',
        ],
      },
      {
        module: 'Module 2: Quantitative Risk & Mindset',
        topics: [
          'Position Sizing & Portfolio Heat',
          'Expectancy & Drawdown Management',
          'Emotional Control & Execution Routines',
        ],
      },
      {
        module: 'Module 3: Derivatives & Hedging Lab',
        topics: [
          'Futures & Option Chain Open Interest',
          'Delta, Gamma, Theta & Vega Application',
          'Multi-Leg Spreads & Live Adjustments',
        ],
      },
    ],
  },
];
