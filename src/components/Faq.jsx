import { useId, useState } from 'react';
import { useSite } from '../SiteContext';
import Rich from './Rich';

/**
 * Accordion of frequent questions, one open at a time. The answer panel
 * animates its height with the grid-template-rows 0fr → 1fr trick.
 * FAQPage structured data is included for search engines.
 */
export default function Faq() {
  const { t } = useSite();
  const f = t.faq;
  const [open, setOpen] = useState(0);
  const uid = useId().replace(/:/g, '');

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: f.items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };

  return (
    <section id="faq" className="wrap section faq">
      <div className="section-head section-head--end" data-reveal>
        <div className="faq__head">
          <p className="eyebrow">{f.label}</p>
          <h2 className="h2">
            <Rich text={f.title} />
          </h2>
        </div>
        <p className="lead-sm">{f.sub}</p>
      </div>

      <div className="faq__list">
        {f.items.map((it, i) => {
          const isOpen = open === i;
          const qId = `${uid}-q${i}`;
          const aId = `${uid}-a${i}`;
          return (
            <div className={`faq__item${isOpen ? ' is-open' : ''}`} key={i} data-reveal>
              <h3 className="faq__q">
                <button
                  type="button"
                  id={qId}
                  aria-expanded={isOpen}
                  aria-controls={aId}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="faq__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="faq__text">{it.q}</span>
                  <span className="faq__icon" aria-hidden="true" />
                </button>
              </h3>
              <div className="faq__a" id={aId} role="region" aria-labelledby={qId}>
                <div className="faq__a-inner">
                  <p>{it.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </section>
  );
}
