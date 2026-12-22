import { useSite } from '../SiteContext';
import Marquee from './Marquee';
import Rich from './Rich';

// Client logos, single-colour PNG masks in /images/clients (white on transparent,
// 120px tall). `w/h` keep the aspect ratio, `s` balances their optical size.
const CLIENTS = [
  { id: 'roster', name: 'Roster', w: 393, s: 0.85 },
  { id: 'pulse-fitness', name: 'Pulse Fitness', w: 554, s: 0.72 },
  { id: 'nolmts', name: 'noLMTS', w: 611, s: 0.74 },
  { id: 'auron-fitness', name: 'Auron Fitness', w: 443, s: 0.86 },
  { id: 'mama-baby', name: 'Mama & Baby', w: 740, s: 0.66 },
  { id: 'jorgos', name: 'Jorgos Mitropetros', w: 911, s: 0.48 },
  { id: 'sole-district', name: 'SOLE DISTRICT', w: 960, s: 0.5 },
  { id: 'zelenika', name: 'Zelenika Beer Garden', w: 385, s: 0.95 },
  { id: 'moe-milenice', name: 'Мое Милениче', w: 488, s: 0.92 },
  { id: 'zalak', name: 'Zalak', w: 406, s: 0.8 },
  { id: 'set-union', name: 'SET-UNION', w: 609, s: 0.68 },
  { id: 'magic', name: 'Hair Studio MAGIC', w: 307, s: 1 },
];

export default function ClientsMarquee() {
  const { t } = useSite();
  const c = t.clients;

  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="wrap clients__head">
        <p className="eyebrow" id="clients-title">
          {c.label}
        </p>
      </div>
      <ul className="sr-only">
        {CLIENTS.map((cl) => (
          <li key={cl.id}>{cl.name}</li>
        ))}
        <li>{c.more.replace(/\*/g, '')}</li>
      </ul>
      <Marquee className="marquee--big marquee--logos bordered" speed={60}>
        {CLIENTS.map((cl) => (
          <span className="mq-item" key={cl.id}>
            <span
              className="mq-logo"
              style={{ '--src': `url(/images/clients/${cl.id}.png)`, '--ar': cl.w / 120, '--s': cl.s }}
            />
            <span className="dot" />
          </span>
        ))}
        <span className="mq-item mq-more">
          <span>
            <Rich text={c.more} />
          </span>
          <span className="dot" />
        </span>
      </Marquee>
    </section>
  );
}
