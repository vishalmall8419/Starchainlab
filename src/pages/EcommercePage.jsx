import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import '../styles/ecommerce-page.css';

gsap.registerPlugin(ScrollTrigger, SplitText);

const CLIENTS = [
  {
    num: '01',
    name: 'Velora D2C',
    stat: '+38% CHECKOUT CONVERSION',
    variant: 'bold',
    altName: 'Brightpath',
    altStat: '1.1S MEDIAN STOREFRONT LCP',
    altVariant: 'bold',
  },
  {
    num: '02',
    name: 'Kinetix Mart',
    stat: '99.98% FLASH-SALE UPTIME',
    variant: 'spaced',
    altName: 'MONOLITH',
    altStat: '48K+ DAILY ORDERS',
    altVariant: 'spaced',
  },
  {
    num: '03',
    name: 'Aurelia',
    stat: '3.2X FASTER MOBILE CART',
    variant: 'italic',
    altName: 'Pulse',
    altStat: '+44% REPEAT BUYERS',
    altVariant: 'italic',
  },
  {
    num: '04',
    name: 'Zentro',
    stat: '48K+ DAILY ORDERS',
    variant: 'condensed',
    altName: 'Vantage',
    altStat: 'ZERO INVENTORY DRIFT',
    altVariant: 'italic',
  },
  {
    num: '05',
    name: 'KITEWIRE',
    stat: '0.4% FAILED UPI CHECKOUTS',
    variant: 'spaced',
    altName: 'CAREHUB',
    altStat: '99.95% CHECKOUT SLA',
    altVariant: 'spaced',
  },
  {
    num: '06',
    name: 'WAYFARE',
    stat: '3.4X ROAS ATTRIBUTION',
    variant: 'wide',
    altName: 'Northpine',
    altStat: '+41% AOV LIFT',
    altVariant: 'bold',
  },
  {
    num: '07',
    name: 'OAKLINE',
    stat: '+22% REPEAT ORDERS',
    variant: 'wide',
    altName: 'Halcyon',
    altStat: '1.2S GLOBAL EDGE TTFB',
    altVariant: 'bold',
  },
  {
    num: '08',
    name: 'Ledgerly',
    stat: 'ZERO RECONCILIATION LAG',
    variant: 'bold',
    altName: 'Stockroom',
    altStat: '14 WAREHOUSES SYNCED',
    altVariant: 'bold',
  },
];

const SERVICES = [
  {
    num: '01',
    title: 'Custom Storefronts',
    layer: '01 · STOREFRONT LAYER',
    desc: 'Fast, bespoke React & Next.js e-commerce storefronts built from scratch — zero template bloat, instant search, and mobile-first product discovery.',
    metric: '12 ms',
    metricLabel: 'MEDIAN SERVER RESPONSE',
    stack: ['[ NEXT.JS ]', '[ REACT ]', '[ TYPESCRIPT ]', '[ EDGE CDN ]'],
  },
  {
    num: '02',
    title: 'Mobile Shopping Apps',
    layer: '02 · NATIVE COMMERCE',
    desc: 'Native-feel iOS and Android shopping apps synced in real time with your web catalog, push notifications, wishlist, and one-tap UPI checkout.',
    metric: '4.8★',
    metricLabel: 'AVERAGE STORE RATING',
    stack: ['[ REACT NATIVE ]', '[ SWIFT ]', '[ KOTLIN ]', '[ FIREBASE ]'],
  },
  {
    num: '03',
    title: 'Multi-Vendor Marketplaces',
    layer: '03 · MARKETPLACE ENGINE',
    desc: 'Complete seller onboarding, vendor portals, automated split commissions, dispute workflows, and unified customer carts across hundreds of sellers.',
    metric: '10K+',
    metricLabel: 'CONCURRENT VENDORS',
    stack: ['[ NODE.JS ]', '[ POSTGRESQL ]', '[ REDIS ]', '[ STRIPE CONNECT ]'],
  },
  {
    num: '04',
    title: 'Checkout & Payments',
    layer: '04 · PAYMENTS LAYER',
    desc: 'Razorpay, Stripe, PhonePe, UPI autopay, COD verification, and multi-currency wallets engineered for maximum checkout completion.',
    metric: '+31%',
    metricLabel: 'CHECKOUT LIFT AFTER REDESIGN',
    stack: ['[ RAZORPAY ]', '[ STRIPE ]', '[ UPI INTENT ]', '[ WEBHOOKS ]'],
  },
  {
    num: '05',
    title: 'ERP & Inventory Sync',
    layer: '05 · OPERATIONS LAYER',
    desc: 'Real-time warehouse stock locking, POS integration, automated GST invoicing, and Shiprocket/Delhivery shipping label generation.',
    metric: '99.98%',
    metricLabel: 'STOCK ACCURACY ACROSS BRANCHES',
    stack: ['[ GRAPHQL ]', '[ ELASTICSEARCH ]', '[ DOCKER ]', '[ AWS ]'],
  },
  {
    num: '06',
    title: 'Dedicated Commerce Squad',
    layer: '06 · EMBEDDED TEAM',
    desc: 'Senior full-stack commerce engineers, a conversion UX designer, and a product lead joining your roadmap with weekly production releases.',
    metric: '2 wk',
    metricLabel: 'TO FIRST LIVE RELEASE',
    stack: ['[ CI/CD ]', '[ FIGMA ]', '[ WEEKLY SPRINTS ]', '[ 100% IP ]'],
  },
];

const WORK_CASES = [
  {
    num: '01',
    name: 'WAYFARE STORE',
    tag: 'D2C · HEADLESS WEB',
    title: 'A custom booking & travel gear storefront that lifts conversions 38%.',
    metric: '+38%',
    metricNote: 'CHECKOUT CONVERSION',
    img: '/ec-assets/images/f1K8uX0R20TR08SVHFRVMcUYynQ.webp',
  },
  {
    num: '02',
    name: 'PULSE MARKET',
    tag: 'MULTI-VENDOR · APP',
    title: 'Real-time flash-sale marketplace handling 50,000+ concurrent shoppers.',
    metric: '99.98%',
    metricNote: 'PEAK SALE UPTIME',
    img: '/ec-assets/images/tFksPGLA6Z6dGlupDc0DuRBxG8.webp',
  },
  {
    num: '03',
    name: 'LEDGERLY B2B',
    tag: 'WHOLESALE · ERP SYNC',
    title: 'B2B wholesale ordering portal with tiered GST pricing and net-30 billing.',
    metric: '3.2x',
    metricNote: 'FASTER REORDERS',
    img: '/ec-assets/images/ttEI0xj8oO9R62yUVgqNYC5iI.webp',
  },
  {
    num: '04',
    name: 'CAREHUB PHARMA',
    tag: 'SUBSCRIPTION · MOBILE',
    title: 'Refill-automated health commerce app with prescription verification.',
    metric: '+44%',
    metricNote: 'SUBSCRIPTION RETENTION',
    img: '/ec-assets/images/r5DWwmgFNES10VnTX6UQQJmYXI4.webp',
  },
  {
    num: '05',
    name: 'STOCKROOM POS',
    tag: 'OMNICHANNEL · INVENTORY',
    title: 'Unified online storefront + multi-warehouse POS inventory sync engine.',
    metric: '12 ms',
    metricNote: 'STOCK LOOKUP LATENCY',
    img: '/ec-assets/images/BoGoAYgmf8bUZ7Zolz2V2As4eo.webp',
  },
  {
    num: '06',
    name: 'NORTHPINE',
    tag: 'FASHION · D2C',
    title: 'Editorial apparel storefront with size intelligence and instant UPI.',
    metric: '1.1s',
    metricNote: 'MEDIAN PAGE LOAD',
    img: '/ec-assets/images/9DDp7JI38TEcKgViPAxfTjU.webp',
  },
];

