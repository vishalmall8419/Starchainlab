export const ALGO_BOT_ASSETS = {
  eyebrowIcon: '/algo-bots-assets/bots-01-c84240fbeb.png',
  heroBg: '/algo-bots-assets/bots-14-5efa6e4238.jpg',
  heroReviewShape: '/algo-bots-assets/bots-15-241ffffba0.png',
  heroStarShape: '/algo-bots-assets/bots-16-01b67b886b.png',
  aboutIcon1: '/algo-bots-assets/bots-17-6353d96c68.png',
  aboutIcon2: '/algo-bots-assets/bots-18-6bd58319a8.png',
  whoImg: '/algo-bots-assets/bots-19-3eaeb4ff5f.png',
  whoIcon1: '/algo-bots-assets/bots-20-584afcbd29.png',
  whoIcon2: '/algo-bots-assets/bots-21-bdc9778919.png',
  svcIcon1: '/algo-bots-assets/bots-22-1f1a22725d.png',
  svcIcon2: '/algo-bots-assets/bots-23-15200ff3a2.png',
  svcIcon3: '/algo-bots-assets/bots-24-92854a65c6.png',
  testimonialBg: '/algo-bots-assets/bots-25-b080a6e5a2.png',
  testimonialStars: '/algo-bots-assets/bots-03-ecea97f80b.png',
  testimonialAvatar1: '/algo-bots-assets/bots-02-5766838eeb.png',
  testimonialAvatar2: '/algo-bots-assets/bots-04-0eb1f4ec07.png',
  work1: '/algo-bots-assets/bots-26-d58231ed6f.png',
  work2: '/algo-bots-assets/bots-27-5e4ab7f0de.png',
  work3: '/algo-bots-assets/bots-28-8477afd3c6.png',
  work4: '/algo-bots-assets/bots-29-76d6b81a18.png',
  work5: '/algo-bots-assets/bots-30-7ac0f60e09.png',
  processBadge1: '/algo-bots-assets/bots-31-4b2b7818dd.png',
  processBadge2: '/algo-bots-assets/bots-32-1288b5b78d.png',
  processBadge3: '/algo-bots-assets/bots-33-00985d14da.png',
  ctaBg: '/algo-bots-assets/bots-34-5cca927859.png',
  blog1: '/algo-bots-assets/bots-10-0b68e4f23c.jpg',
  blog2: '/algo-bots-assets/bots-11-65e46ca794.jpg',
  blog3: '/algo-bots-assets/bots-12-df3caf0ddd.jpg',
  footerBg: '/algo-bots-assets/bots-35-30ee6aa95c.png',
};

export const ALGO_BRAND = {
  company: 'StarchainLab',
  logo: '/img/starchain-logo.webp',
  phone: '+91 91043 79253',
  phoneHref: 'tel:+919104379253',
  email: 'hello@starchainlab.com',
  address: 'Bhopal, Madhya Pradesh · India',
};

