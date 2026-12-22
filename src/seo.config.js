// Each language has its own address: / is English (the default), /mk/ is Macedonian.
// vite.config.js builds one index.html per language from this, and SiteContext
// keeps the address bar in sync when the visitor switches language.
export const SITE = 'https://iomys.mk';

export const PAGES = {
  en: {
    path: '/',
    locale: 'en_US',
    title: 'IOMYS — Websites, Web & Mobile Apps | Skopje, North Macedonia',
    desc: 'IOMYS is a software workshop in Skopje, North Macedonia: websites, web apps, mobile apps and custom software for businesses. Websites from €200. Ask for a free quote.',
    og: 'Engineering digital products for modern businesses.',
  },
  mk: {
    path: '/mk/',
    locale: 'mk_MK',
    title: 'IOMYS — Изработка на веб-страници и апликации | Скопје',
    desc: 'IOMYS е работилница за софтвер од Скопје: изработка на веб-страници, веб апликации, мобилни апликации и софтвер по мерка за бизниси. Веб-страница од 200 €. Побарајте бесплатна понуда.',
    og: 'Градиме дигитални производи за модерни бизниси.',
  },
};

export const langPath = (l) => PAGES[l].path;
export const langFromPath = (p) => (/^\/mk(\/|$)/.test(p) ? 'mk' : 'en');
