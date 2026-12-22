import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../gsap';
import { useSite } from '../SiteContext';
import Rich from './Rich';

/**
 * Price list as a horizontal story, like the projects above: the section sticks
 * to the screen and the plans slide sideways while you scroll down, each one
 * swinging in from a 3D angle. With reduced motion it is a plain swipeable row.
 * "Get a quote" scrolls to the contact form and pre-fills the message with the
 * chosen plan (Contact.jsx listens for the iomys:plan event).
 */
export default function Pricing() {
  const { t, lang } = useSite();
  const p = t.pricing;
  const total = p.plans.length;
  const pad = (n) => String(n).padStart(2, '0');
  const [current, setCurrent] = useState(1);
  const [still] = useState(prefersReducedMotion);
  const outer = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);

  const priceLabel = (plan) => `${plan.from ? `${p.from} ` : ''}${plan.price} €`;

  const choose = (plan) => {
    const message = p.interest.replace('{plan}', plan.name).replace('{price}', priceLabel(plan));
    window.dispatchEvent(new CustomEvent('iomys:plan', { detail: { message } }));
  };

  useGSAP(
    () => {
      if (still) return undefined;
      const el = track.current;
      const box = outer.current;
      const shift = () => Math.max(0, el.scrollWidth - window.innerWidth);
      const size = () => {
        box.style.height = `${window.innerHeight + shift()}px`;
      };
      size();

      const move = gsap.to(el, {
        x: () => -shift(),
        ease: 'none',
        scrollTrigger: {
          trigger: box,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          invalidateOnRefresh: true,
          onRefreshInit: size,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            setCurrent(Math.min(total, Math.max(1, Math.round(self.progress * (total - 1)) + 1)));
          },
        },
      });

      gsap.utils.toArray('.pslide', el).forEach((card) => {
        gsap.fromTo(
          card,
          { rotateY: -28, rotateX: 6, scale: 0.9, autoAlpha: 0.35 },
          {
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            autoAlpha: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: move,
              start: 'left 100%',
              end: 'left 60%',
              scrub: true,
            },
          }
        );
      });

      // Keyboard users: tabbing to a plan off to the side scrolls it into view.
      const onFocus = (e) => {
        const card = e.target.closest('.pslide');
        if (!card || !move.scrollTrigger) return;
        const st = move.scrollTrigger;
        const prog = Math.min(1, Math.max(0, (card.offsetLeft - window.innerWidth * 0.2) / shift()));
        const y = st.start + prog * (st.end - st.start);
        if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true });
        else window.scrollTo(0, y);
      };
      el.addEventListener('focusin', onFocus);

      const ro = new ResizeObserver(() => ScrollTrigger.refresh());
      ro.observe(el);
      return () => {
        el.removeEventListener('focusin', onFocus);
        ro.disconnect();
        box.style.height = '';
      };
    },
    { scope: outer, dependencies: [lang, still], revertOnUpdate: true }
  );

  return (
    <section id="pricing" className="pricing">
      <div className={`work__x${still ? ' is-still' : ''}`} ref={outer}>
        <div className="work__sticky pricing__sticky">
          <div className="wrap section-head pricing__top">
            <div className="pricing__head">
              <p className="eyebrow">{p.label}</p>
              <h2 className="h2">
                <Rich text={p.title} />
              </h2>
            </div>
            <div className="pricing__side">
              <p className="lead-sm">{p.sub}</p>
              <span className="muted small work__count" aria-hidden="true">
                {pad(current)} <span className="work__of">/ {pad(total)}</span>
              </span>
            </div>
          </div>

          <div className="work__rail">
            <div className="work__track" ref={track}>
              {p.plans.map((plan, i) => (
                <div className="pslide" key={plan.id}>
                  <article className={`plan${plan.popular ? ' plan--featured' : ''}`}>
                    <div className="plan__top">
                      {/* Always rendered (empty too) so the plan names line up across cards. */}
                      <div className={`plan__tags${plan.popular || plan.holiday ? '' : ' is-empty'}`}>
                        {plan.popular && <span className="plan__tag plan__tag--popular">★ {p.popular}</span>}
                        {plan.holiday && <span className="plan__tag plan__tag--holiday">{p.holiday}</span>}
                      </div>
                      <span className="plan__num">{pad(i + 1)}</span>
                      <h3 className="plan__name">{plan.name}</h3>
                    </div>
                    <p className="plan__price">
                      {plan.from && <span className="plan__from">{p.from}</span>}
                      <span className="plan__amount">{plan.price}</span>
                      <span className="plan__currency">€{plan.from ? '+' : ''}</span>
                      {plan.was && (
                        <s className="plan__was">
                          <span className="sr-only">{p.was}: </span>
                          {plan.was} €
                        </s>
                      )}
                      {plan.was && (
                        <span className="plan__off">−{Math.round((1 - plan.price / plan.was) * 100)}%</span>
                      )}
                    </p>
                    <p className="plan__desc">{plan.desc}</p>
                    <a href="#contact" className="plan__cta" onClick={() => choose(plan)}>
                      {p.cta} <span aria-hidden="true">→</span>
                    </a>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="wrap work__progress" aria-hidden="true">
            <span className="work__bar">
              <i ref={bar} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