const PROCESS_STAGES = [
  {
    num: '01',
    title: 'Discover',
    weeks: 'WEEK 1–2',
    tickets: [
      { id: 'DI-11', text: 'Catalog, SKU & checkout funnel audit' },
      { id: 'DI-14', text: 'Payment gateway & shipping API mapping' },
    ],
  },
  {
    num: '02',
    title: 'Design',
    weeks: 'WEEK 2–3',
    tickets: [
      { id: 'DE-21', text: 'High-converting PDP, cart drawer & mobile UI' },
      { id: 'DE-24', text: 'Interactive Figma prototype & design system' },
    ],
  },
  {
    num: '03',
    title: 'Build',
    weeks: 'WEEK 3–7',
    tickets: [
      { id: 'BU-31', text: 'Storefront, admin panel & vendor payouts' },
      { id: 'BU-36', text: 'Razorpay/Stripe/UPI + Shiprocket integration' },
    ],
  },
  {
    num: '04',
    title: 'Ship',
    weeks: 'WEEK 8',
    tickets: [
      { id: 'SH-41', text: 'Load testing, SEO schema & zero-downtime launch' },
      { id: 'SH-44', text: '100% source code & cloud handover' },
    ],
  },
];

const TECH_STACK = [
  { name: 'Next.js 15', cat: 'WEB', group: 'web' },
  { name: 'React 19', cat: 'WEB', group: 'web' },
  { name: 'TypeScript', cat: 'WEB', group: 'web' },
  { name: 'Shopify Plus', cat: 'WEB', group: 'web' },
  { name: 'MedusaJS', cat: 'WEB', group: 'web' },
  { name: 'Algolia / Typesense', cat: 'WEB', group: 'web' },
  { name: 'GraphQL', cat: 'WEB', group: 'web' },
  { name: 'React Native', cat: 'MOBILE', group: 'mobile' },
  { name: 'Swift / iOS', cat: 'MOBILE', group: 'mobile' },
  { name: 'Kotlin / Android', cat: 'MOBILE', group: 'mobile' },
  { name: 'Expo EAS', cat: 'MOBILE', group: 'mobile' },
  { name: 'AI Recommendations', cat: 'AI', group: 'ai' },
  { name: 'Smart Search NLP', cat: 'AI', group: 'ai' },
  { name: 'Support Copilots', cat: 'AI', group: 'ai' },
  { name: 'Dynamic Pricing', cat: 'AI', group: 'ai' },
  { name: 'Fraud Scoring', cat: 'AI', group: 'ai' },
  { name: 'AWS / CloudFront', cat: 'CLOUD', group: 'cloud' },
  { name: 'PostgreSQL', cat: 'CLOUD', group: 'cloud' },
  { name: 'Redis Cache', cat: 'CLOUD', group: 'cloud' },
  { name: 'Docker / K8s', cat: 'CLOUD', group: 'cloud' },
  { name: 'Razorpay / Stripe', cat: 'CLOUD', group: 'cloud' },
  { name: 'Shiprocket API', cat: 'CLOUD', group: 'cloud' },
  { name: 'Cloudflare WAF', cat: 'CLOUD', group: 'cloud' },
  { name: 'GitHub Actions', cat: 'CLOUD', group: 'cloud' },
];

const TEAM = [
  {
    num: '01 / 04',
    name: 'Aarav Verma',
    role: 'Principal Commerce Architect',
    bio: 'Led 40+ high-volume D2C & multi-vendor builds with sub-50ms edge caching.',
    img: '/ec-assets/images/1hd9mZSCt8nMOoNQxRZ32V74pU.webp',
  },
  {
    num: '02 / 04',
    name: 'Rhea Kapoor',
    role: 'Head of Storefront UX',
    bio: 'Designs mobile-first product pages and frictionless one-tap checkout flows.',
    img: '/ec-assets/images/PlQE3coLvBDlxw6eUIqFHwAQWCE.webp',
  },
  {
    num: '03 / 04',
    name: 'Kabir Nair',
    role: 'Payments & ERP Lead',
    bio: 'Specializes in UPI, Razorpay, Stripe Connect, GST invoicing & warehouse sync.',
    img: '/ec-assets/images/9h7vRNPobjy0pZx5sQGYnIawg.webp',
  },
  {
    num: '04 / 04',
    name: 'Meera Joshi',
    role: 'Mobile & Cloud Lead',
    bio: 'Ships 99.98% uptime cloud infrastructure and native iOS/Android shopping apps.',
    img: '/ec-assets/images/skf72xE7d0KQfEswCl1nMD4g7A.webp',
  },
];

const REVIEWS = [
  {
    key: 'velora',
    file: 'reviews/velora-d2c.md',
    pr: '#480',
    client: 'Velora D2C',
    scope: 'Custom Headless Storefront + UPI Checkout',
    status: '38% conversion lift in 90 days',
    quote: 'StarchainLab rebuilt our entire D2C storefront from scratch. Checkout drop-offs fell immediately and we own 100% of the codebase.',
    author: 'Rohan Malhotra, Founder at Velora D2C',
  },
  {
    key: 'pulse',
    file: 'reviews/pulse-market.md',
    pr: '#492',
    client: 'Kinetix Mart',
    scope: 'Multi-Vendor Marketplace + Split Payouts',
    status: '50K+ flash-sale shoppers · 0 downtime',
    quote: 'During our biggest Diwali flash sale, their Redis cart locking and edge caching held up with zero lag and instant vendor settlements.',
    author: 'Neha Sharma, COO at Kinetix Mart',
  },
  {
    key: 'ledgerly',
    file: 'reviews/stockroom-b2b.md',
    pr: '#504',
    client: 'Stockroom B2B',
    scope: 'Wholesale Portal + ERP Inventory Sync',
    status: '3.2x faster distributor reorders',
    quote: 'Our dealers went from WhatsApp spreadsheets to self-serve bulk ordering synced live with our warehouse ERP.',
    author: 'Vikram Patel, Director at Stockroom B2B',
  },
  {
    key: 'carehub',
    file: 'reviews/carehub-app.md',
    pr: '#518',
    client: 'Carehub Pharma',
    scope: 'Web + iOS/Android Subscription Commerce',
    status: '+44% repeat subscription retention',
    quote: 'Weekly staging builds meant we tested every checkout flow on real devices before launch. Best engineering team we have worked with.',
    author: 'Dr. Ananya Rao, CEO at Carehub',
  },
  {
    key: 'northpine',
    file: 'reviews/northpine-wear.md',
    pr: '#531',
    client: 'Northpine Wear',
    scope: 'Custom Storefront + Shiprocket Automation',
    status: '1.1s LCP · 100% IP owned',
    quote: 'Moving off rigid SaaS plugins saved us lakhs in monthly fees and gave us total freedom over our brand experience.',
    author: 'Siddharth Roy, Co-Founder at Northpine',
  },
];

