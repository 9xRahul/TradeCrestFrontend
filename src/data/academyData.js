/**
 * Content for TradeTorque Trading Academy:
 * Brand story, audience tracks, differentiators, 5-stage learning journey,
 * 10 structured course modules, refund promise, Live Trading Floor, 15-min Demo,
 * reviews, and FAQs.
 */

export const academyStory = {
  stopGuessing: {
    eyebrow: 'Stop Guessing · Start Understanding',
    title: 'Every Great Building Begins With a Strong Foundation',
    paragraphs: [
      'Every remarkable achievement starts with a small step. Does your trading journey have the right foundation?',
      'At TradeTorque Academy, we help you build the knowledge, skills, and mindset needed to approach the markets with clarity, precision, and discipline. Because successful trading doesn’t begin with chasing profits — it begins with learning the fundamentals and building the right foundation.',
    ],
  },
  whyTradeTorque: {
    title: 'Why "TradeTorque"?',
    paragraphs: [
      'A disciplined trader doesn’t react to every piece of market noise — they wait for clear structure and execute with control.',
      'Most people lose money in the market because of impulse, not lack of intelligence. They chase tips, overtrade, ignore risk and make decisions out of fear or greed. TradeTorque exists to change that. We teach market knowledge together with the discipline and risk management that keep you in the game.',
    ],
  },
  liquidityPrinciple: {
    badge: 'Core Market Insight',
    title: "If You Don't Know the Liquidity, You Will Be the Liquidity",
    description:
      "Big players need someone to take the other side of their trades, and they find it where most retail traders place their stop-losses and breakout entries. If you don't understand where liquidity sits in the market, your orders become the fuel that smart money uses to enter and exit. At TradeTorque, you'll learn to read the market from their side, so you stop being the exit and start trading with clarity.",
  },
};

export const whoIsItFor = [
  {
    id: 'who-beginners',
    title: 'Complete Beginners',
    tag: 'Start from Zero',
    description:
      "You're interested in the stock market but don't know where to start, and all the market terms sound confusing. You'll learn from zero: how the market works, how to open a demat account, how to read a chart and how to take your first trade with confidence.",
    icon: 'Compass',
  },
  {
    id: 'who-traders',
    title: 'Traders Who Want to Improve',
    tag: 'Rule-Based Clarity',
    description:
      "You already trade, but your results are inconsistent or your knowledge is unstructured. You'll build a rule-based approach covering entries, exits, position sizing, a trading journal and the psychology behind repeated mistakes.",
    icon: 'TrendingUp',
  },
  {
    id: 'who-professionals',
    title: 'Working Professionals',
    tag: 'Swing & Investing',
    description:
      "You have a steady job but little time to watch the market all day. You'll learn practical swing trading and long-term investing strategies that fit around your work, helping you build a second source of income and work towards passive income over time.",
    icon: 'Briefcase',
  },
  {
    id: 'who-derivatives',
    title: 'F&O / Options Learners',
    tag: 'NISM Series VIII Guided',
    description:
      "You're curious about futures and options but know they carry risk. You'll learn how derivatives really work: option Greeks, strategies, hedging and, most importantly, how to control risk. This track is taught by an NISM Equity Derivatives certified mentor.",
    icon: 'Layers',
  },
];

export const academyPillars = [
  {
    id: 'pillar-1',
    title: 'Certified Mentor',
    description:
      'NISM Research Analyst and NISM Equity Derivatives (Series VIII) certified, with hands-on market experience (Reg. No: NISM-202500202644).',
    icon: 'Award',
  },
  {
    id: 'pillar-2',
    title: 'Process Over Predictions',
    description:
      "You learn how to think, not what to buy. We don't give stock tips or buy/sell calls.",
    icon: 'Compass',
  },
  {
    id: 'pillar-3',
    title: 'Risk First, Returns Later',
    description:
      'Every module covers capital protection, position sizing, and stop-loss discipline before strategy.',
    icon: 'ShieldCheck',
  },
  {
    id: 'pillar-4',
    title: 'Structured Learning Path',
    description:
      'You progress step by step from market fundamentals to advanced trading concepts, so nothing is skipped.',
    icon: 'BookOpen',
  },
  {
    id: 'pillar-5',
    title: 'Practical Learning',
    description:
      'Case studies, chart practice, assignments, and evaluations — real market application, not just theory.',
    icon: 'BarChart3',
  },
  {
    id: 'pillar-6',
    title: 'Zero-Risk Enrolment',
    description:
      "If the course doesn't meet your expectations during the first three classes, you get a 100% fee refund (T&C Apply).",
    icon: 'CheckCircle2',
  },
];

