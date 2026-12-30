/**
 * TradeTorque Trading Academy Course Catalog.
 * Aligned with the Course Details & Website Contents workbooks:
 * - Online Courses first, followed by Offline Courses (Coming Soon) & One-to-One Mentorship
 * - Exact class counts, hours per class/week, total hours, fees, and inaugural offers
 * - All courses include 5 Years Mentor Support
 */
export const COURSE_CATEGORIES = [
  'All Courses',
  'Online Courses',
  'Offline Courses',
  'One-to-One Mentorship',
];

export const INAUGURAL_OFFER = {
  badge: 'Inaugural Offer',
  discountAmount: '₹5,000 Off',
  headline: '₹5,000 Off on Pro Online & All Offline Courses',
  description:
    'Special inaugural pricing: Fundamentals, Equity & Derivatives Online at ₹15,000 (reg. ₹20,000) and all Offline batches at ₹5,000 off.',
};

export const MENTOR_SUPPORT_LABEL = '5 Years Mentor Support';
export const CERTIFIED_MENTOR_LABEL = 'Taught by NISM Certified Mentor (Series VIII)';

export const COURSE_SUBDIVISIONS = [
  {
    id: 'sub-indian-market',
    title: 'Indian Market',
    status: 'Enrolling Now',
    isComingSoon: false,
    description:
      'Structured classroom and live online curriculum tailored for Indian equities and NSE/BSE derivatives.',
    tracks: [
      {
        name: 'Stocks',
        detail: 'Market fundamentals, candlesticks, price action, liquidity, swing & intraday execution.',
      },
      {
        name: 'Derivatives',
        detail: 'Futures & Options mechanics, Option Chain OI, Greeks, defined-risk spreads & hedging.',
      },
    ],
  },
  {
    id: 'sub-forex',
    title: 'Forex',
    status: 'Coming Soon',
    isComingSoon: true,
    description:
      'Session liquidity, currency pair structure, and risk-managed systematic execution across major global pairs.',
    tracks: [],
  },
  {
    id: 'sub-crypto',
    title: 'Crypto',
    status: 'Coming Soon',
    isComingSoon: true,
    description:
      'Order-flow structure, volatility sizing, and disciplined spot and perpetual market risk frameworks.',
    tracks: [],
  },
];

