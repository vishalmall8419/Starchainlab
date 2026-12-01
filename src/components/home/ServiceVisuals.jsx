const MINI_IMAGES = [
  '/img/work/trading.jpg',
  '/img/work/ecommerce.jpg',
  '/img/work/mobile-app.jpg',
  '/img/work/crm-erp.jpg',
  '/img/work/web3-wallet.jpg',
  '/img/work/mlm-network.jpg',
  '/img/work/gaming.jpg',
  '/img/work/smart-contract.jpg',
  '/img/services/ads-leads.jpg',
];

export function MiniGridVisual() {
  const all = [...MINI_IMAGES, ...MINI_IMAGES];
  return (
    <div className="mini run" id="mini">
      {all.map((src, idx) => (
        <img key={idx} src={src} alt="" loading="lazy" />
      ))}
    </div>
  );
}

export function AdLeadsVisual() {
  return (
    <div className="adcard">
      <img src="/img/services/ads-leads.jpg" alt="Trading analytics and algorithmic performance" loading="lazy" />
    </div>
  );
}

export function ChatVisual() {
  return (
    <div className="chat" id="chat">
      <div className="m them">
        <small>POS &amp; ERP, 4:12 PM</small>
        Sale recorded: 3 items billed. Inventory synced across 4 branches.
      </div>
      <div className="m us">
        <small>MLM Engine, 4:12 PM</small>
        Binary commission calculated. Wallet payout credited automatically.
      </div>
      <div className="m them">CRM: New enterprise lead assigned to sales team.</div>
      <div className="m us">Daily revenue &amp; audit report is ready for export.</div>
    </div>
  );
}

export function TvVisual() {
  return (
    <img
      src="/img/services/apps-gaming.jpg"
      alt="StarchainLab mobile apps, e-commerce and gaming showcase"
      loading="lazy"
    />
  );
}
