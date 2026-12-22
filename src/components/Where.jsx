import { useSite } from '../SiteContext';
import Marquee from './Marquee';

// Official monochrome logos (Supabase and Neon brand assets), used as masks so
// they take the text colour of the current theme. Repeated to fill the ticker.
const PLATFORMS = [
  { id: 'supabase', name: 'Supabase', w: 621, s: 0.62 },
  { id: 'neon', name: 'Neon', w: 425, s: 0.72 },
];
const ROW = [0, 1, 2, 3].flatMap((rep) => PLATFORMS.map((p) => ({ ...p, key: `${rep}-${p.id}` })));

export default function Where() {
  const { t } = useSite();

  return (
    <section className="where">
      <div className="wrap section-head" data-reveal>
        <p className="eyebrow">{t.where.label}</p>
        <p className="lead-sm">{t.where.text}</p>
      </div>

      <div className="where__lines">
        <div className="where__globe" data-grow>
          <img src="/images/globe.webp" alt={t.where.alt} className="invert-light float" loading="lazy" />
        </div>
      </div>

      <div className="wrap clients__head">
        <p className="eyebrow" id="platforms-title">
          {t.where.platforms}
        </p>
      </div>
      <ul className="sr-only" aria-labelledby="platforms-title">
        {PLATFORMS.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
      <Marquee className="marquee--big marquee--logos bordered" speed={45} reverse>
        {ROW.map((p) => (
          <span className="mq-item" key={p.key}>
            <span
              className="mq-logo"
              style={{ '--src': `url(/images/platforms/${p.id}.png)`, '--ar': p.w / 120, '--s': p.s }}
            />
            <span className="dot" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
