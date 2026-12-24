// Portfolio projects, in the order they appear on the site.
// To add a project: put a 1600×1200 cover in public/images/work/ and add an entry here.
// `url` is optional — leave it null for a project that isn't online yet.

export const PROJECTS = [
  {
    id: 'mama-baby',
    name: 'MAMA & BABY',
    cover: '/images/work/mama-baby.webp',
    bg: '#FBE6EA',
    url: 'https://mama-baby.iomys.mk',
    type: { mk: 'Мобилна апликација', en: 'Mobile App' },
    desc: {
      mk: 'Дигитален асистент за нови мајки: тракер за бебето, форум, совети и асистент што ги знае податоците за бебето.',
      en: 'A digital assistant for new mothers: baby tracker, forum, tips and an assistant that knows the baby’s data.',
    },
  },
  {
    id: 'jorgos',
    name: 'Jorgos Mitropetros',
    cover: '/images/work/jorgos.webp',
    bg: '#0B0809',
    url: 'https://jorgos.iomys.mk',
    type: { mk: 'Веб-страница · DJ', en: 'Website · DJ' },
    desc: {
      mk: 'Официјален сајт за DJ и продуцент: 3D винил плоча што реагира на звук, сетови во живо, музички плеер, хронологија на настапи и форма за букинг.',
      en: 'Official site for a DJ and producer: a 3D vinyl record that reacts to sound, live sets, a music player, a timeline of shows and a booking form.',
    },
  },
  {
    id: 'roster',
    name: 'Roster',
    cover: '/images/work/roster.webp',
    bg: '#0E0E10',
    url: 'https://roster.iomys.mk',
    type: { mk: 'Custom апликација · Веб-страница', en: 'Custom app · Website' },
    desc: {
      mk: 'Софтвер за теретани: членови и членарини, влез со QR код, ормарчиња и каса, апликација за членовите и веб-страница за продажба.',
      en: 'Gym management software: members and memberships, QR check-in, lockers and till, a member app and a sales website.',
    },
  },
  {
    id: 'nolmts',
    name: 'noLMTS',
    cover: '/images/work/nolmts.webp',
    bg: '#0D071C',
    url: 'https://nolmts-zg.onrender.com',
    type: { mk: 'Веб-страница · 3D', en: 'Website · 3D' },
    desc: {
      mk: 'Сајт за теретана во Загреб: 3D неонски знак што го следи глувчето, лебдечки тегови, HR/EN и влез во теретаната со Roster.',
      en: 'A site for a gym in Zagreb: a 3D neon sign that follows the cursor, floating plates, HR/EN and gym entry with Roster.',
    },
  },
  {
    id: 'sole-district',
    name: 'SOLE DISTRICT',
    cover: '/images/work/sole-district.webp',
    bg: '#0A0A0A',
    url: 'https://sole-district.iomys.mk',
    type: { mk: 'Онлајн продавница', en: 'Online store' },
    desc: {
      mk: 'Продавница за патики: Nike, Jordan и New Balance по нарачка, филтри по бренд и големина, кошничка и нарачка во неколку чекори.',
      en: 'A sneaker store: Nike, Jordan and New Balance by preorder, filters by brand and size, a cart and checkout in a few steps.',
    },
  },
  {
    id: 'zelenika',
    name: 'Zelenika Beer Garden',
    cover: '/images/work/zelenika.webp',
    bg: '#04120A',
    url: 'https://zelenika.iomys.mk',
    type: { mk: 'Веб апликација · Резервации', en: 'Web App · Table bookings' },
    desc: {
      mk: 'Пивска градина на Средно Водно: 3D приказ на Водно, онлајн резервации на маси и админ панел со push известувања.',
      en: 'A beer garden on Middle Vodno: a 3D view of the mountain, online table bookings and an admin panel with push notifications.',
    },
  },
  {
    id: 'moe-milenice',
    name: 'Мое Милениче',
    nameEn: 'Moe Milenice',
    cover: '/images/work/moe-milenice.webp',
    bg: '#F7F1E6',
    url: 'https://moe-milenice.iomys.mk',
    type: { mk: 'Веб апликација · Онлајн закажување', en: 'Web App · Online booking' },
    desc: {
      mk: 'Груминг салон во Скопје: онлајн закажување во реално време, админ панел со известувања и 3D анимации.',
      en: 'A grooming salon in Skopje: real-time online booking, an admin panel with notifications and 3D animations.',
    },
  },
  {
    id: 'zalak',
    name: 'Залак',
    nameEn: 'Zalak',
    cover: '/images/work/zalak.webp',
    bg: '#E2EEE5',
    url: 'https://zalak.iomys.mk',
    type: { mk: 'Веб апликација', en: 'Web App' },
    desc: {
      mk: 'Дневник за исхрана: калории и макроа, вода, тежина и неделни анализи, на македонски и англиски.',
      en: 'A food diary: calories and macros, water, weight and weekly insights, in Macedonian and English.',
    },
  },
  {
    id: 'set-union',
    name: 'SET-UNION',
    cover: '/images/work/set-union.webp',
    bg: '#EEEBE4',
    url: 'https://set-union.iomys.mk',
    type: { mk: 'Бизнис веб-страница', en: 'Business Website' },
    desc: {
      mk: 'Нов двојазичен сајт за застапник на индустриски бои и лакови од Скопје.',
      en: 'A new bilingual website for a Skopje distributor of industrial paints and coatings.',
    },
  },
  {
    id: 'hair-studio-magic',
    name: 'Hair Studio MAGIC',
    cover: '/images/work/hair-studio-magic.webp',
    bg: '#0B0A08',
    url: 'https://magic.iomys.mk',
    type: { mk: 'Бизнис веб-страница', en: 'Business Website' },
    desc: {
      mk: 'Сајт за студио за фризури, боење и шминка во Струмица, со портфолио и закажување термин.',
      en: 'A website for a hair, colour and make-up studio in Strumica, with a portfolio and booking.',
    },
  },
];
