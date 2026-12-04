export const ALGO_BRAND = {
  company: 'StarchainLab',
  logo: '/img/starchain-logo.webp',
  phone: '+91 91043 79253',
  phoneRaw: '+919104379253',
  phoneAlt: '+91 77729 61169',
  phoneAltRaw: '+917772961169',
  email: 'hello@starchainlab.com',
  location: 'Bhopal · Pan-India · Global',
  monkeyImg: '/algo-assets/zen-monkey.jpg',
};

export const ALGO_HERO_CARDS = [
  {
    title: 'Custom Market Bots',
    sub: 'Nifty, Equity, Crypto & Forex algos!',
    img: '/algo-assets/card-1.svg',
    tint: 'cool',
  },
  {
    title: 'Multi-Broker Execution',
    sub: 'Zerodha, Dhan, Angel One & Binance!',
    img: '/algo-assets/card-2.svg',
    tint: 'warm',
  },
  {
    title: 'White-Label Algo SaaS',
    sub: 'Launch your own branded algo platform!',
    img: '/algo-assets/card-3.jpg',
    tint: 'blush',
  },
];

export const ALGO_BROKERS = [
  'Zerodha Kite',
  'Dhan HQ',
  'Angel One SmartAPI',
  'Fyers API',
  'Upstox',
  'Binance',
  'Delta Exchange',
  'TradingView Webhooks',
  'NSE · BSE · MCX · Nasdaq',
];

export const ALGO_FEATURES = [
  {
    num: '01',
    title: 'No-Code & Python Strategy Builder',
    desc: 'Build multi-leg options, price-action breakouts, or custom Python quant models with built-in indicators and trailing stop-loss.',
  },
  {
    num: '02',
    title: 'Sub-Second Broker Execution',
    desc: 'Ultra-low-latency WebSocket order routing across Indian F&O brokers and global crypto/equity exchanges with auto-retry.',
  },
  {
    num: '03',
    title: 'Backtesting & Paper Trading',
    desc: 'Test any strategy across 5+ years of historical tick/OHLC data and run live paper simulations before risking real capital.',
  },
  {
    num: '04',
    title: 'Risk Guardrails & Kill Switch',
    desc: 'Global max daily loss limits, max profit lock, per-lot position sizing, and 1-click emergency square-off from mobile.',
  },
  {
    num: '05',
    title: 'Multi-Account Copy Trading',
    desc: 'Mirror master strategy signals across 10 or 500+ client accounts simultaneously with custom capital multipliers.',
  },
  {
    num: '06',
    title: 'Strategy Marketplace Ready',
    desc: 'Launch your own branded Algo SaaS platform where creators list strategies, subscribers connect brokers, and you earn recurring fees.',
  },
];

export const ALGO_EXECUTION_TABS = [
  {
    label: 'Options & Price Action',
    headline: 'Automated Nifty / BankNifty Straddles & Breakout Bots',
    desc: 'Define entry time, ATM/OTM strike selection, SL-M legs, re-entry logic, and MTM trailing — running 100% hands-free.',
    logs: [
      ['09:20:01.142', 'NIFTY 24800 CE SHORT', 'FILLED @ ₹142.50', 'ok'],
      ['09:20:01.189', 'NIFTY 24800 PE SHORT', 'FILLED @ ₹138.10', 'ok'],
      ['11:45:12.034', 'MTM TRAIL LOCKED', '+₹14,250 · SL MOVED TO COST', 'info'],
    ],
  },
  {
    label: 'TradingView Webhooks',
    headline: 'Instant PineScript Alert-to-Order Execution',
    desc: 'Fire TradingView alerts directly to your private StarchainLab engine and execute across Zerodha, Dhan, or Binance in milliseconds.',
    logs: [
      ['10:05:00.091', 'TV WEBHOOK RECEIVED', 'BANKNIFTY 5M LONG SIGNAL', 'info'],
      ['10:05:00.215', 'DHAN API ORDER #8821', 'BUY 300 QTY · EXECUTED', 'ok'],
      ['10:32:44.510', 'TARGET 1 BOOKED', '+₹21,600 REALIZED', 'ok'],
    ],
  },
  {
    label: 'Crypto & Quant Python',
    headline: '24/7 Funding-Rate, Grid & Momentum Bots',
    desc: 'Deploy containerized Python quant workers with CCXT/WebSocket feeds, dynamic leverage caps, and Telegram/WhatsApp alerts.',
    logs: [
      ['02:14:09.402', 'BTCUSDT PERP · GRID', 'LIMIT FILL @ $96,420', 'ok'],
      ['02:14:09.618', 'HEDGE LEG SYNC', 'DELTA NEUTRAL VERIFIED', 'info'],
      ['04:00:00.012', 'FUNDING HARVESTED', '+0.032% CREDITED', 'ok'],
    ],
  },
];

export const ALGO_STEPS = [
  {
    n: '01',
    title: 'Connect Your Broker API',
    desc: 'Link Zerodha, Dhan, Angel One, Fyers, or Binance securely via OAuth / encrypted API keys.',
  },
  {
    n: '02',
    title: 'Configure or Upload Strategy',
    desc: 'Pick a ready-made price-action template, connect TradingView alerts, or deploy custom Python logic.',
  },
  {
    n: '03',
    title: 'Paper Test & Go Live',
    desc: 'Validate win-rate & drawdown in paper mode, set your daily MTM stop-loss, and automate execution.',
  },
];

export const ALGO_TIERS = [
  {
    tag: 'CUSTOM BOT BUILD',
    name: 'Personal / Desk Algo',
    desc: 'Your proprietary strategy coded in Python/Node with backtesting, broker API integration & Telegram/WhatsApp alerts.',
    cta: 'Build My Strategy Bot',
    hot: false,
  },
  {
    tag: 'MOST POPULAR · SAAS PLATFORM',
    name: 'Branded Algo SaaS',
    desc: 'Launch your own AlgoRupiya-style multi-user platform with broker connects, marketplace, subscriptions & admin panel.',
    cta: 'Launch Algo Platform',
    hot: true,
  },
  {
    tag: 'ENTERPRISE QUANT',
    name: 'Copy-Trade & Prop Desk',
    desc: 'Ultra-low-latency multi-account execution engine for PMS, prop desks, and research analysts with 100% source ownership.',
    cta: 'Book Architecture Call',
    hot: false,
  },
];

export const ALGO_FAQS = [
  {
    q: 'Can you build a full Algo-Trading SaaS platform like AlgoRupiya / AlgoTest?',
    a: 'Yes! StarchainLab engineers complete multi-tenant algo platforms in-house — with multi-broker OAuth, strategy builder, backtesting, paper trading, subscription billing, and strategy marketplace.',
  },
  {
    q: 'Which Indian & global brokers are supported?',
    a: 'We integrate Zerodha Kite, Dhan, Angel One SmartAPI, Fyers, Upstox, Shoonya, AliceBlue, Interactive Brokers, Binance, and Delta Exchange.',
  },
  {
    q: 'Do I get 100% ownership of my strategy code?',
    a: 'Yes. Whether we build a private Python bot or a full commercial Algo SaaS, you get 100% source-code ownership deployed on your own cloud.',
  },
];