export const coursesData = [
  {
    id: 'online-essential',
    slug: 'online-basics-and-equity',
    code: 'Essential · Online',
    mode: 'online',
    title: 'Fundamentals & Equity',
    category: 'Online Courses',
    level: 'Beginner to Professional',
    deliveryMode: 'Live Online Classes',
    statusLabel: 'Enrolling Now',
    isComingSoon: false,
    duration: '2 Months',
    totalHours: '24 Total Hours',
    fee: '₹15,000',
    mentorSupport: MENTOR_SUPPORT_LABEL,
    instructor: CERTIFIED_MENTOR_LABEL,
    summary:
      'Complete equity market mastery from fundamentals to independent trading. Covers market structure, candlestick & price action analysis, stock selection, intraday/swing workflows, and quantitative risk management.',
    prerequisites: 'None — designed for beginners and aspiring equity traders.',
    batches: [
      {
        name: 'Weekday Online Batch',
        days: 'Mon, Wed, Fri',
        timing: '9:30 PM to 10:30 PM',
        hoursPerClass: '1 hr / class',
        hoursPerWeek: '3 hrs / week',
        numClasses: '24 classes',
        totalHours: '24 hrs total',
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
        module: 'Module 1: Fundamentals of Stock Market',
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
    id: 'online-pro',
    slug: 'online-basics-equity-and-derivatives',
    code: 'Pro · Online',
    mode: 'online',
    title: 'Fundamentals, Equity & Derivatives',
    category: 'Online Courses',
    level: 'Beginner to Professional',
    deliveryMode: 'Live Online Classes',
    statusLabel: 'Enrolling Now',
    isComingSoon: false,
    duration: '2.5 Months',
    totalHours: '30 Total Hours',
    fee: '₹20,000',
    offerDiscount: '₹5,000 Off',
    offerFee: '₹15,000',
    offerLabel: 'Inaugural Offer: ₹5,000 Off',
    mentorSupport: MENTOR_SUPPORT_LABEL,
    instructor: CERTIFIED_MENTOR_LABEL,
    summary:
      'Our comprehensive flagship online program covering everything in Fundamentals & Equity plus complete Futures & Options (F&O) mastery — Option Chain analysis, Greeks, volatility, spreads, and hedging.',
    prerequisites: 'None — starts from fundamentals and progresses to professional F&O.',
    batches: [
      {
        name: 'Weekday Online Batch',
        days: 'Mon, Wed, Fri',
        timing: '9:30 PM to 10:30 PM',
        hoursPerClass: '1 hr / class',
        hoursPerWeek: '3 hrs / week',
        numClasses: '30 classes',
        totalHours: '30 hrs total',
        duration: '2.5 Months',
        fee: '₹20,000',
        offerFee: '₹15,000',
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
        module: 'Module 1: Fundamentals of Stock Market & Price Action',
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
    id: 'offline-essential',
    slug: 'offline-basics-and-equity',
    code: 'Essential · Offline',
    mode: 'offline',
    title: 'Fundamentals & Equity',
    category: 'Offline Courses',
    level: 'Beginner to Professional',
    deliveryMode: 'In-Person Classroom',
    statusLabel: 'Coming Soon',
    isComingSoon: true,
    duration: '1 Month',
    totalHours: '24 Total Hours',
    fee: '₹20,000',
    offerDiscount: '₹5,000 Off',
    offerFee: '₹15,000',
    offerLabel: 'Inaugural Offer: ₹5,000 Off',
    mentorSupport: MENTOR_SUPPORT_LABEL,
    instructor: CERTIFIED_MENTOR_LABEL,
    summary:
      'Intensive in-person classroom training covering Market Fundamentals, Candlesticks, Price Action, Equity Intraday/Swing strategies, and Risk Management — with Weekday (Mon, Wed, Fri) and Weekend (Sat, Sun) batches.',
    prerequisites: 'None — suitable for complete beginners and active learners.',
    batches: [
      {
        name: 'Weekday Offline Batch',
        days: 'Mon, Wed, Fri',
        timing: '11:00 AM to 1:00 PM',
        hoursPerClass: '2 hrs / class',
        hoursPerWeek: '6 hrs / week',
        numClasses: '12 classes',
        totalHours: '24 hrs total',
        duration: '1 Month',
        fee: '₹20,000',
        offerFee: '₹15,000',
      },
      {
        name: 'Weekend Offline Batch',
        days: 'Sat, Sun',
        timing: '10:00 AM to 1:00 PM',
        hoursPerClass: '3 hrs / class',
        hoursPerWeek: '6 hrs / week',
        numClasses: '8 classes',
        totalHours: '24 hrs total',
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
        module: 'Module 1: Fundamentals of Stock Market',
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
    id: 'offline-pro',
    slug: 'offline-basics-equity-and-derivatives',
    code: 'Pro · Offline',
    mode: 'offline',
    title: 'Fundamentals, Equity & Derivatives',
    category: 'Offline Courses',
    level: 'Beginner to Professional',
    deliveryMode: 'In-Person Classroom',
    statusLabel: 'Coming Soon',
    isComingSoon: true,
    duration: '1.5 Months',
    totalHours: '30 Total Hours',
    fee: '₹25,000',
    offerDiscount: '₹5,000 Off',
    offerFee: '₹20,000',
    offerLabel: 'Inaugural Offer: ₹5,000 Off',
    mentorSupport: MENTOR_SUPPORT_LABEL,
    instructor: CERTIFIED_MENTOR_LABEL,
    summary:
      'Complete in-person classroom program from Market Fundamentals and Equity Price Action to Futures & Options (F&O) Greeks, Option Chain reading, and multi-leg hedging strategies.',
    prerequisites: 'None — progresses from complete fundamentals through Equity & Derivatives.',
    batches: [
      {
        name: 'Weekday Offline Batch',
        days: 'Mon, Wed, Fri',
        timing: '11:00 AM to 1:00 PM',
        hoursPerClass: '2 hrs / class',
        hoursPerWeek: '6 hrs / week',
        numClasses: '15 classes',
        totalHours: '30 hrs total',
        duration: '1.5 Months',
        fee: '₹25,000',
        offerFee: '₹20,000',
      },
      {
        name: 'Weekend Offline Batch',
        days: 'Sat, Sun',
        timing: '10:00 AM to 1:00 PM',
        hoursPerClass: '3 hrs / class',
        hoursPerWeek: '6 hrs / week',
        numClasses: '10 classes',
        totalHours: '30 hrs total',
        duration: '1.5 Months',
        fee: '₹25,000',
        offerFee: '₹20,000',
        remarks: 'Derivatives (2 hours)',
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
          'Fundamentals of Stock Market & Order Mechanics',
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
  {
    id: 'one-to-one-mentorship',
    slug: 'one-to-one-mentorship-full-course',
    code: '1-on-1 · Full Course',
    mode: 'mentorship',
    title: 'One-to-One Mentorship (Full Course)',
    category: 'One-to-One Mentorship',
    level: 'Beginner to Professional',
    deliveryMode: 'Personal 1-on-1 Sessions',
    statusLabel: 'Personal Batch',
    isComingSoon: false,
    duration: 'Flexible Pacing',
    totalHours: '30+ Personalized Hours',
    fee: '₹50,000',
    mentorSupport: MENTOR_SUPPORT_LABEL,
    instructor: CERTIFIED_MENTOR_LABEL,
    summary:
      'Private one-to-one coaching covering the entire 10-module TradeTorque curriculum — from Stock Market Fundamentals, Price Action, SMC & ICT, and Liquidity to Derivatives, Psychology, Swing Trading, and Taxation — tailored to your schedule.',
    prerequisites: 'None — customized from your current level up to professional execution.',
    batches: [
      {
        name: 'Custom 1-on-1 Schedule',
        days: 'Flexible (Online or Offline)',
        timing: 'Scheduled with Your Mentor',
        hoursPerClass: 'Custom Pace',
        hoursPerWeek: 'Tailored Weekly Slots',
        numClasses: 'All 10 Modules',
        totalHours: 'Full Course',
        duration: 'Flexible',
        fee: '₹50,000',
      },
    ],
    outcomes: [
      'Complete 10-module mastery covering Equity, Price Action, SMC, ICT, Liquidity & Derivatives',
      'Direct personalized chart reviews, trade journal audits, and strategy customization',
      'Flexible session timings ideal for working professionals or dedicated full-time learners',
      'Includes 5 years mentor support after completing the program',
    ],
    syllabus: [
      {
        module: 'Modules 1–5: Foundations, Price Action & Liquidity',
        topics: [
          'Stock Market Structure, Fundamental/Technical/Sentiment Analysis',
          'Candlesticks, Chart Patterns, Price Action, SMC & ICT',
          'Institutional Liquidity Mapping & Execution',
        ],
      },
      {
        module: 'Modules 6–10: Advanced Concepts, F&O & Execution',
        topics: [
          'Futures & Options, Hedging & Defined-Risk Strategies',
          'Psychology, Risk Management & Swing Trading Playbooks',
          'Indian Trading Taxation & Accurate ROI Tracking',
        ],
      },
    ],
  },
];
