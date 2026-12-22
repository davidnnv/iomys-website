// All site copy, in Macedonian (default) and English.
// Words wrapped in *asterisks* are rendered in the italic serif accent font.

export const translations = {
  mk: {
    nav: { work: 'Проекти', services: 'Услуги', pricing: 'Цени', about: 'За нас', contact: 'Контакт' },
    a11y: { lang: 'Switch language to English', theme: 'Промени тема', menu: 'Мени', close: 'Затвори мени' },

    hero: {
      eyebrow: 'Работилница за софтвер низ целиот свет',
      lines: ['IOMYS е работилница за софтвер', 'што гради *дигитални производи*', 'за модерни бизниси.'],
      sub: 'Развиваме мобилни апликации, веб апликации, бизнис веб-страници и landing страници — брзи, сигурни и изградени да растат заедно со вашиот бизнис.',
      scroll: 'Скролај надолу',
    },

    work: {
      title: 'Неколку од нашите *проекти*',
      open: 'Отвори',
      live: 'Види во живо',
      soon: 'Наскоро онлајн',
      ctaTitle: 'Следниот проект може да биде *вашиот.*',
      ctaText: 'Кажете ни што ви треба и ќе ви одговориме со идеја и понуда.',
      ctaBtn: 'Ајде да разговараме',
      showAll: 'Види ги сите проекти',
      moreTitle: 'Уште {n} проекти',
      showLess: 'Прикажи помалку',
    },

    clients: { label: 'Некои од нашите клиенти', more: '*100+* други' },

    about: {
      label: 'За нас',
      text: 'Тим од *инженери* и *дизајнери* што гради веб-страници, апликации и дигитални производи на кои бизнисите *можат да се потпрат.*',
      cta: 'Нашиот процес',
    },

    fig: {
      statement: 'Веруваме дека најдобрите дигитални производи се раѓаат таму каде што се среќаваат *дизајнот и кодот.*',
      body: 'Секој проект го започнуваме со разбирање на вашиот бизнис и корисници, а го завршуваме со производ што изгледа одлично и работи беспрекорно — на секој екран.',
      left: 'ДИЗАЈН',
      right: 'КОД',
      alt: 'Две линиски сфери што се допираат: дизајн и код',
    },

    services: {
      label: 'Што работиме',
      sub: 'Четири услуги, еден тим',
      title: 'Пред сè, градиме *апликации* и *веб-страници.*',
      items: [
        { title: 'Мобилни *апликации*', text: 'Апликации за телефон што вашите корисници ги отвораат секој ден — од идеја и дизајн до објава.' },
        { title: 'Веб *апликации*', text: 'Платформи, панели и онлајн продавници по мерка — со најава, база на податоци и функции што ви требаат.' },
        { title: 'Бизнис *веб-страници*', text: 'Брзи, двојазични сајтови со повеќе страници што го претставуваат вашиот бизнис и носат нови клиенти.' },
        { title: 'Landing *страници*', text: 'Една страница, една цел — за производ, услуга, кампања или настан.' },
      ],
    },

    pricing: {
      label: 'Цени',
      title: 'Јасни *цени* за почеток.',
      sub: 'Божиќни цени: системот за резервации и системот за групни тренинзи сега се 150 € наместо 200 €, со 25% попуст. Конечната цена зависи од обемот на проектот.',
      from: 'од',
      popular: 'Популарно',
      holiday: 'Божиќна цена',
      was: 'Претходна цена',
      cta: 'Побарај понуда',
      interest: 'Ме интересира: {plan} ({price}).',
      plans: [
        { id: 'business', name: 'Бизнис веб-страница', price: 250, desc: 'Веб-страница со повеќе страници за бизнис што сака сериозно онлајн присуство.' },
        { id: 'app', name: 'Апликација', price: 500, from: true, popular: true, desc: 'Мобилна или веб апликација по мерка, со најава, база на податоци и функции што ви требаат.' },
        { id: 'custom', name: 'Custom софтверски програм', price: 980, from: true, desc: 'Програм по мерка за бизниси и администрации: евиденции, документи, корисници со различни улоги и извештаи, сè на едно место.' },
        { id: 'booking', name: 'Систем за резервации', price: 150, was: 200, holiday: true, desc: 'Онлајн закажување термини за мали бизниси: салони, ординации, сервиси. Слободни термини во реално време, потврда и админ панел.' },
        { id: 'gym', name: 'Систем за групни тренинзи', price: 150, was: 200, holiday: true, popular: true, desc: 'За теретани: распоред на групни тренинзи и резервација на место, со лични акаунти за членовите. Лозинките се хеширани и никој не може да ги види.' },
        { id: 'website', name: 'Веб-страница', price: 200, desc: 'Едноставна веб-страница или landing страница за вашиот бизнис, производ или настан.' },
      ],
    },

    process: {
      title: 'Нашиот *процес*',
      sub: 'Од првата идеја до лансирањето — јасен и транспарентен процес.',
      steps: [
        { title: 'Поставување темели', text: 'Ги запознаваме вашиот бизнис, корисниците и целите и поставуваме јасен план.' },
        { title: 'Обликување', text: 'Wireframes и дизајн на интерфејсот, обликувани околу вашиот бренд.' },
        { title: 'Градење', text: 'Брз, респонзивен и пристапен код, изграден да трае.' },
        { title: 'Лансирање и раст', text: 'Лансираме заедно, а потоа го одржуваме и надградуваме производот како што расте вашиот бизнис.' },
      ],
    },

    faq: {
      label: 'Прашања',
      title: 'Најчести *прашања*',
      sub: 'Не го најдовте одговорот? Пишете ни и ќе ви одговориме во рок од еден работен ден.',
      items: [
        { q: 'Колку чини изработка на веб-страница или апликација?', a: 'Едноставна веб-страница чини 200 €, бизнис веб-страница 250 €, апликација од 500 €, custom софтверски програм од 980 €, а систем за резервации и систем за групни тренинзи за теретани (само групни тренинзи и акаунти) 150 € (божиќна цена, наместо 200 €). Конечната цена зависи од обемот, па по кратка средба ви праќаме точна понуда, без обврска.' },
        { q: 'Колку време трае изработката?', a: 'Веб-страница или landing страница обично е готова за 1 до 2 недели, бизнис веб-страница за 2 до 4 недели, а апликациите и софтверот по мерка за 1 до 3 месеци. Точниот рок го пишуваме во понудата.' },
        { q: 'Што ми треба за да започнеме?', a: 'Доволно е да ни кажете што ви треба и за кого е. Ако имате лого, текстови и фотографии, одлично. Ако немате, ќе ви помогнеме да ги подготвиме.' },
        { q: 'Дали страницата ќе работи добро на телефон?', a: 'Да. Секој проект го градиме и тестираме за телефон, таблет и компјутер, со брзо вчитување и јасна навигација.' },
        { q: 'Дали сајтот може да биде на македонски и на англиски?', a: 'Да. Повеќето наши проекти се двојазични, а може да се додадат и други јазици.' },
        { q: 'Дали се грижите за доменот и хостингот?', a: 'Да. Го поставуваме доменот (.mk, .com или друг), хостингот и SSL сертификатот, а трошоците за нив ви ги кажуваме однапред.' },
        { q: 'Колку се безбедни вашите апликации?', a: 'Безбедноста ја градиме од првиот ден, не ја додаваме на крај. Лозинките никогаш не се чуваат како текст: се хешираат, па ниту ние ниту некој друг не може да ги прочита. Секоја врска оди преку HTTPS. Во базата поставуваме правила на ниво на секој ред (Row Level Security), па секој корисник ги гледа само своите податоци, а админ функциите се достапни само на админите. Тајните клучеви никогаш не стојат во прелистувачот, а важните операции (резервации, плаќања, промени) се проверуваат на серверот. Користиме проверени сервиси за најава и бази, наместо сопствени решенија, и редовно ги ажурираме.' },
        { q: 'Дали ќе можам сам да ја менувам содржината?', a: 'Ако ви треба, правиме админ панел во кој сами менувате цени, услуги, термини или објави, без да пишувате код.' },
        { q: 'Што се случува по лансирањето?', a: 'Не исчезнуваме. Нудиме одржување, ажурирања, нови функции и бекапи, по договор месечно или по потреба.' },
        { q: 'Дали работите со клиенти надвор од Македонија?', a: 'Да. Базирани сме во Скопје, а работиме и со клиенти од регионот, Европа и Америка. На пример, правиме системи за теретани во Хрватска и во САД.' },
      ],
    },

    where: {
      label: 'Каде работиме',
      text: 'Базирани сме во Скопје, а работиме со клиенти од целиот свет.',
      platforms: 'Платформи со кои соработуваме',
      alt: 'Линиски глобус',
    },

    contact: {
      label: 'Контакт',
      title: 'Да го *изградиме* вашиот следен производ?',
      sub: 'Кажете ни за вашиот проект и ќе ви одговориме наскоро.',
      direct: 'Или пишете ни директно:',
      name: 'Име',
      email: 'Е-пошта',
      message: 'Порака',
      phName: 'Вашето име',
      phMessage: 'Кажете ни за вашиот проект…',
      send: 'Испрати порака',
      sending: 'Се праќа…',
      errEmail: 'Внесете валидна е-пошта.',
      errMessage: 'Напишете кратка порака.',
      errSend: 'Пораката не беше испратена. Обидете се повторно или пишете ни директно.',
      thanksTitle: 'Благодариме!',
      thanksText: 'Пораката е испратена. Ќе ви одговориме наскоро.',
      again: 'Испрати нова порака',
    },

    footer: {
      where: 'Каде работиме',
      city: 'Скопје, Северна Македонија',
      world: 'Работиме со клиенти ширум светот',
      hello: 'Контактирајте нè',
      follow: 'Следете нè',
    },
  },

  en: {
    nav: { work: 'Work', services: 'Services', pricing: 'Pricing', about: 'About', contact: 'Let’s talk' },
    a11y: { lang: 'Префрли на македонски', theme: 'Switch theme', menu: 'Menu', close: 'Close menu' },

    hero: {
      eyebrow: 'Software Workshop across the globe',
      lines: ['IOMYS is a software workshop', 'building *digital products*', 'for modern businesses.'],
      sub: 'We build mobile apps, web apps, business websites and landing pages — fast, reliable and built to grow with your business.',
      scroll: 'Scroll to explore',
    },

    work: {
      title: 'Some of our *work*',
      open: 'Open',
      live: 'View live',
      soon: 'Online soon',
      ctaTitle: 'Your project could be *next.*',
      ctaText: 'Tell us what you need and we’ll come back with an idea and a quote.',
      ctaBtn: 'Let’s talk',
      showAll: 'View all projects',
      moreTitle: '{n} more projects',
      showLess: 'Show less',
    },

    clients: { label: 'Some of our clients', more: '*100+* more' },

    about: {
      label: 'About',
      text: 'A team of *engineers* and *designers* building websites, apps and digital products that businesses *can rely on.*',
      cta: 'Our process',
    },

    fig: {
      statement: 'We believe the best digital products are born where *design and code* meet.',
      body: 'We start every project by understanding your business and your users, and finish with a product that looks great and works flawlessly — on every screen.',
      left: 'DESIGN',
      right: 'CODE',
      alt: 'Two touching line-art spheres: design and code',
    },

    services: {
      label: 'What we do',
      sub: 'Four services, one team',
      title: 'First and foremost, we build *apps* and *websites.*',
      items: [
        { title: 'Mobile *Apps*', text: 'Phone apps your users open every day — from idea and design to launch.' },
        { title: 'Web *Apps*', text: 'Custom platforms, dashboards and online stores — with sign-in, a database and the features you need.' },
        { title: 'Business *Websites*', text: 'Fast, bilingual multi-page websites that present your business and bring in new clients.' },
        { title: 'Landing *Pages*', text: 'One page, one goal — for a product, service, campaign or event.' },
      ],
    },

    pricing: {
      label: 'Pricing',
      title: 'Clear *pricing* to start with.',
      sub: 'Christmas prices: the booking system and the gym group classes system are now €150 instead of €200, a 25% discount. The final price depends on the scope of the project.',
      from: 'from',
      popular: 'Popular',
      holiday: 'Christmas price',
      was: 'Previous price',
      cta: 'Get a quote',
      interest: 'I’m interested in: {plan} ({price}).',
      plans: [
        { id: 'business', name: 'Business Website', price: 250, desc: 'A multi-page website for a business that wants a serious online presence.' },
        { id: 'app', name: 'Application', price: 500, from: true, popular: true, desc: 'A custom mobile or web app, with sign-in, a database and the features you need.' },
        { id: 'custom', name: 'Custom Software', price: 980, from: true, desc: 'Software built for businesses and administrations: records, documents, users with different roles and reports, all in one place.' },
        { id: 'booking', name: 'Booking System', price: 150, was: 200, holiday: true, desc: 'Online booking for small businesses: salons, clinics, repair shops. Live availability, confirmations and an admin panel.' },
        { id: 'gym', name: 'Gym Group Classes System', price: 150, was: 200, holiday: true, popular: true, desc: 'For gyms: group class schedule and spot booking, with personal member accounts. Passwords are hashed and nobody can see them.' },
        { id: 'website', name: 'Website', price: 200, desc: 'A simple website or landing page for your business, product or event.' },
      ],
    },

    process: {
      title: 'Our *process*',
      sub: 'From the first idea to launch day — a clear, transparent process.',
      steps: [
        { title: 'Laying the groundwork', text: 'We learn your business, your users and your goals, and set a clear plan.' },
        { title: 'Shaping the design', text: 'Wireframes and interface design, shaped around your brand.' },
        { title: 'Building it right', text: 'Fast, responsive, accessible code, built to last.' },
        { title: 'Launch & grow', text: 'We launch together, then maintain and evolve the product as your business grows.' },
      ],
    },

    faq: {
      label: 'Questions',
      title: 'Frequently asked *questions*',
      sub: 'Didn’t find your answer? Write to us and we’ll reply within one working day.',
      items: [
        { q: 'How much does a website or an app cost?', a: 'A simple website costs €200, a business website €250, an application from €500, custom software from €980, and a booking system or a gym group classes system (group classes and accounts only) €150 (Christmas price, down from €200). The final price depends on the scope, so after a short call we send you an exact quote, with no obligation.' },
        { q: 'How long does it take?', a: 'A website or landing page is usually ready in 1 to 2 weeks, a business website in 2 to 4 weeks, and custom apps and software in 1 to 3 months. We put the exact timeline in the quote.' },
        { q: 'What do I need to get started?', a: 'Just tell us what you need and who it is for. If you have a logo, copy and photos, great. If not, we’ll help you prepare them.' },
        { q: 'Will it work well on phones?', a: 'Yes. We build and test every project for phones, tablets and desktops, with fast loading and clear navigation.' },
        { q: 'Can the site be in Macedonian and English?', a: 'Yes. Most of our projects are bilingual, and more languages can be added.' },
        { q: 'Do you take care of the domain and hosting?', a: 'Yes. We set up the domain (.mk, .com or another), the hosting and the SSL certificate, and tell you their costs upfront.' },
        { q: 'How secure are your apps?', a: 'We build security in from day one instead of adding it at the end. Passwords are never stored as text: they are hashed, so neither we nor anyone else can read them. Every connection runs over HTTPS. In the database we set row-level rules (Row Level Security), so each user sees only their own data and admin features are open only to admins. Secret keys never sit in the browser, and important actions (bookings, payments, changes) are checked on the server. We use proven services for sign-in and databases instead of home-made ones, and keep them up to date.' },
        { q: 'Will I be able to edit the content myself?', a: 'If you need it, we build an admin panel where you change prices, services, bookings or posts yourself, without writing code.' },
        { q: 'What happens after launch?', a: 'We don’t disappear. We offer maintenance, updates, new features and backups, monthly or as needed.' },
        { q: 'Do you work with clients outside North Macedonia?', a: 'Yes. We’re based in Skopje and work with clients across the region, Europe and America. For example, we build systems for gyms in Croatia and the US.' },
      ],
    },

    where: {
      label: 'Where we work',
      text: 'Based in Skopje, working with clients all over the world.',
      platforms: 'Platforms we work with',
      alt: 'Line-art globe',
    },

    contact: {
      label: 'Contact',
      title: 'Shall we *build* your next product?',
      sub: 'Tell us about your project and we’ll get back to you soon.',
      direct: 'Or email us directly:',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      phName: 'Your name',
      phMessage: 'Tell us about your project…',
      send: 'Send message',
      sending: 'Sending…',
      errEmail: 'Please enter a valid email.',
      errMessage: 'Please write a short message.',
      errSend: 'Your message could not be sent. Please try again or email us directly.',
      thanksTitle: 'Thank you!',
      thanksText: 'Your message has been sent. We’ll get back to you soon.',
      again: 'Send another message',
    },

    footer: {
      where: 'Where we work',
      city: 'Skopje, North Macedonia',
      world: 'Working with clients worldwide',
      hello: 'Contact us',
      follow: 'Follow',
    },
  },
};

export const CONTACT_EMAIL = 'iomysagency@gmail.com';
