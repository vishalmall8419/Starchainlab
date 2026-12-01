import { BRAND } from '../../data/homeData';
import { Button } from '../common/Button';

const WORK_ITEMS = [
  { img: '/img/work/trading.jpg', label: 'Trading & Algo Bot Platform' },
  { img: '/img/work/ecommerce.jpg', label: 'Multi-Vendor E-Commerce' },
  { img: '/img/work/mobile-app.jpg', label: 'Android & iOS Super App' },
  { img: '/img/work/crm-erp.jpg', label: 'Enterprise CRM, ERP & POS' },
  { img: '/img/work/web3-wallet.jpg', label: 'Web3 & Multi-Chain Wallet' },
  { img: '/img/work/mlm-network.jpg', label: 'MLM & Genealogy Suite' },
  { img: '/img/work/gaming.jpg', label: 'Teen Patti & Colour Trading' },
  { img: '/img/work/smart-contract.jpg', label: 'Smart Contract & DeFi Portal' },
];

export function WorkSection({ onNavigate }) {
  return (
    <section id="work" aria-label="Platforms we built">
      <div className="stage">
        <div className="bgv">
          <video muted playsInline loop autoPlay preload="none" src={BRAND.heroVideo} />
        </div>
        <div className="bgfade" />
        <div className="head">
          <div className="wrap">
            <div>
              <span className="kick">The work</span>
              <h2>Platforms we built.</h2>
            </div>
            <Button variant="cy" href="#book" onClick={(e) => onNavigate(e, '#book')}>
              See them all live
            </Button>
          </div>
        </div>
        <div className="track" id="track">
          {WORK_ITEMS.map((item, idx) => (
            <figure className="wk" key={`${item.label}-${idx}`}>
              <div className="sh">
                <img src={item.img} alt={item.label} loading="lazy" />
              </div>
              <figcaption>
                {item.label}
                <span>{String(idx + 1).padStart(2, '0')}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="wrap">
          <div className="wbar">
            <i id="wbar" />
          </div>
        </div>
      </div>
    </section>
  );
}