export const learningRoadmap = [
  {
    step: 'Step 1',
    shortLabel: 'Foundation',
    title: 'Foundation',
    detail: 'Market structure, terminology and how the system works.',
    progress: 20,
  },
  {
    step: 'Step 2',
    shortLabel: 'Analysis',
    title: 'Analysis',
    detail: 'Technical, Fundamental and Sentimental analysis.',
    progress: 40,
  },
  {
    step: 'Step 3',
    shortLabel: 'Strategy',
    title: 'Strategy',
    detail: 'Trading and investing frameworks, plus F&O for advanced learners.',
    progress: 62,
  },
  {
    step: 'Step 4',
    shortLabel: 'Risk & Psych',
    title: 'Risk & Psychology',
    detail: 'Position sizing, discipline and journaling.',
    progress: 82,
  },
  {
    step: 'Step 5',
    shortLabel: 'Independence',
    title: 'Independence',
    detail: 'You make your own informed decisions with confidence.',
    progress: 100,
  },
];

export const courseModulesList = [
  {
    number: '01',
    title: 'Introduction to the Stock Market',
    description:
      'How stock markets work, key participants, exchanges, market segments and essential terms, giving you a solid foundation to build on.',
  },
  {
    number: '02',
    title: 'Types of Analysis: Fundamental, Technical & Sentiment',
    description:
      "How to evaluate a company's financial strength, read price behaviour on charts and gauge overall market sentiment, so you can make well-rounded decisions.",
  },
  {
    number: '03',
    title: 'Candlestick Patterns & Chart Patterns',
    description:
      'How to identify and read the key candlestick formations and chart patterns that signal potential trend continuations and reversals.',
  },
  {
    number: '04',
    title: 'Trading Style: Price Action, SMC & ICT',
    description:
      'A structured trading approach built from three widely followed methods: Price Action, Smart Money Concepts (SMC) and ICT — brought together into one clear, practical framework.',
  },
  {
    number: '05',
    title: 'Liquidity',
    description:
      'How liquidity drives price movement, where it builds up in the market and how institutional activity shapes market structure.',
  },
  {
    number: '06',
    title: 'Advanced Concepts',
    description:
      'Deeper market concepts that sharpen your analysis and build cleanly on what you learned in the earlier modules.',
  },
  {
    number: '07',
    title: 'Derivatives: Futures & Options',
    description:
      'The mechanics of futures and options, including contract structure, pricing basics and how to use them for trading and hedging.',
  },
  {
    number: '08',
    title: 'Psychology & Risk Management',
    description:
      'How to manage emotions, stay disciplined, size positions correctly and protect your capital — the skills that sustain a trader over the long term.',
  },
  {
    number: '09',
    title: 'Swing Trading Strategies',
    description:
      'Practical strategies for catching medium-term price moves over several days to weeks, with clear rules for entering and exiting trades.',
  },
  {
    number: '10',
    title: 'Taxes & ROI Calculation',
    description:
      'How trading income is taxed in India, how to stay compliant and how to measure your returns accurately.',
  },
];

export const refundPromise = {
  eyebrow: 'Zero-Risk Enrolment',
  title: 'Our Promise: 100% Fee Refund',
  description:
    "We're confident in what we teach. If you feel it didn't deliver value, we'll refund 100% of your course fee. No awkward conversations.*",
  ctaLabel: 'See Detailed Refund Policy',
};

export const liveTradingFloor = {
  badge: 'Launching Soon!',
  title: 'Live Trading Floor',
  description:
    "A shared workspace for active traders. If you already trade, you're welcome to trade live alongside fellow traders at TradeTorque. Trading in a community lets you exchange ideas, learn from different perspectives and grow together.",
  highlights: [
    { label: 'Schedule', value: 'Tuesdays and Thursdays, 9:00 AM to 3:30 PM' },
    { label: 'Seats', value: 'Limited, so please reserve yours at least one day in advance.' },
    { label: 'Access', value: 'Free for the first two weeks, then available through a subscription.' },
  ],
};

export const demoClassInfo = {
  eyebrow: 'Free 15-Minute Session',
  title: 'Book Your Free 15-Minute Demo Class',
  description:
    "Not sure if trading is right for you? Schedule a TradeTorque mentor for a free, no-pressure 15-minute session. You'll see how price really moves, how we build a trader's mindset, and what your learning path could look like. Pick a time that suits you, and take the first step toward unlocking yourself.",
  slots: [
    'Weekday Evening (7:30 PM – 9:00 PM IST)',
    'Weekday Morning (10:30 AM – 12:30 PM IST)',
    'Weekend Slot (Sat/Sun 10:00 AM – 1:00 PM IST)',
  ],
};

export const campusHighlights = [
  {
    title: 'Online Mon, Wed, Fri Batches',
    description:
      'Live online sessions from 9:30 PM to 10:30 PM (1 hr/class, 3 hrs/week) — Essential (24 classes) and Pro (30 classes).',
  },
  {
    title: 'Offline Weekday & Weekend Batches',
    description:
      'Coming soon: Weekday (Mon, Wed, Fri · 11:00 AM–1:00 PM, 2 hrs/class) and Weekend (Sat, Sun · 10:00 AM–1:00 PM, 3 hrs/class).',
  },
  {
    title: 'One-to-One Mentorship',
    description:
      'Personalized full-course 1-on-1 training with our NISM Certified Mentor tailored completely to your pace and schedule.',
  },
  {
    title: '5 Years Mentor Support',
    description:
      'Long-term post-course mentorship across all online, offline, and 1-on-1 programs so you never trade alone.',
  },
];