const FAQS = [
  {
    q: 'Do we get 100% ownership of the e-commerce source code?',
    a: 'Yes. Every repository, database schema, admin dashboard, and mobile app build is transferred to your GitHub and cloud account with zero vendor lock-in.',
  },
  {
    q: 'How fast can StarchainLab launch our online store?',
    a: 'Custom D2C storefronts launch in 3–5 weeks; full multi-vendor marketplaces with mobile apps and ERP sync typically ship in 6–8 weeks with weekly staging demos.',
  },
  {
    q: 'Which payment gateways and shipping partners do you integrate?',
    a: 'We integrate Razorpay, Stripe, Cashfree, PhonePe/UPI Intent, PayPal, and COD verification alongside Shiprocket, Delhivery, BlueDart, and custom courier APIs.',
  },
  {
    q: 'Can you migrate our existing Shopify or WooCommerce store without losing SEO?',
    a: 'Yes. We preserve all product URLs, 301 redirects, meta tags, customer accounts, and order history while upgrading your speed and UX.',
  },
  {
    q: 'Do you build multi-vendor marketplaces like Amazon or Flipkart?',
    a: 'Yes. We build dedicated vendor dashboards, KYC onboarding, automated commission splits, wallet payouts, and unified multi-seller checkouts.',
  },
  {
    q: 'Can you also build Android & iOS shopping apps synced with the website?',
    a: 'Yes. Both apps share the same real-time catalog, inventory, cart, and order tracking backend so you manage everything from one admin panel.',
  },
  {
    q: 'How is pricing structured?',
    a: 'Fixed-scope milestones agreed after our discovery call — zero surprise invoices. You approve each milestone on staging before moving forward.',
  },
  {
    q: 'Do you provide post-launch support and growth marketing?',
    a: 'Yes. We offer 24/7 uptime monitoring, feature retainers, and full-funnel performance marketing & SEO to scale your store traffic.',
  },
];

const INSIGHTS = [
  {
    tag: '01 · GUIDE',
    meta: '6 MIN READ · DEC 2026',
    title: 'How to cut mobile checkout drop-off by 38% with one-tap UPI',
    desc: 'Why multi-page checkout forms kill D2C ROAS and how we structure instant cart drawers.',
    img: '/ec-assets/images/edX3jn0b2aenyKmgrD3WDE2DZGA.webp',
  },
  {
    tag: '02 · ENGINEERING',
    meta: '8 MIN READ · NOV 2026',
    title: 'Scaling flash sales to 50K concurrent carts with Redis stock locking',
    desc: 'Preventing overselling and database deadlocks during high-traffic festive drops.',
    img: '/ec-assets/images/EvMmUu2gMJFRFYpOv1RF11XyM.webp',
  },
  {
    tag: '03 · PROCESS',
    meta: '5 MIN READ · NOV 2026',
    title: 'Custom headless commerce vs rigid SaaS plugins: total 2-year cost',
    desc: 'Breaking down transaction fees, Core Web Vitals, and full source-code IP ownership.',
    img: '/ec-assets/images/3F7uG5VdaW62lDQW5kTePqhHlU.webp',
  },
];

// Deterministic GitHub-style commit grid (26 cols x 7 rows)
const HEATMAP_CELLS = Array.from({ length: 182 }, (_, i) => {
  const v = (i * 7 + (i % 5) * 3 + Math.floor(i / 7) * 2) % 11;
  if (v >= 9) return 'l4';
  if (v >= 7) return 'l3';
  if (v >= 4) return 'l2';
  if (v >= 2) return 'l1';
  return '';
});

