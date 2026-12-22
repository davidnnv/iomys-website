import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../gsap';
import { useSite } from '../SiteContext';
import { PROJECTS } from '../data/projects';
import Rich from './Rich';

/**
 * Portfolio as a horizontal story (like the "Journey" chapters on the Jorgos
 * site): the section sticks to the screen and the project cards slide sideways
 * while you scroll down. Each card swings in from a 3D angle and straightens
 * out; a bar and counter show progress. Projects come from src/data/projects.js.
 * With reduced motion it falls back to a plain swipeable row.
 */
function ProjectCard({ project, index }) {
  const { t, lang } = useSite();
  const name = lang === 'en' && project.nameEn ? project.nameEn : project.name;
  const live = Boolean(project.url);
  const Tag = live ? 'a' : 'div';
  const linkProps = live ? { href: project.url, target: '_blank', rel: 'noreferrer' } : {};

  return (
    <Tag {...linkProps} className={`card wcard${live ? '' : ' card--static'}`} data-index={index}>
      <div className="card__media" style={{ aspectRatio: '4 / 3', background: project.bg }}>
        <img className="card__img" src={project.cover} alt={name} loading="lazy" width="1600" height="1200" />
        {live && (
          <span className="card__view" aria-hidden="true">
            {t.work.open}
          </span>
        )}
      </div>
      <div className="card__meta">
        <span className="card__name">
          {name} {live && <span className="card__arrow">↗</span>}
        </span>
        <span className="muted small">{project.type[lang]}</span>
      </div>
      <p className="card__desc">{project.desc[lang]}</p>
      <span className={`card__status${live ? ' is-live' : ''}`}>
        {live ? t.work.live : t.work.soon}
        {live && (
          <svg className="card__status-icon" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
    </Tag>
  );
}

const FIRST = 5; // projects in the row before "View all projects"

export default function Work() {
  const { t, lang } = useSite();
  const [all, setAll] = useState(false);
  const shown = all ? PROJECTS : PROJECTS.slice(0, FIRST);
  const hidden = PROJECTS.length - shown.length;
  const total = shown.length;
  const pad = (n) => String(n).padStart(2, '0');
  const [current, setCurrent] = useState(1);
  const [still] = useState(prefersReducedMotion);
  const outer = useRef(null);

  // Show the rest of the projects in the same row; focus the first new one.
  const showAll = () => {
    setAll(true);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      track.current?.querySelectorAll('.wslide')[FIRST]?.querySelector('a, button, [tabindex]')?.focus({ preventScroll: true });
    }));
  };
  const track = useRef(null);
  const bar = useRef(null);

  useGSAP(
    () => {
      if (still) return undefined;
      const el = track.current;
      const box = outer.current;
      const shift = () => Math.max(0, el.scrollWidth - window.innerWidth);
      // The section is as tall as the sideways distance, so scrolling down
      // through it moves the row from the first card to the last one.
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

      // Cards (and the closing call to action) swing in from a 3D angle.
      gsap.utils.toArray('.wslide', el).forEach((card) => {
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
              end: 'left 55%',
              scrub: true,
            },
          }
        );
      });

      // Keyboard users: tabbing to a card that is off to the side scrolls the
      // page to where that card is in view.
      const onFocus = (e) => {
        const card = e.target.closest('.wslide');
        if (!card || !move.scrollTrigger) return;
        const st = move.scrollTrigger;
        const p = Math.min(1, Math.max(0, (card.offsetLeft - window.innerWidth * 0.2) / shift()));
        const y = st.start + p * (st.end - st.start);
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
    { scope: outer, dependencies: [lang, still, all], revertOnUpdate: true }
  );

  return (
    <section id="work" className="work">
      <div className={`work__x${still ? ' is-still' : ''}`} ref={outer}>
        <div className="work__sticky">
          <div className="wrap section-head work__head">
            <h2 className="h2">
              <Rich text={t.work.title} />
            </h2>
            <span className="muted small work__count" aria-hidden="true">
              {pad(current)} <span className="work__of">/ {pad(PROJECTS.length)}</span>
            </span>
          </div>

          <div className="work__rail">
            <div className="work__track" id="work-track" ref={track}>
              {shown.map((p, i) => (
                <div className="wslide" key={p.id}>
                  <ProjectCard project={p} index={i} />
                </div>
              ))}
              {hidden > 0 && (
                <div className="wslide wslide--more">
                  <button type="button" className="work__morecard" onClick={showAll} aria-controls="work-track">
                    <span className="work__morecard-count">+{hidden}</span>
                    <span className="work__morecard-title">{t.work.moreTitle.replace('{n}', hidden)}</span>
                    <span className="btn btn--outline work__morecard-btn">
                      {t.work.showAll} <span aria-hidden="true">→</span>
                    </span>
                  </button>
                </div>
              )}
              <div className="wslide wslide--cta">
                <a href="#contact" className="work__cta">
                  <span className="work__cta-title">
                    <Rich text={t.work.ctaTitle} />
                  </span>
                  <span className="work__cta-text">{t.work.ctaText}</span>
                  <span className="btn btn--solid work__cta-btn">{t.work.ctaBtn} →</span>
                </a>
              </div>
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