export const ALGO_NAV_ITEMS = [
  {
    label: 'Home',
    href: '#parallax',
    sub: [
      { label: 'Algo-Bot Overview', href: '#parallax' },
      { label: 'Core Engine', href: '#about' },
    ],
  },
  { label: 'About', href: '#about' },
  {
    label: 'Services',
    href: '#services',
    sub: [
      { label: 'Bot Capabilities', href: '#services' },
      { label: 'Work Showcase', href: '#services-area2' },
    ],
  },
  {
    label: 'Pages',
    href: '#process',
    sub: [
      { label: 'Work Showcase', href: '#services-area2' },
      { label: 'Work Process', href: '#process' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  { label: 'Insights', href: '#blog' },
  { label: 'Contact', href: '#cta' },
];

export const ALGO_HERO = {
  badge: 'More than 1k Strategies Automated',
  title: 'Your Algo-Bot Partner for the Future of Trading',
  desc: 'StarchainLab builds intelligent trading bots that automate execution, manage risk, and trade like your sharpest quant desk — only faster.',
  ctaLabel: 'Book A Call',
  ratingScore: '4.9/',
  ratingSub: '100+ 5star',
};

export const ALGO_ABOUT = {
  eyebrow: 'About Us',
  title: 'Powering Possibilities with Algo-Bots',
  ctaLabel: 'Read More',
  lead: 'At StarchainLab, we are a',
  leadAccent: 'team of quant engineers,',
  leadTail: 'developers, and strategists dedicated to transforming trading desks through automated algorithmic execution.',
  sub: 'Our engineering team blends low-latency architecture with disciplined risk controls to build tailored trading bots that remove emotion, optimize fills, and unlock 24/7 market coverage.',
  stats: [
    { icon: ALGO_BOT_ASSETS.aboutIcon1, value: '50k+', label: 'Automated Orders / Day' },
    { icon: ALGO_BOT_ASSETS.aboutIcon2, value: '20k+', label: 'Backtested Strategies' },
  ],
};

export const ALGO_WHO_WE_ARE = {
  eyebrow: 'Who We Are',
  title: 'Algo-Powered Automation for Modern Trading Desks',
  pillars: [
    {
      icon: ALGO_BOT_ASSETS.whoIcon1,
      title: 'Bot Development',
      desc: 'Builds custom scalping bots, grid engines, options straddle automation, and multi-broker execution pipelines.',
    },
    {
      icon: ALGO_BOT_ASSETS.whoIcon2,
      title: 'Broker Integrations',
      desc: 'Connects your strategies cleanly with Zerodha Kite, Dhan, AngelOne, Binance, Bybit, and TradingView webhooks.',
    },
  ],
};

export const ALGO_SERVICES = {
  eyebrow: 'Capabilities',
  title: 'From Strategy to Intelligent Automation',
  ctaLabel: 'All Services',
  cards: [
    {
      title: 'Algo Strategy & Backtesting',
      desc: 'We help desks and traders turn rule-based ideas into verified, tick-tested strategies with clear drawdown and expectancy metrics.',
      icon: ALGO_BOT_ASSETS.svcIcon1,
    },
    {
      title: 'Webhook & Signal Bots',
      desc: 'Execute TradingView alerts and Telegram signals in milliseconds with automated lot sizing, stop-loss, and trailing targets.',
      icon: ALGO_BOT_ASSETS.svcIcon2,
    },
    {
      title: 'Risk & Portfolio Guards',
      desc: 'Protect capital in real time with max daily loss cutoffs, slippage filters, and instant kill-switch controls across every account.',
      icon: ALGO_BOT_ASSETS.svcIcon3,
    },
  ],
  tags: [
    'Scalping Bots',
    'Options Straddles',
    'Grid Trading',
    'Arbitrage Engines',
    'TradingView Webhooks',
    'Risk Guards',
    'Multi-Broker API',
  ],
};

export const ALGO_TESTIMONIALS = [
  {
    avatar: ALGO_BOT_ASSETS.testimonialAvatar2,
    quote:
      'StarchainLab converted our manual Nifty options playbook into an automated bot with strict daily risk limits. Execution speed and reliability transformed our desk.',
    name: 'Rohan Malhotra',
    role: 'Founder, AlphaDesk Prop',
  },
  {
    avatar: ALGO_BOT_ASSETS.testimonialAvatar1,
    quote:
      'The backtesting report and webhook architecture we received were crystal clear. Zero missed entries even during high-volatility expiry sessions.',
    name: 'Vikram Nair',
    role: 'Managing Partner, QuantBridge',
  },
  {
    avatar: ALGO_BOT_ASSETS.testimonialAvatar2,
    quote:
      'Connecting Dhan, Zerodha, and Binance into one StarchainLab control panel saved our team hours of manual monitoring every single day.',
    name: 'Ananya Verma',
    role: 'Head of Trading, NovaCap',
  },
];

export const ALGO_SHOWCASE = [
  {
    img: ALGO_BOT_ASSETS.work1,
    title: 'StarFlow Engine',
    desc: 'Sub-second TradingView webhook to multi-broker order router',
  },
  {
    img: ALGO_BOT_ASSETS.work2,
    title: 'PulseGrid Pro',
    desc: 'Automated spot & futures grid engine with volatility bands',
  },
  {
    img: ALGO_BOT_ASSETS.work3,
    title: 'OptionShield',
    desc: 'Rule-based Nifty & BankNifty straddle adjuster with MTM guard',
  },
  {
    img: ALGO_BOT_ASSETS.work4,
    title: 'ArbMatrix',
    desc: 'Cross-exchange spread scanner and hedged execution bot',
  },
  {
    img: ALGO_BOT_ASSETS.work5,
    title: 'CopySync Desk',
    desc: 'Master-to-child account trade replicator with proportional sizing',
  },
];

export const ALGO_PROCESS_STEPS = [
  {
    step: 'Step 01',
    title: 'Strategy & Risk Audit',
    desc: 'We analyze your entry rules, exit conditions, and drawdown limits to design a deterministic algo blueprint.',
  },
  {
    step: 'Step 02',
    title: 'Bot Architecture & Coding',
    desc: 'We engineer the execution engine, broker adapters, and fail-safe order state machine with clean source code.',
  },
  {
    step: 'Step 03',
    title: 'Backtest & Paper Run',
    desc: 'We validate every edge case against historical ticks and live paper feeds before real capital touches the market.',
  },
  {
    step: 'Step 04',
    title: 'Live Launch & Monitoring',
    desc: 'We deploy to your cloud server with real-time Telegram alerts, PnL dashboards, and 24/7 health checks.',
  },
];

export const ALGO_FAQS = [
  {
    num: '01',
    q: 'Which brokers and exchanges can StarchainLab bots connect to?',
    a: 'We integrate directly with Zerodha Kite, Dhan, AngelOne, Fyers, Upstox, Binance, Bybit, OKX, and custom FIX/REST/WebSocket APIs, plus TradingView webhook alerts.',
  },
  {
    num: '02',
    q: 'How long does it take to build and deploy a custom algo bot?',
    a: 'Standard webhook or rule-based bots ship in 10–14 days including paper-trading validation. Multi-strategy prop desks and copy-trading hubs typically launch in 3–5 weeks.',
  },
  {
    num: '03',
    q: 'Do I get full ownership of the bot source code and server?',
    a: 'Yes. Every StarchainLab client receives 100% source code ownership, deployment scripts, and private VPS/cloud setup so your strategies never leave your infrastructure.',
  },
  {
    num: '04',
    q: 'What risk safeguards are built into every trading bot?',
    a: 'Every bot includes max daily loss kill-switches, position caps, duplicate-order locks, slippage guards, and instant Telegram/email execution notifications.',
  },
];

export const ALGO_INSIGHTS = [
  {
    img: ALGO_BOT_ASSETS.blog1,
    date: 'DEC 2026',
    author: 'StarchainLab',
    title: 'We Build with Risk Guards, Not Just Signals',
  },
  {
    img: ALGO_BOT_ASSETS.blog2,
    date: 'DEC 2026',
    author: 'StarchainLab',
    title: 'From TradingView Alerts to Sub-Second Broker Fills',
  },
  {
    img: ALGO_BOT_ASSETS.blog3,
    date: 'DEC 2026',
    author: 'StarchainLab',
    title: 'Avoiding Slippage & API Rate Limits in Live Algo Desks',
  },
  {
    img: ALGO_BOT_ASSETS.blog1,
    date: 'DEC 2026',
    author: 'StarchainLab',
    title: 'Designing Deterministic State Machines for Options Bots',
  },
];