function CubeVisual({ draggable = false }) {
  const mountRef = useRef(null);
  const dragRef = useRef({ active: false, x: 0, y: 0, rx: 0.36, ry: -0.58 });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 420;
    const height = container.clientHeight || 340;
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 5.4);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(-4, 5, 6);
    scene.add(keyLight);

    const orangeLight = new THREE.PointLight(0xff5a1f, 12, 16);
    orangeLight.position.set(2.5, -1.8, 3.5);
    scene.add(orangeLight);

    const rimLight = new THREE.DirectionalLight(0xff8c5a, 1.8);
    rimLight.position.set(4, -3, -4);
    scene.add(rimLight);

    scene.add(new THREE.AmbientLight(0xffffff, 0.45));

    const group = new THREE.Group();
    scene.add(group);

    const geo = new RoundedBoxGeometry(0.92, 0.92, 0.92, 5, 0.12);
    const darkMat = new THREE.MeshPhysicalMaterial({
      color: 0x16161a,
      metalness: 0.45,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const orangeMat = new THREE.MeshPhysicalMaterial({
      color: 0xff5a1f,
      metalness: 0.18,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    const step = 0.51;
    const coords = [-step, step];
    coords.forEach((x, xi) => {
      coords.forEach((y, yi) => {
        coords.forEach((z, zi) => {
          const isOrange = (xi === 1 && yi === 0 && zi === 1) || (xi === 0 && yi === 1 && zi === 0);
          const mesh = new THREE.Mesh(geo, isOrange ? orangeMat : darkMat);
          mesh.position.set(x, y, z);
          group.add(mesh);
        });
      });
    });

    let rafId = 0;
    const animate = (t) => {
      rafId = requestAnimationFrame(animate);
      if (!dragRef.current.active) {
        dragRef.current.ry += 0.0045;
      }
      group.rotation.x = dragRef.current.rx + Math.sin(t * 0.0012) * 0.05;
      group.rotation.y = dragRef.current.ry;
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      darkMat.dispose();
      orangeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const onPointerDown = (e) => {
    if (!draggable) return;
    dragRef.current.active = true;
    dragRef.current.x = e.clientX;
    dragRef.current.y = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!draggable || !dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    dragRef.current.x = e.clientX;
    dragRef.current.y = e.clientY;
    dragRef.current.rx = Math.max(-1.2, Math.min(1.2, dragRef.current.rx + dy * 0.01));
    dragRef.current.ry += dx * 0.012;
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div
      className="ec-cf-cube-wrap"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <div ref={mountRef} className="ec-cf-cube-canvas" />
      <div className="ec-cf-cube-badge">
        <i />
        <span>SHIPPED TO PRODUCTION</span>
      </div>
    </div>
  );
}

function ClientCell({ client, step }) {
  const [hovered, setHovered] = useState(false);
  const activeIsAlt = step % 2 === 1;
  const activeName = activeIsAlt ? client.altName : client.name;
  const activeStat = activeIsAlt ? client.altStat : client.stat;
  const activeVariant = activeIsAlt ? client.altVariant : client.variant;

  return (
    <div
      className={`ec-cf-client${hovered ? ' is-hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="ec-cf-client-top">
        <span>{client.num}</span>
      </div>

      <div className="ec-cf-client-stage">
        {!hovered ? (
          <motion.div
            className="ec-cf-cuboid"
            animate={{ rotateX: step * 90 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ec-cf-cuboid-face is-front">
              <strong className={`is-${client.variant}`}>{client.name}</strong>
            </div>
            <div className="ec-cf-cuboid-face is-bottom">
              <strong className={`is-${client.altVariant}`}>{client.altName}</strong>
            </div>
            <div className="ec-cf-cuboid-face is-back">
              <strong className={`is-${client.variant}`}>{client.name}</strong>
            </div>
            <div className="ec-cf-cuboid-face is-top">
              <strong className={`is-${client.altVariant}`}>{client.altName}</strong>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="hover-stat"
            className="ec-cf-client-hover"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <strong className={`is-${activeVariant}`}>{activeName}</strong>
            <small>{activeStat}</small>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function ClientsGrid() {
  const [steps, setSteps] = useState(() => CLIENTS.map(() => 0));
  const cursorRef = useRef(0);

  useEffect(() => {
    const order = [4, 1, 6, 2, 7, 0, 5, 3];
    const id = window.setInterval(() => {
      const targetIdx = order[cursorRef.current % order.length];
      cursorRef.current += 1;
      setSteps((prev) => prev.map((val, i) => (i === targetIdx ? val + 1 : val)));
    }, 1250);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="ec-cf-clients-grid ec-cf-reveal">
      {CLIENTS.map((c, idx) => (
        <ClientCell key={c.num} client={c} step={steps[idx]} />
      ))}
    </div>
  );
}

export function EcommercePage({ onNavigate }) {
  const rootRef = useRef(null);
  const lenisRef = useRef(null);
  const [navSolid, setNavSolid] = useState(false);
  const [svcDrop, setSvcDrop] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSvc, setActiveSvc] = useState(0);
  const [activeWork, setActiveWork] = useState(0);
  const [stackFilter, setStackFilter] = useState('all');
  const [activeReview, setActiveReview] = useState(0);
  const [addDesigner, setAddDesigner] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [quoteEmail, setQuoteEmail] = useState('');
  const [quoteSent, setQuoteSent] = useState(false);
  const [clock, setClock] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = 'StarchainLab — E-Commerce Websites, Storefronts & Marketplaces';

    const updateClock = () => {
      try {
        const str = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setClock(`${str} IST`);
      } catch {
        setClock('LIVE');
      }
    };
    updateClock();
    const clockId = window.setInterval(updateClock, 1000);

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    const onScroll = () => setNavSolid((lenis.scroll ?? window.scrollY) > 36);
    onScroll();
    lenis.on('scroll', () => {
      ScrollTrigger.update();
      onScroll();
    });
    window.addEventListener('scroll', onScroll, { passive: true });

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      try {
        const heroSplit = SplitText.create('.ec-cf-h1-top, .ec-cf-h1-bot', {
          type: 'chars,lines',
          mask: 'lines',
        });
        heroTl.from(heroSplit.chars, {
          yPercent: 105,
          opacity: 0,
          duration: 0.72,
          stagger: 0.022,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
        });
      } catch {
        // Fallback if SplitText cannot split
      }

      heroTl.from(
        '.ec-cf-hero-anim',
        {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.07,
          clearProps: 'transform,opacity',
        },
        0.08
      );

      gsap.to('.ec-cf-cube-wrap', {
        y: -48,
        scale: 0.94,
        ease: 'none',
        scrollTrigger: {
          trigger: '.ec-cf-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.utils.toArray('.ec-cf-h2').forEach((heading) => {
        try {
          const split = SplitText.create(heading, { type: 'words,lines', mask: 'lines' });
          gsap.from(split.words, {
            yPercent: 100,
            opacity: 0,
            duration: 0.65,
            stagger: 0.035,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: heading,
              start: 'top 88%',
              once: true,
            },
          });
        } catch {
          gsap.from(heading, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
          });
        }
      });

      const cardGroups = [
        { container: '.ec-cf-clients-grid', items: '.ec-cf-client', y: 32, scale: 0.96, stagger: 0.06 },
        { container: '.ec-cf-svc-list', items: '.ec-cf-svc-item', y: 24, scale: 0.98, stagger: 0.07 },
        { container: '.ec-cf-thumbs', items: '.ec-cf-thumb', y: 20, scale: 0.95, stagger: 0.06 },
        { container: '.ec-cf-kanban', items: '.ec-cf-kcol', y: 36, scale: 0.97, stagger: 0.1 },
        { container: '.ec-cf-impact-stats', items: '.ec-cf-istat', y: 28, scale: 0.96, stagger: 0.08 },
        { container: '.ec-cf-stack-grid', items: '.ec-cf-tool', y: 22, scale: 0.95, stagger: 0.03 },
        { container: '.ec-cf-team-grid', items: '.ec-cf-member', y: 34, scale: 0.96, stagger: 0.1 },
        { container: '.ec-cf-price-grid', items: '.ec-cf-tier', y: 36, scale: 0.96, stagger: 0.12 },
        { container: '.ec-cf-faq', items: '.ec-cf-faq-item', y: 20, scale: 0.99, stagger: 0.06 },
        { container: '.ec-cf-blog-grid', items: '.ec-cf-post', y: 34, scale: 0.96, stagger: 0.1 },
      ];

      cardGroups.forEach(({ container, items, y, scale, stagger }) => {
        const wrap = rootRef.current?.querySelector(container);
        const cards = wrap ? gsap.utils.toArray(items, wrap) : [];
        if (!wrap || !cards.length) return;
        gsap.from(cards, {
          y,
          scale,
          opacity: 0,
          duration: 0.68,
          stagger,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils
        .toArray(
          '.ec-cf-reveal:not(.ec-cf-h2):not(.ec-cf-clients-grid):not(.ec-cf-impact-stats):not(.ec-cf-kcol):not(.ec-cf-member):not(.ec-cf-tier):not(.ec-cf-post)'
        )
        .forEach((el) => {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });
    }, rootRef);

    document.fonts?.ready?.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      document.title = prevTitle;
      window.clearInterval(clockId);
      window.removeEventListener('scroll', onScroll);
      gsap.ticker.remove(onTick);
      ctx.revert();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setDrawerOpen(false);
    setSvcDrop(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(id, { offset: -72, duration: 1.1 });
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredStack =
    stackFilter === 'all' ? TECH_STACK : TECH_STACK.filter((t) => t.group === stackFilter);

  const squadPrice = addDesigner ? '₹2.8L' : '₹2.2L';

  return (
    <div ref={rootRef} className="ec-cf">
      {/* Fixed Navbar */}
      <header className={`ec-cf-nav${navSolid ? ' is-solid' : ''}`}>
        <div className="cg-wrap ec-cf-nav-in">
          <a href="/" onClick={(e) => onNavigate(e, '/')} className="ec-cf-brand" aria-label="StarchainLab home">
            <img
              src="/img/starchain-logo.webp"
              alt="StarchainLab"
              className="ec-cf-brand-logo"
              decoding="async"
            />
          </a>

          <nav className="ec-cf-nav-links" aria-label="E-Commerce navigation">
            <div
              className="ec-cf-nav-link"
              onMouseEnter={() => setSvcDrop(true)}
              onMouseLeave={() => setSvcDrop(false)}
            >
              <button
                type="button"
                className="ec-cf-nav-link"
                onClick={(e) => scrollToSection(e, '#ec-services')}
              >
                <b>01</b> SERVICES ▾
              </button>
              <AnimatePresence>
                {svcDrop && (
                  <motion.div
                    className="ec-cf-nav-drop"
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {SERVICES.map((s, idx) => (
                      <a
                        key={s.num}
                        href="#ec-services"
                        onClick={(e) => {
                          setActiveSvc(idx);
                          scrollToSection(e, '#ec-services');
                        }}
                      >
                        {s.num} · {s.title}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <a className="ec-cf-nav-link" href="#ec-work" onClick={(e) => scrollToSection(e, '#ec-work')}>
              <b>02</b> WORK
            </a>
            <a className="ec-cf-nav-link" href="#ec-process" onClick={(e) => scrollToSection(e, '#ec-process')}>
              <b>03</b> PROCESS
            </a>
            <a className="ec-cf-nav-link" href="#ec-pricing" onClick={(e) => scrollToSection(e, '#ec-pricing')}>
              <b>04</b> PRICING
            </a>
            <a className="ec-cf-nav-link" href="#ec-stack" onClick={(e) => scrollToSection(e, '#ec-stack')}>
              <b>05</b> STACK
            </a>
            <a className="ec-cf-nav-link" href="#ec-insights" onClick={(e) => scrollToSection(e, '#ec-insights')}>
              <b>06</b> INSIGHTS
            </a>
          </nav>

          <div className="ec-cf-nav-right">
            <a
              href="#ec-start"
              onClick={(e) => scrollToSection(e, '#ec-start')}
              className="ec-cf-btn ec-cf-nav-cta"
            >
              <span>START A PROJECT</span>
              <span className="ec-cf-btn-arr">↗</span>
            </a>
            <button
              type="button"
              className="ec-cf-menu-btn"
              onClick={() => setDrawerOpen(true)}
            >
              <span className="ec-cf-grid-mark" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span>MENU</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="ec-cf-drawer"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <img
                src="/img/starchain-logo.webp"
                alt="StarchainLab"
                className="ec-cf-brand-logo"
                decoding="async"
              />
              <button
                type="button"
                className="ec-cf-btn"
                onClick={() => setDrawerOpen(false)}
              >
                CLOSE ×
              </button>
            </div>
            <div className="ec-cf-drawer-links">
              <a href="#ec-services" onClick={(e) => scrollToSection(e, '#ec-services')}>
                <span>01</span> Services
              </a>
              <a href="#ec-work" onClick={(e) => scrollToSection(e, '#ec-work')}>
                <span>02</span> Selected Work
              </a>
              <a href="#ec-process" onClick={(e) => scrollToSection(e, '#ec-process')}>
                <span>03</span> Process
              </a>
              <a href="#ec-pricing" onClick={(e) => scrollToSection(e, '#ec-pricing')}>
                <span>04</span> Pricing
              </a>
              <a href="#ec-start" onClick={(e) => scrollToSection(e, '#ec-start')}>
                <span>05</span> Start a Project
              </a>
            </div>
          </div>
          <a
            href="#ec-start"
            onClick={(e) => scrollToSection(e, '#ec-start')}
            className="ec-cf-btn is-solid"
            style={{ justifyContent: 'center' }}
          >
            GET A QUOTE →
          </a>
        </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* 01 · Hero */}
        <section className="ec-cf-hero">
          <div className="cg-wrap">
            <div className="ec-cf-status ec-cf-hero-anim">
              <span>[01] E-COMMERCE DEVELOPMENT STUDIO</span>
              <span className="ec-cf-status-live">
                <i className="ec-cf-dot-pulse" />
                NOW BOOKING Q4 STORES · 2 SLOTS LEFT
              </span>
              <span>BHOPAL · {clock}</span>
            </div>

            <div className="ec-cf-hero-stage">
              <h1 className="ec-cf-h1-top ec-cf-hero-anim">COMMERCE</h1>
              <div className="ec-cf-hero-anim">
                <CubeVisual draggable />
              </div>
              <div className="ec-cf-h1-bot ec-cf-hero-anim">
                THAT <em>SHIPS.</em>
              </div>
            </div>

            <div className="ec-cf-hero-bot ec-cf-hero-anim">
              <div>
                <p className="ec-cf-hero-pitch">
                  StarchainLab engineers custom e-commerce websites, headless D2C storefronts,
                  multi-vendor marketplaces, and native shopping apps built to convert and scale.
                </p>
                <div className="ec-cf-ctas">
                  <a
                    href="#ec-start"
                    onClick={(e) => scrollToSection(e, '#ec-start')}
                    className="ec-cf-btn is-solid"
                  >
                    <span>START A PROJECT</span>
                    <span className="ec-cf-btn-arr">↗</span>
                  </a>
                  <a
                    href="#ec-work"
                    onClick={(e) => scrollToSection(e, '#ec-work')}
                    className="ec-cf-btn"
                  >
                    <span>SEE OUR WORK</span>
                  </a>
                </div>
              </div>

              <div className="ec-cf-kpis">
                <div className="ec-cf-kpi">
                  <strong>140+</strong>
                  <span>Stores Shipped</span>
                </div>
                <div className="ec-cf-kpi">
                  <strong>2 wk</strong>
                  <span>To First Release</span>
                </div>
                <div className="ec-cf-kpi">
                  <strong>4.9/5</strong>
                  <span>Client Rating</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 · Clients */}
        <section className="ec-cf-light ec-cf-sec">
          <div className="cg-wrap">
            <span className="ec-cf-eyebrow">[ CLIENTS ]</span>
            <h2 className="ec-cf-h2 ec-cf-reveal">TRUSTED BY 140+ COMMERCE TEAMS</h2>
            <ClientsGrid />
          </div>
        </section>

        {/* 03 · The Studio */}
        <section className="ec-cf-light ec-cf-sec" style={{ borderTop: '1px solid var(--cg-line-light)' }}>
          <div className="cg-wrap ec-cf-studio-grid">
            <h2 className="ec-cf-studio-big ec-cf-reveal">
              ENGINEERS AND DESIGNERS WHO BUILD STORES BRANDS CAN BET ON.
            </h2>
            <div className="ec-cf-reveal">
              <span className="ec-cf-eyebrow">[ THE STUDIO ]</span>
              <div className="ec-cf-meta-rows">
                <div className="ec-cf-meta-row">
                  <span>
                    <b>01</b> FOUNDED
                  </span>
                  <span>2016</span>
                </div>
                <div className="ec-cf-meta-row">
                  <span>
                    <b>02</b> HEADQUARTERS
                  </span>
                  <span>BHOPAL · GLOBAL</span>
                </div>
                <div className="ec-cf-meta-row">
                  <span>
                    <b>03</b> SQUAD
                  </span>
                  <span>38 ENGINEERS &amp; DESIGNERS</span>
                </div>
              </div>
              <p style={{ color: 'var(--cg-mut)', marginBottom: '24px' }}>
                We replace slow templates and expensive plugin stacks with clean, custom-coded
                e-commerce platforms where you own 100% of the code, checkout, and customer data.
              </p>
              <a
                href="#ec-start"
                onClick={(e) => scrollToSection(e, '#ec-start')}
                className="ec-cf-btn"
              >
                <span>ABOUT STARCHAINLAB</span>
                <span className="ec-cf-btn-arr">↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* 04 · Services Explorer */}
        <section className="ec-cf-dark ec-cf-sec" id="ec-services">
          <div className="cg-wrap">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <span className="ec-cf-eyebrow">[ SERVICES ]</span>
                <h2 className="ec-cf-h2 ec-cf-reveal">WHAT WE BUILD FOR COMMERCE</h2>
              </div>
              <span className="ec-cf-mono" style={{ color: 'var(--cg-brass)', fontSize: '13px' }}>
                {SERVICES[activeSvc].num} / 06
              </span>
            </div>

            <div className="ec-cf-svc-wrap">
              <div className="ec-cf-svc-tabs">
                {SERVICES.map((s, idx) => (
                  <button
                    type="button"
                    key={s.num}
                    onClick={() => setActiveSvc(idx)}
                    className={`ec-cf-svc-tab${activeSvc === idx ? ' active' : ''}`}
                  >
                    <span className="ec-cf-svc-tab-left">
                      <span>{s.num}</span>
                      <strong>{s.title}</strong>
                    </span>
                    <span className="ec-cf-mono">→</span>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSvc}
                  className="ec-cf-svc-panel"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="ec-cf-svc-panel-top">
                    <span>{SERVICES[activeSvc].layer}</span>
                    <span>STARCHAINLAB</span>
                  </div>
                  <h3
                    className="ec-cf-disp"
                    style={{ fontSize: '30px', marginTop: '20px', textTransform: 'uppercase' }}
                  >
                    {SERVICES[activeSvc].title}
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.78)', marginTop: '10px' }}>
                    {SERVICES[activeSvc].desc}
                  </p>
                  <div className="ec-cf-svc-metric">
                    <strong>{SERVICES[activeSvc].metric}</strong>
                    <span>{SERVICES[activeSvc].metricLabel}</span>
                  </div>
                  <div className="ec-cf-tags">
                    {SERVICES[activeSvc].stack.map((t) => (
                      <span className="ec-cf-tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#ec-start"
                    onClick={(e) => scrollToSection(e, '#ec-start')}
                    className="ec-cf-btn is-solid"
                  >
                    <span>EXPLORE THE SERVICE</span>
                    <span className="ec-cf-btn-arr">↗</span>
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 05 · Selected Work */}
        <section className="ec-cf-light ec-cf-sec" id="ec-work">
          <div className="cg-wrap">
            <span className="ec-cf-eyebrow">[ SELECTED WORK ]</span>
            <h2 className="ec-cf-h2 ec-cf-reveal">STORES WE SHIPPED.</h2>

            <div className="ec-cf-work-grid">
              <div className="ec-cf-thumbs">
                {WORK_CASES.map((w, idx) => (
                  <button
                    type="button"
                    key={w.num}
                    onClick={() => setActiveWork(idx)}
                    className={`ec-cf-thumb${activeWork === idx ? ' active' : ''}`}
                  >
                    <img src={w.img} alt={w.name} loading="lazy" />
                    <span>{w.name}</span>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWork}
                  className="ec-cf-work-detail"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="ec-cf-work-hero">
                    <img src={WORK_CASES[activeWork].img} alt={WORK_CASES[activeWork].name} />
                  </div>
                  <div className="ec-cf-work-body">
                    <div className="ec-cf-mono" style={{ fontSize: '11.5px', color: 'var(--cg-brass)', marginBottom: '10px' }}>
                      {WORK_CASES[activeWork].num} / 06 · {WORK_CASES[activeWork].name} · {WORK_CASES[activeWork].tag}
                    </div>
                    <h3 className="ec-cf-disp" style={{ fontSize: '26px', textTransform: 'uppercase', margin: 0 }}>
                      {WORK_CASES[activeWork].title}
                    </h3>
                    <div className="ec-cf-work-res">
                      <div>
                        <b>{WORK_CASES[activeWork].metric}</b>
                        <div className="ec-cf-mono" style={{ fontSize: '11px', color: 'var(--cg-mut)', marginTop: '4px' }}>
                          {WORK_CASES[activeWork].metricNote}
                        </div>
                      </div>
                      <a
                        href="#ec-start"
                        onClick={(e) => scrollToSection(e, '#ec-start')}
                        className="ec-cf-btn"
                      >
                        <span>BUILD SIMILAR</span>
                        <span className="ec-cf-btn-arr">↗</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 06 · Process 8-Week Kanban */}
        <section className="ec-cf-light ec-cf-sec" id="ec-process" style={{ borderTop: '1px solid var(--cg-line-light)' }}>
          <div className="cg-wrap">
            <span className="ec-cf-eyebrow">[ PROCESS ]</span>
            <h2 className="ec-cf-h2 ec-cf-reveal">FROM IDEA TO LAUNCH IN 8 WEEKS.</h2>
            <div className="ec-cf-kanban">
              {PROCESS_STAGES.map((st) => (
                <div className="ec-cf-kcol ec-cf-reveal" key={st.num}>
                  <div className="ec-cf-kcol-head">
                    <span>
                      {st.num} · {st.title}
                    </span>
                    <span>{st.weeks}</span>
                  </div>
                  {st.tickets.map((tk) => (
                    <div className="ec-cf-kticket" key={tk.id}>
                      <small>{tk.id}</small>
                      <strong>{tk.text}</strong>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 07 · Impact Commit Heatmap */}
        <section className="ec-cf-dark ec-cf-sec">
          <div className="cg-wrap">
            <span className="ec-cf-eyebrow">[ IMPACT ]</span>
            <h2 className="ec-cf-h2 ec-cf-reveal">A YEAR OF SHIPPING, ONE SQUARE A DAY.</h2>
            <div className="ec-cf-impact-stats ec-cf-reveal">
              <div className="ec-cf-istat">
                <b>140+</b>
                <span>Stores &amp; Apps Live</span>
              </div>
              <div className="ec-cf-istat">
                <b>99.98%</b>
                <span>Peak Sale Uptime</span>
              </div>
              <div className="ec-cf-istat">
                <b>2 weeks</b>
                <span>First Staging Build</span>
              </div>
              <div className="ec-cf-istat">
                <b>4.9/5</b>
                <span>Founder Rating</span>
              </div>
            </div>

            <div className="ec-cf-heatmap-box ec-cf-reveal">
              <div
                className="ec-cf-mono"
                style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', marginBottom: '16px', color: 'rgba(255,255,255,0.72)' }}
              >
                <span>3,412 COMMITS IN THE LAST YEAR</span>
                <span>LESS ■ ■ ■ ■ MORE</span>
              </div>
              <div className="ec-cf-heatmap-grid">
                {HEATMAP_CELLS.map((lvl, idx) => (
                  <i key={idx} className={`ec-cf-cell${lvl ? ` ${lvl}` : ''}`} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 08 · Tech Stack */}
        <section className="ec-cf-light ec-cf-sec" id="ec-stack">
          <div className="cg-wrap">
            <span className="ec-cf-eyebrow">[ TECH STACK ]</span>
            <h2 className="ec-cf-h2 ec-cf-reveal">THE STACK WE BUILD WITH</h2>
            <div className="ec-cf-filter-row">
              {[
                ['all', 'ALL 24'],
                ['web', 'WEB 07'],
                ['mobile', 'MOBILE 04'],
                ['ai', 'AI 05'],
                ['cloud', 'CLOUD 08'],
              ].map(([key, label]) => (
                <button
                  type="button"
                  key={key}
                  onClick={() => setStackFilter(key)}
                  className={`ec-cf-filter-btn${stackFilter === key ? ' active' : ''}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <motion.div layout className="ec-cf-stack-grid">
              <AnimatePresence mode="popLayout">
                {filteredStack.map((tool) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.22 }}
                    className="ec-cf-tool"
                    key={tool.name}
                  >
                    <strong>{tool.name}</strong>
                    <span>{tool.cat}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* 09 · The Team */}
        <section className="ec-cf-light ec-cf-sec" style={{ borderTop: '1px solid var(--cg-line-light)' }}>
          <div className="cg-wrap">
            <span className="ec-cf-eyebrow">[ THE TEAM ]</span>
            <h2 className="ec-cf-h2 ec-cf-reveal">THE PEOPLE WHO SHIP IT</h2>
            <div className="ec-cf-team-grid">
              {TEAM.map((m) => (
                <article className="ec-cf-member ec-cf-reveal" key={m.name}>
                  <div className="ec-cf-member-img">
                    <img src={m.img} alt={m.name} loading="lazy" />
                    <span className="ec-cf-member-idx">{m.num}</span>
                  </div>
                  <div className="ec-cf-member-body">
                    <h3>{m.name}</h3>
                    <small>{m.role}</small>
                    <p style={{ margin: 0, fontSize: '14px', color: 'var(--cg-mut)' }}>{m.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 10 · Merged PR Client Reviews */}
        <section className="ec-cf-dark ec-cf-sec">
          <div className="cg-wrap">
            <span className="ec-cf-eyebrow">[ CLIENT REVIEWS ]</span>
            <h2 className="ec-cf-h2 ec-cf-reveal">APPROVED BY THE TEAMS WE BUILD FOR</h2>

            <div className="ec-cf-pr-tabs">
              {REVIEWS.map((r, idx) => (
                <button
                  type="button"
                  key={r.key}
                  onClick={() => setActiveReview(idx)}
                  className={`ec-cf-pr-tab${activeReview === idx ? ' active' : ''}`}
                >
                  {r.client}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview}
                className="ec-cf-pr-box"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="ec-cf-pr-head">
                  <span>
                    {REVIEWS[activeReview].file} · {REVIEWS[activeReview].pr}
                  </span>
                  <span className="ec-cf-merged">● MERGED</span>
                </div>
                <div className="ec-cf-pr-body">
                  <div className="ec-cf-pr-diff">
                    + client: {REVIEWS[activeReview].client}
                    <br />+ scope: {REVIEWS[activeReview].scope}
                    <br />+ status: {REVIEWS[activeReview].status}
                  </div>
                  <blockquote className="ec-cf-pr-quote">“{REVIEWS[activeReview].quote}”</blockquote>
                  <div
                    className="ec-cf-mono"
                    style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', fontSize: '12px', color: 'rgba(255,255,255,0.72)' }}
                  >
                    <span>{REVIEWS[activeReview].author}</span>
                    <span style={{ color: '#4ade80' }}>✓ APPROVED THESE CHANGES</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* 11 · Pricing */}
        <section className="ec-cf-light ec-cf-sec" id="ec-pricing">
          <div className="cg-wrap">
            <span className="ec-cf-eyebrow">[ BUILD YOUR TEAM ]</span>
            <h2 className="ec-cf-h2 ec-cf-reveal">WAYS TO WORK WITH US</h2>

            <div className="ec-cf-price-grid">
              <div className="ec-cf-tier ec-cf-reveal">
                <div>
                  <span className="ec-cf-eyebrow">01 · MVP STORE SPRINT</span>
                  <div className="ec-cf-tier-price">₹1.5L</div>
                  <p style={{ color: 'var(--cg-mut)', marginTop: '8px' }}>
                    Fixed-scope D2C storefront launch in 3–4 weeks.
                  </p>
                  <ul style={{ marginTop: '18px' }}>
                    <li>Custom mobile-first storefront UI</li>
                    <li>Razorpay / Stripe / UPI checkout</li>
                    <li>Admin catalog, orders &amp; Shiprocket</li>
                    <li>100% source code ownership</li>
                  </ul>
                </div>
                <a
                  href="#ec-start"
                  onClick={(e) => scrollToSection(e, '#ec-start')}
                  className="ec-cf-btn"
                  style={{ justifyContent: 'center' }}
                >
                  <span>BOOK MVP SPRINT</span>
                  <span className="ec-cf-btn-arr">↗</span>
                </a>
              </div>

              <div className="ec-cf-tier featured ec-cf-reveal">
                <div>
                  <span className="ec-cf-eyebrow">02 · COMMERCE SQUAD · MOST CHOSEN</span>
                  <div className="ec-cf-tier-price">{squadPrice}/mo</div>
                  <p style={{ color: 'rgba(255,255,255,0.72)', marginTop: '8px' }}>
                    Senior full-stack team shipping weekly features &amp; CRO.
                  </p>
                  <button
                    type="button"
                    className={`ec-cf-addon-btn${addDesigner ? ' on' : ''}`}
                    onClick={() => setAddDesigner((v) => !v)}
                    style={{ margin: '14px 0' }}
                  >
                    <span>+ ADD FULL-TIME UX DESIGNER</span>
                    <span>{addDesigner ? 'ADDED ✓' : '+₹60K'}</span>
                  </button>
                  <ul>
                    <li>2 senior full-stack commerce engineers</li>
                    <li>Weekly staging &amp; production sprints</li>
                    <li>Headless web + mobile app roadmap</li>
                    <li>Direct Slack &amp; GitHub access</li>
                  </ul>
                </div>
                <a
                  href="#ec-start"
                  onClick={(e) => scrollToSection(e, '#ec-start')}
                  className="ec-cf-btn is-solid"
                  style={{ justifyContent: 'center' }}
                >
                  <span>LAUNCH SQUAD</span>
                  <span className="ec-cf-btn-arr">↗</span>
                </a>
              </div>

              <div className="ec-cf-tier ec-cf-reveal">
                <div>
                  <span className="ec-cf-eyebrow">03 · ENTERPRISE MARKETPLACE</span>
                  <div className="ec-cf-tier-price">Custom</div>
                  <p style={{ color: 'var(--cg-mut)', marginTop: '8px' }}>
                    Multi-vendor platforms, ERP sync &amp; iOS/Android apps.
                  </p>
                  <ul style={{ marginTop: '18px' }}>
                    <li>Seller onboarding &amp; commission splits</li>
                    <li>Multi-warehouse POS &amp; GST billing</li>
                    <li>Native Android &amp; iOS shopper apps</li>
                    <li>99.98% uptime cloud SLA</li>
                  </ul>
                </div>
                <a
                  href="#ec-start"
                  onClick={(e) => scrollToSection(e, '#ec-start')}
                  className="ec-cf-btn"
                  style={{ justifyContent: 'center' }}
                >
                  <span>REQUEST ARCHITECTURE</span>
                  <span className="ec-cf-btn-arr">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 12 · FAQ */}
        <section className="ec-cf-dark ec-cf-sec">
          <div className="cg-wrap">
            <span className="ec-cf-eyebrow">[ FAQ ]</span>
            <h2 className="ec-cf-h2 ec-cf-reveal">QUESTIONS, ANSWERED</h2>
            <div className="ec-cf-faq">
              {FAQS.map((item, idx) => (
                <div className="ec-cf-faq-item" key={item.q}>
                  <button
                    type="button"
                    className="ec-cf-faq-btn"
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  >
                    <span className="ec-cf-faq-q">
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                      {item.q}
                    </span>
                    <span className="ec-cf-mono" style={{ color: 'var(--cg-brass)' }}>
                      {openFaq === idx ? '↓' : '→'}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === idx && (
                      <motion.div
                        className="ec-cf-faq-ans"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        {item.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 13 · Insights */}
        <section className="ec-cf-light ec-cf-sec" id="ec-insights">
          <div className="cg-wrap">
            <span className="ec-cf-eyebrow">[ INSIGHTS ]</span>
            <h2 className="ec-cf-h2 ec-cf-reveal">NOTES FROM THE BUILD</h2>
            <div className="ec-cf-blog-grid">
              {INSIGHTS.map((post) => (
                <article className="ec-cf-post ec-cf-reveal" key={post.title}>
                  <img src={post.img} alt={post.title} loading="lazy" />
                  <div className="ec-cf-post-body">
                    <span className="ec-cf-mono" style={{ fontSize: '11px', color: 'var(--cg-brass)' }}>
                      {post.tag} · {post.meta}
                    </span>
                    <h3 className="ec-cf-disp" style={{ fontSize: '21px', margin: 0 }}>
                      {post.title}
                    </h3>
                    <p style={{ fontSize: '14.5px', color: 'var(--cg-mut)', margin: 0 }}>{post.desc}</p>
                    <a
                      href="#ec-start"
                      onClick={(e) => scrollToSection(e, '#ec-start')}
                      className="ec-cf-mono"
                      style={{ marginTop: 'auto', fontSize: '12px', color: 'var(--cg-ink)', fontWeight: 700, textDecoration: 'none' }}
                    >
                      READ →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 14 · Final CTA */}
        <section className="ec-cf-dark ec-cf-sec" id="ec-start">
          <div className="cg-wrap ec-cf-cta-grid">
            <div>
              <span className="ec-cf-eyebrow">[ START A PROJECT ]</span>
              <h2 className="ec-cf-h2 ec-cf-reveal">LET&apos;S BUILD YOUR STORE.</h2>
              {!quoteSent ? (
                <form
                  className="ec-cf-quote-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (quoteEmail.trim()) setQuoteSent(true);
                  }}
                >
                  <input
                    type="email"
                    required
                    value={quoteEmail}
                    onChange={(e) => setQuoteEmail(e.target.value)}
                    placeholder="Work email (you@brand.com)"
                  />
                  <button type="submit" className="ec-cf-btn is-solid">
                    <span>GET A QUOTE</span>
                    <span className="ec-cf-btn-arr">↗</span>
                  </button>
                </form>
              ) : (
                <div
                  className="ec-cf-mono"
                  style={{ margin: '24px 0', padding: '16px', border: '1px solid var(--cg-brass)', color: '#ffffff', fontSize: '13px' }}
                >
                  ✓ RECEIVED ({quoteEmail}) — OUR COMMERCE ARCHITECT WILL REACH OUT WITHIN 24 HOURS.
                </div>
              )}
              <div className="ec-cf-mono" style={{ display: 'grid', gap: '8px', fontSize: '12px', color: 'rgba(255,255,255,0.72)' }}>
                <span>■ FIXED-SCOPE MILESTONES · ZERO HIDDEN FEES</span>
                <span>■ 100% SOURCE CODE &amp; CLOUD OWNERSHIP</span>
                <span>■ DIRECT CALL / WHATSAPP: +91 91043 79253</span>
              </div>
            </div>

            <div>
              <CubeVisual />
            </div>
          </div>
        </section>
      </main>

      {/* 15 · Footer */}
      <footer className="ec-cf-footer">
        <div className="cg-wrap">
          <div className="ec-cf-footer-cols">
            <div>
              <span className="ec-cf-eyebrow">[ STARCHAINLAB COMMERCE ]</span>
              <a href="mailto:hello@starchainlab.com" style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff' }}>
                hello@starchainlab.com
              </a>
              <a href="tel:+919104379253">+91 91043 79253</a>
              <p className="ec-cf-mono" style={{ fontSize: '11.5px', color: 'rgba(255,255,255,0.55)', marginTop: '14px' }}>
                BHOPAL · PAN-INDIA · GLOBAL · {clock}
              </p>
            </div>
            <div>
              <span className="ec-cf-eyebrow">SERVICES</span>
              <a href="#ec-services" onClick={(e) => scrollToSection(e, '#ec-services')}>Custom Storefronts</a>
              <a href="#ec-services" onClick={(e) => scrollToSection(e, '#ec-services')}>Mobile Shopping Apps</a>
              <a href="#ec-services" onClick={(e) => scrollToSection(e, '#ec-services')}>Multi-Vendor Marketplaces</a>
              <a href="#ec-services" onClick={(e) => scrollToSection(e, '#ec-services')}>ERP &amp; Payments</a>
            </div>
            <div>
              <span className="ec-cf-eyebrow">COMPANY</span>
              <a href="/" onClick={(e) => onNavigate(e, '/')}>Home</a>
              <a href="/crm" onClick={(e) => onNavigate(e, '/crm')}>CRM &amp; ERP</a>
              <a href="/marketing" onClick={(e) => onNavigate(e, '/marketing')}>Marketing</a>
              <a href="/gaming" onClick={(e) => onNavigate(e, '/gaming')}>Gaming</a>
            </div>
            <div>
              <span className="ec-cf-eyebrow">NAVIGATION</span>
              <a href="#ec-work" onClick={(e) => scrollToSection(e, '#ec-work')}>Selected Work ↗</a>
              <a href="#ec-process" onClick={(e) => scrollToSection(e, '#ec-process')}>Process ↗</a>
              <a href="#ec-pricing" onClick={(e) => scrollToSection(e, '#ec-pricing')}>Pricing ↗</a>
              <button
                type="button"
                className="ec-cf-btn"
                style={{ marginTop: '10px' }}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                BACK TO TOP ↑
              </button>
            </div>
          </div>

          <div className="ec-cf-wordmark">STARCHAINLAB</div>

          <div className="ec-cf-copybar">
            <span>© 2026 STARCHAINLAB. ALL RIGHTS RESERVED.</span>
            <span>CUSTOM E-COMMERCE &amp; SOFTWARE ENGINEERING</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
