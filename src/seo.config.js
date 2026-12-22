// Each language has its own address: / is English (the default), /mk/ is Macedonian.
// vite.config.js builds one index.html per language from this, and SiteContext
// keeps the address bar in sync when the visitor switches language.
export const SITE = 'https://iomys.mk';

export const PAGES = {
  en: {
    path: '/',
    locale: 'en_US',
    title: 'IOMYS — Software Workshop',
    desc: 'IOMYS is a software workshop from Skopje, North Macedonia. We build digital products for modern businesses: websites, web and mobile apps, UI/UX design.',
    og: 'Engineering digital products for modern businesses.',
  },
  mk: {
    path: '/mk/',
    locale: 'mk_MK',
    title: 'IOMYS — Работилница за софтвер',
    desc: 'IOMYS е работилница за софтвер од Скопје. Градиме дигитални производи за модерни бизниси: веб-страници, веб и мобилни апликации, UI/UX дизајн.',
    og: 'Градиме дигитални производи за модерни бизниси.',
  },
};

export const langPath = (l) => PAGES[l].path;
export const langFromPath = (p) => (/^\/mk(\/|$)/.test(p) ? 'mk' : 'en');