export const studentReviews = [
  {
    id: 'review-1',
    name: 'Arjun Nair',
    course: 'Essential · Online Batch',
    rating: 5,
    comment:
      'The 9:30 PM Mon, Wed, Fri online batch fit effortlessly after my office hours. Learning liquidity concepts and clean price action gave me total clarity.',
  },
  {
    id: 'review-2',
    name: 'Meera Krishnan',
    course: 'Pro · Online Batch',
    rating: 5,
    comment:
      'Option Greeks and Open Interest always felt confusing until this 2.5-month (30-hour) course. Having 5 years of mentor support gives me confidence even after classes end.',
  },
  {
    id: 'review-3',
    name: 'Fasil Rahman',
    course: 'Essential · Online Batch',
    rating: 5,
    comment:
      'No false hype or tip selling—just structured chart reading, SMC & ICT market logic, risk-to-reward math, and real feedback during live sessions.',
  },
  {
    id: 'review-4',
    name: 'Sneha Thomas',
    course: 'Pro · Online Batch',
    rating: 4,
    comment:
      'Great progression from market fundamentals to equity swing setups and F&O hedging. The mentor Q&A and structured schedule made learning consistent and practical.',
  },
];

export const faqItems = [
  {
    id: 'faq-1',
    question: 'Who is this course for?',
    answer:
      "It's for anyone who wants to understand the stock market, whether you're a complete beginner or a self-taught trader who wants a structured approach.",
  },
  {
    id: 'faq-2',
    question: 'Will I become successful in trading after this course?',
    answer:
      'Trading success depends on your own practice, discipline and decisions, and since trading always carries a risk of loss, no course can guarantee profits. We give you a strong foundation in markets and risk management, and we help you become an independent trader who can make your own informed decisions.',
  },
  {
    id: 'faq-3',
    question: 'What qualifications do I need to enroll in this course?',
    answer:
      "You don't need a finance or commerce background, and you don't need any prior trading experience. We start from the fundamentals. All you need is basic maths, a willingness to learn and the discipline to practise.",
  },
  {
    id: 'faq-4',
    question: 'Do you give stock tips, buy/sell calls or investment advice?',
    answer:
      "No. We are purely an educational academy. We don't give tips, recommendations or portfolio advice, and we don't manage money.",
  },
  {
    id: 'faq-5',
    question: 'Are you SEBI-registered?',
    answer:
      'We are not a SEBI-registered investment adviser or research analyst, because we only provide education. Please consult a SEBI-registered professional for personal investment advice.',
  },
  {
    id: 'faq-6',
    question: 'What topics does the course cover?',
    answer:
      'The course takes you step by step from stock market fundamentals and chart reading to technical analysis, risk management and trading psychology. It also brings in the core concepts of Smart Money Concepts (SMC) and ICT, built into our own structured trading framework so you can apply them with clarity and discipline.',
  },
  {
    id: 'faq-7',
    question: 'Is the course online or offline? How long does it take?',
    answer: `We offer both online and offline batches, so you can choose what fits your schedule.

Online (weekday batches, Mon, Wed and Fri, 9:30 PM to 10:30 PM)
• Fundamentals & Equity: 2 months
• Fundamentals, Equity & Derivatives: 2.5 months

Offline weekday batches (Mon, Wed and Fri, 11:00 AM to 1:00 PM)
• Fundamentals & Equity: 1 month
• Fundamentals, Equity & Derivatives: 1.5 months

Offline weekend batches (Sat and Sun, 10:00 AM to 1:00 PM)
• Fundamentals & Equity: 1 month
• Fundamentals, Equity & Derivatives: 1.5 months`,
  },
  {
    id: 'faq-8',
    question: 'How much capital do I need to start trading?',
    answer:
      "You don't need a large amount to begin. We recommend starting with a small amount, such as ₹1,000 to ₹2,000, for your first month, so you can gain real market experience with limited risk. As your skills, consistency and confidence grow, you can increase your capital gradually. Always trade only with money you can afford to lose.",
  },
  {
    id: 'faq-9',
    question: 'Will I get a certificate?',
    answer:
      'Yes. A certificate shows that you completed the course. It is not a licence or a regulatory qualification.',
  },
  {
    id: 'faq-10',
    question: 'Is there support after the course?',
    answer:
      'Yes. Every student gets 5 years of support after completing the course. Everyone learns at their own pace, so this extended support means you can keep clearing doubts, refining your skills and getting guidance from our mentors for as long as you need it.',
  },
  {
    id: 'faq-11',
    question: 'What is the fee and refund policy?',
    answer:
      "We offer a 100% refund of the course fee if you decide the course isn't right for you within the first three classes, and you don't need to give a reason. Your request must reach us by 11:59 PM (IST) on the day your batch's third class is held. Send it by email or WhatsApp with your name, registered contact details, batch name and payment reference. Approved refunds are processed within 7 working days to your original payment method. For full terms and conditions, please read our ",
    hasRefundPolicyLink: true,
  },
];
