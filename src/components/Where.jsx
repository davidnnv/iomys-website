import { useSite } from '../SiteContext';
import Marquee from './Marquee';

// Official one-colour logos, shown in pure white (dark theme) or black (light
// theme): Supabase and Neon brand assets, the GitHub mark, and the three.js icon
// from its repository (MIT) next to its name. Repeated to fill the ticker.
const PLATFORMS = [
  { id: 'supabase', name: 'Supabase', w: 621, s: 0.62 },
  { id: 'github', name: 'GitHub', w: 124, s: 0.9 },
  { id: 'neon', name: 'Neon', w: 425, s: 0.72 },
  { id: 'threejs', name: 'three.js', w: 119, s: 0.86, label: 'three.js' },
  // Render: name only, in our type (no official logo kit to use).
  { id: 'render', name: 'Render', label: 'Render', textOnly: true },
];
const ROW = [0, 1, 2].flatMap((rep) => PLATFORMS.map((p) => ({ ...p, key: `${rep}-${p.id}` })));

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
      <Marquee className="marquee--big marquee--logos marquee--platforms bordered" speed={45} reverse>
        {ROW.map((p) => (
          <span className="mq-item" key={p.key}>
            <span className="mq-brand">
              {!p.textOnly && (
                <span
                  className="mq-logo"
                  style={{ '--src': `url(/images/platforms/${p.id}.png)`, '--ar': p.w / 120, '--s': p.s }}
                />
              )}
              {p.label && <span className="mq-brand__name">{p.label}</span>}
            </span>
            <span className="dot" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
