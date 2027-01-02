'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const BASE_URL = 'https://foxhole.gamewikihub.com';
const APP = require.resolve('./js/app.js');
const PARTIAL_DIR = path.join(ROOT, 'partials');

const DATA_CHUNKS = [
  'core',
  'static-pages',
  'guides',
  'factions',
  'logistics',
  'combat',
  'weapons',
  'vehicles',
  'artillery',
  'building',
  'facilities',
  'naval',
  'airborne',
  'maps',
  'search-index'
];

function mkEl(id) {
  return {
    id,
    _html: '',
    _text: '',
    value: '',
    hidden: false,
    attributes: {},
    classList: { add() {}, remove() {}, toggle() { return false; }, contains() { return false; } },
    style: {},
    set innerHTML(v) { this._html = String(v); },
    get innerHTML() { return this._html; },
    set textContent(v) { this._text = String(v); },
    get textContent() { return this._text; },
    setAttribute(k, v) { this.attributes[k] = String(v); },
    getAttribute(k) { return this.attributes[k] || null; },
    addEventListener() {},
    appendChild() {},
    remove() {},
    focus() {},
    scrollIntoView() {},
    closest() { return null; },
    querySelector() { return mkEl('nested'); },
    querySelectorAll() { return []; }
  };
}

const els = {};
[
  'main', 'sidenav', 'sidebar', 'sitefooter', 'jsonld', 'searchBtn', 'searchClose',
  'searchOverlay', 'searchInput', 'searchResults', 'navToggle', 'navScrim'
].forEach((id) => { els[id] = mkEl(id); });

const metaStore = {
  title: '',
  description: '',
  canonical: '',
  ogTitle: '',
  ogDescription: '',
  ogUrl: ''
};
const bodyClassSet = new Set();
const bodyMock = {
  classList: {
    add(name) { bodyClassSet.add(name); },
    remove(name) { bodyClassSet.delete(name); },
    toggle(name, force) {
      const shouldAdd = force === undefined ? !bodyClassSet.has(name) : !!force;
      if (shouldAdd) bodyClassSet.add(name);
      else bodyClassSet.delete(name);
      return shouldAdd;
    },
    contains(name) { return bodyClassSet.has(name); }
  }
};

function elById(id) {
  if (!els[id]) els[id] = mkEl(id);
  return els[id];
}

function metaEl(key) {
  return {
    setAttribute(attr, value) {
      if (attr === 'content' || attr === 'href') metaStore[key] = String(value);
    },
    getAttribute(attr) {
      if (attr === 'content' || attr === 'href') return metaStore[key] || '';
      return null;
    }
  };
}

let CURRENT = '/';
global.document = {
  documentElement: { style: { setProperty() {} } },
  body: bodyMock,
  getElementById: elById,
  createElement: () => mkEl('created'),
  addEventListener() {},
  querySelector(selector) {
    if (selector === 'meta[name="description"]') return metaEl('description');
    if (selector === 'link[rel="canonical"]') return metaEl('canonical');
    if (selector === 'meta[property="og:title"]') return metaEl('ogTitle');
    if (selector === 'meta[property="og:description"]') return metaEl('ogDescription');
    if (selector === 'meta[property="og:url"]') return metaEl('ogUrl');
    if (selector.startsWith('#')) return elById(selector.slice(1));
    return mkEl('query');
  },
  querySelectorAll() { return []; },
  get activeElement() { return { tagName: 'BODY' }; },
  set title(v) { metaStore.title = String(v); },
  get title() { return metaStore.title; }
};

global.window = {
  WikiData: {},
  adsbygoogle: null,
  addEventListener() {},
  scrollTo() {}
};
global.history = { pushState() {} };
global.location = {
  get pathname() { return CURRENT; },
  origin: BASE_URL
};
global.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
global.setTimeout = (fn) => fn();

DATA_CHUNKS.forEach((chunk) => require(`./js/data/${chunk}.js`));
require('./js/data.js');
const D = window.WikiData;
const DELIVERY_ROUTE = '/logistics/scrap-to-frontline';
window.dispatchSheet = readPartial('delivery');

function buildSearchIndex() {
  const index = [];
  (D.sections || []).forEach((section) => {
    index.push({
      id: section.key,
      route: '/' + section.key,
      title: section.label,
      eyebrow: 'Section',
      sectionKey: section.key,
      kind: 'index',
      desc: section.blurb
    });
    (D[section.key] || []).forEach((page) => {
      index.push({
        id: section.key + '/' + page.slug,
        route: '/' + section.key + '/' + page.slug,
        title: page.title,
        eyebrow: section.label,
        sectionKey: section.key,
        kind: 'detail',
        desc: page.searchDescription || page.tagline || page.summary
      });
    });
  });
  Object.keys(D.staticPages || {}).forEach((slug) => {
    const page = D.staticPages[slug];
    index.push({
      id: slug,
      route: '/' + slug,
      title: page.title,
      eyebrow: 'Manual',
      sectionKey: 'static',
      kind: 'static',
      desc: page.tagline || page.summary
    });
  });
  index.push({
    id: 'updates',
    route: '/updates',
    title: 'Updates',
    eyebrow: 'Manual',
    sectionKey: 'static',
    kind: 'updates',
    desc: 'Aircraft and anti-air roles in Updates 68 and 64.'
  });
  index.push({
    id: 'tips',
    route: '/tips',
    title: 'Field Tips',
    eyebrow: 'Manual',
    sectionKey: 'static',
    kind: 'tips',
    desc: 'Pick a rifle kit, stop bleeding and count how many respawns a base can supply.'
  });
  index.push({
    id: 'home',
    route: '/',
    title: 'Foxhole Field Manual',
    eyebrow: 'Home',
    sectionKey: 'home',
    kind: 'home',
    desc: D.site.tagline
  });
  return index;
}

D.searchIndex = buildSearchIndex();
fs.writeFileSync(path.join(ROOT, 'js/data/search-index.js'), `(function(root){\n  root.WikiData = root.WikiData || {};\n  root.WikiData.searchIndex = ${JSON.stringify(D.searchIndex, null, 2)};\n})(typeof window !== 'undefined' ? window : globalThis);\n`);

function stripTags(s) {
  return String(s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function escText(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escAttr(s) {
  return escText(s).replace(/"/g, '&quot;');
}

function renderRoute(route) {
  CURRENT = route;
  Object.keys(els).forEach((id) => {
    els[id]._html = '';
    els[id]._text = '';
    els[id].value = '';
    els[id].hidden = false;
  });
  Object.keys(metaStore).forEach((k) => { metaStore[k] = ''; });
  delete require.cache[APP];
  require('./js/app.js');
  return {
    title: metaStore.title,
    description: metaStore.description,
    canonical: metaStore.canonical,
    ogTitle: metaStore.ogTitle,
    ogDescription: metaStore.ogDescription,
    ogUrl: metaStore.ogUrl,
    jsonld: els.jsonld._text,
    nav: els.sidenav._html,
    main: els.main._html,
    sidebar: els.sidebar._html,
    footer: els.sitefooter._html
  };
}

function routeList() {
  const routes = new Set(['/']);
  Object.keys(D.staticPages || {}).forEach((slug) => routes.add('/' + slug));
  routes.add('/updates');
  routes.add('/tips');
  (D.sections || []).forEach((section) => {
    routes.add('/' + section.key);
    (D[section.key] || []).forEach((page) => routes.add('/' + section.key + '/' + page.slug));
  });
  routes.add('/404');
  return Array.from(routes).sort((a, b) => a.localeCompare(b));
}

function scriptTags() {
  const chunks = DATA_CHUNKS
    .map((chunk) => `    <script src="/js/data/${chunk}.js"></script>`)
    .join('\n');
  return `${chunks}\n    <script src="/js/data.js"></script>\n    <script src="/js/app.js"></script>`;
}

function readPartial(name) {
  return fs.readFileSync(path.join(PARTIAL_DIR, `${name}.html`), 'utf8').trim();
}

function renderPartial(name, values) {
  return readPartial(name).replace(/\{\{(\w+)\}\}/g, (_m, key) => values[key] == null ? '' : values[key]);
}

function pageHtml(route, rendered) {
  const title = rendered.title || `${D.site.name}`;
  const description = rendered.description || D.site.description;
  const canonical = rendered.canonical || BASE_URL + (route === '/404' || route.endsWith('/') || route.endsWith('.html') ? route : route + '/');
  const ogTitle = rendered.ogTitle || title;
  const ogDescription = rendered.ogDescription || description;
  const ogUrl = rendered.ogUrl || canonical;
  const jsonld = rendered.jsonld || JSON.stringify({
    '@context': 'https://schema.org',
    '@type': route === '/' ? 'WebSite' : 'WebPage',
    name: title,
    description,
    url: canonical,
    isPartOf: { '@type': 'WebSite', name: D.site.name, url: BASE_URL + '/' }
  });
  const home = route === '/';
  const header = renderPartial('header', {}).replace('<div class="topbar-actions">', (actions) =>
    home ? actions + '<a class="section-jump" href="#sidenav">Sections</a>' : actions
  );
  const sidebars = renderPartial('sidebar', {
    nav: rendered.nav,
    sidebar: rendered.sidebar
  });
  const footer = renderPartial('footer', { footer: rendered.footer });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escText(title)}</title>
  <meta name="description" content="${escAttr(description)}" />
  <link rel="canonical" href="${escAttr(canonical)}" />${route === '/' ? '\n  <link rel="alternate" type="application/rss+xml" title="GameWikiHub news" href="https://gamewikihub.com/news/feed.xml" />' : ''}
  ${route === '/404' ? '<meta name="robots" content="noindex, follow" />\n  ' : ''}<meta name="theme-color" content="#0d1117" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${escAttr(D.site.name)}" />
  <meta property="og:title" content="${escAttr(ogTitle)}" />
  <meta property="og:description" content="${escAttr(ogDescription)}" />
  <meta property="og:url" content="${escAttr(ogUrl)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <script type="application/ld+json" id="jsonld">${jsonld}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Inter:wght@400;500;600&family=Roboto+Mono:wght@400;500&display=swap" rel="stylesheet" />
  ${route === DELIVERY_ROUTE ? '<link rel="stylesheet" href="/css/delivery.css" /><script defer src="/js/delivery.js"></script>' : ['/', '/updates', '/404', '/about', '/privacy-policy', '/contact'].includes(route) ? '' : '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1319817671788428" crossorigin="anonymous"></script>'}
  <style>
    svg{display:block;max-width:100%;flex:none}
    .brand-mark,.brand-mark svg{width:34px;height:34px}
    .nav-ico,.nav-ico svg{width:16px;height:16px}
    .fc-ico,.fc-ico svg{width:28px;height:28px}
    .hero-icon svg{width:48px;height:48px}
    .search-btn svg{width:18px;height:18px}
    .search-input-row svg{width:20px;height:20px}
  </style>
  <link rel="stylesheet" href="/css/style.css?v=foxhole-static-5" />
  ${home ? `<style>
    /* The prerendered homepage stays usable while the search and menu scripts start. */
    body.is-loading .content { opacity: 1; transform: none; pointer-events: auto; }
    .section-jump, body:not(.is-ready) .nav-toggle, body:not(.is-ready) .search-btn { display: none; }
    @media (max-width: 820px) {
      body:not(.is-ready) .section-jump { display: inline-flex; align-items: center; min-height: 44px; }
      body:not(.is-ready) .sidenav {
        position: static; grid-row: 2; width: auto; transform: none;
        scroll-margin-top: calc(var(--topbar-h) + 12px);
      }
    }
  </style>` : '<noscript><style>body.is-loading .site-loader{display:none}body.is-loading .content{opacity:1;transform:none;pointer-events:auto}</style></noscript>'}
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='8' fill='%230d1117'/%3E%3Cpath d='M14 40 L32 14 L50 40 Z' fill='none' stroke='%23c9a45c' stroke-width='4'/%3E%3Cline x1='32' y1='22' x2='32' y2='40' stroke='%236f8f72' stroke-width='4'/%3E%3C/svg%3E" />
</head>
<body${home ? '' : ' class="is-loading"'}>
  <a class="skip-link" href="#main">Skip to content</a>
  ${header}
  <div class="layout">
    ${sidebars.split('\n').join('\n    ')}${home ? '' : `
    <div class="site-loader" id="siteLoader" role="status" aria-live="polite">
      <div class="loader-card">
        <span class="loader-kicker">Field Manual</span>
        <strong>Establishing supply line</strong>
        <span class="loader-bar" aria-hidden="true"><i></i></span>
      </div>
    </div>`}
    <main id="main" class="content" tabindex="-1">${rendered.main}</main>
  </div>
  ${footer}
  <div class="search-overlay" id="searchOverlay" hidden>
    <div class="search-panel" role="dialog" aria-modal="true" aria-label="Search">
      <div class="search-input-row">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><line x1="16.5" y1="16.5" x2="22" y2="22" stroke="currentColor" stroke-width="2"/></svg>
        <input type="text" id="searchInput" placeholder="Search guides, logistics, vehicles, airborne..." autocomplete="off" />
        <button class="search-close" id="searchClose" aria-label="Close search">Esc</button>
      </div>
      <div class="search-results" id="searchResults"></div>
    </div>
  </div>
  <div class="nav-scrim" id="navScrim" hidden></div>
  <script>window.__GW_STATIC__ = true;</script>
${scriptTags()}
  ${route === '/' ? '<script defer src="/js/hub-news.js"></script>' : ''}
</body>
</html>
`;
}

function outputPath(route) {
  if (route === '/') return path.join(ROOT, 'index.html');
  if (route === '/404') return path.join(ROOT, '404.html');
  return path.join(ROOT, route.slice(1), 'index.html');
}

// Directory pages are served at the trailing-slash URL. Leave files and fragments intact.
function directPageLinks(html) {
  return html.replace(/(<a\b[^>]*?\shref=["'])(\/[\w-]+(?:\/[\w-]+)*)(?=["'?#])/gi, '$1$2/');
}

function writeRoute(route) {
  if (route === '/404') {
    // Stay usable at any path, including when the SPA router cannot start.
    fs.writeFileSync(outputPath(route), `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex, follow">
  <title>Page not found — Foxhole Field Manual</title>
  <style>
    body{margin:0;background:#0d1117;color:#edf2f7;font:1.125rem/1.6 system-ui,sans-serif}
    main{max-width:38rem;margin:12vh auto;padding:0 1.5rem;border-left:.25rem solid #e2b66b}
    strong{font-size:.85rem;letter-spacing:.12em;color:#e2b66b}
    h1{font-size:clamp(2rem,6vw,3rem);line-height:1.1;margin:.5em 0}
    a{color:#9dceff;text-underline-offset:.25em;display:inline-block;padding:.6rem 1rem .6rem 0}
    a:focus-visible{outline:2px solid currentColor}
  </style>
</head>
<body>
  <main>
    <strong>FOXHOLE FIELD MANUAL / 404</strong>
    <h1>Page not found</h1>
    <p>This link may be outdated. Open the field manual to find the guide you need, or send us the broken link.</p>
    <nav aria-label="Find a guide"><a href="/">Foxhole Field Manual</a><a href="/contact/">Report a broken link</a></nav>
  </main>
</body>
</html>
`);
    return;
  }
  const rendered = renderRoute(route);
  const file = outputPath(route);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, staticArticle(route, directPageLinks(pageHtml(route, rendered)).replace(/[ \t]+$/gm, '')), 'utf8');
}

routeList().forEach(writeRoute);

const allRoutes = routeList();
const urls = allRoutes
  .filter((route) => route !== '/404')
  .map((route) => {
    const article = route === '/' ? D.home
      : route === '/updates' ? D.patchGuide
      : route === '/tips' ? D.tipsGuide
      : D.staticPages[route.slice(1)] || D.logistics.concat(D.artillery, D.vehicles, D.guides, D.airborne, D.building, D.facilities, D.weapons, D.combat, D.naval, D.maps, D.factions).find((page) => page.route === route)
        || D.sections.find((section) => '/' + section.key === route);
    const updated = article?.lastUpdated ? `<lastmod>${article.lastUpdated}</lastmod>` : '';
    return `  <url><loc>${BASE_URL}${route === '/' ? '/' : route + '/'}</loc>${updated}</url>`;
  })
  .join('\n');
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

function verifySitemapCoverage(routes) {
  const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  const urls = new Set(Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => {
    const url = m[1];
    if (url === `${BASE_URL}/`) return '/';
    return url.replace(BASE_URL, '').replace(/\/$/, '');
  }));
  const publicRoutes = routes.filter((route) => route !== '/404');
  const missing = publicRoutes.filter((route) => !urls.has(route));
  const extra = Array.from(urls).filter((route) => !publicRoutes.includes(route));
  if (missing.length || extra.length) {
    throw new Error(`Sitemap mismatch. Missing: ${missing.join(', ') || 'none'} Extra: ${extra.join(', ') || 'none'}`);
  }
}

verifySitemapCoverage(allRoutes);

console.log(`Foxhole static build complete: ${allRoutes.length} HTML files generated. Sitemap covers ${allRoutes.length - 1} public pages.`);

// Include hand-picked next steps in the static article, even without JavaScript.
function addFurtherReading() {
  const links = {
    "airborne/aircraft-logistics/index.html": [
      [
        "https://foxhole.gamewikihub.com/airborne/paratroopers/",
        "Prepare paratroopers for boarding and jumping"
      ]
    ],
    "artillery/index.html": [
      [
        "https://gamewikihub.com/news/foxhole-update-68-artillery/",
        "Foxhole Update 68 artillery changes"
      ]
    ],
    "artillery/spotting/index.html": [
      [
        "https://foxhole.gamewikihub.com/artillery/mortar-basics/",
        "Learn mortar range and spotting"
      ]
    ],
    "building/bunkers/index.html": [
      [
        "https://foxhole.gamewikihub.com/airborne/anti-air/",
        "Compare radar and anti-air defenses"
      ]
    ],
    "guides/first-deployment/index.html": [
      [
        "https://foxhole.gamewikihub.com/guides/best-role-for-beginners/",
        "Choose a beginner role"
      ]
    ],
    "guides/how-to-not-waste-supplies/index.html": [
      [
        "https://foxhole.gamewikihub.com/guides/common-beginner-mistakes/",
        "Avoid common deployment mistakes"
      ]
    ],
    "logistics/refinery-factory-loop/index.html": [
      [
        "https://foxhole.gamewikihub.com/weapons/explosives/",
        "Calculate Factory orders for grenades"
      ]
    ],
    "logistics/scrap-to-frontline/index.html": [
      [
        "https://foxhole.gamewikihub.com/maps/frontline-regions/",
        "Read frontline reinforcement signals"
      ]
    ],
    "naval/overview/index.html": [
      [
        "https://gamewikihub.com/news/foxhole-ocean-travel-67/",
        "Foxhole Update 67 ocean travel preview"
      ]
    ],
    "weapons/anti-tank-weapons/index.html": [
      [
        "https://foxhole.gamewikihub.com/combat/anti-tank/",
        "Apply anti-tank tactics on foot"
      ]
    ],
    "weapons/machine-guns/index.html": [
      [
        "https://foxhole.gamewikihub.com/vehicles/half-tracks/",
        "Compare half-track options"
      ]
    ]
  };
  const escapeText = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  for (const [name, items] of Object.entries(links)) {
    const file = require('path').join(__dirname, name);
    const doc = fs.readFileSync(file, 'utf8');
    if (doc.split('</main>').length !== 2 || doc.includes('aria-label="Further reading"')) {
      throw new Error('Unexpected article layout in ' + name);
    }
    const anchors = items.map(([url, label]) =>
      '<a style="display:block;min-width:0;padding:.5rem 0;overflow-wrap:anywhere;text-decoration:underline;text-underline-offset:.22em;color:inherit;font-size:1rem" href="' + url + '">' + escapeText(label) + '</a>'
    ).join('');
    const nav = '<nav aria-label="Further reading" style="display:flex;flex-wrap:wrap;align-items:center;gap:.55rem 1rem;box-sizing:border-box;width:min(66rem,92%);margin:2.25rem auto 1.25rem;padding:1rem;border:1px solid currentColor;border-radius:.45rem;text-align:left;line-height:1.45"><strong style="font-size:.9rem">Further reading</strong>' + anchors + '</nav>';
    const marker = '<footer class="sitefooter"';
    if (doc.split(marker).length !== 2) throw new Error('Missing navigation anchor in ' + name);
    fs.writeFileSync(file, doc.replace(marker, () => nav + '\n' + marker));
  }
}
addFurtherReading();

// Serve the article immediately. Only interactive navigation waits for app.js.
function staticArticle(route, html) {
  const key = route.replace(/\/+$/, '');
  if (!key || key === '/404' || /<meta name="robots" content="noindex/i.test(html)) return html;
  const collections = {
    "/guides/best-role-for-beginners": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=foxhole.guides.best-role-for-beginners,foxhole.logistics.scrap-to-frontline,foxhole.logistics.public-stockpiles\">Soldier supplies in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Choose a job, turn a shirt request into truckloads and check where to unload.</p></nav>",
    "/logistics/scrap-to-frontline": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=foxhole.guides.best-role-for-beginners,foxhole.logistics.scrap-to-frontline,foxhole.logistics.public-stockpiles\">Soldier supplies in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Choose a job, turn a shirt request into truckloads and check where to unload.</p></nav>",
    "/logistics/public-stockpiles": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=foxhole.guides.best-role-for-beginners,foxhole.logistics.scrap-to-frontline,foxhole.logistics.public-stockpiles\">Soldier supplies in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Choose a job, turn a shirt request into truckloads and check where to unload.</p></nav>"
  };
  const pack = collections[key];
  const styles = `<style id="gwh-static">
    html[data-gwh-static] .site-loader { display: none !important; }
    html[data-gwh-static] #main { min-width: 0; visibility: visible; opacity: 1; pointer-events: auto; transform: none; }
    html[data-gwh-static]:not(.gwh-bound) :is(.nav-toggle, .search-btn) { display: none; }
    #main .gwh-collection { display: block; margin: 2rem 0 1rem; padding: 1rem 1.15rem; border-inline-start: .22rem solid currentColor; background: color-mix(in srgb,currentColor 5%,transparent); font: inherit; line-height: 1.55; overflow-wrap: anywhere; }
    #main .gwh-collection a { display: inline-block; padding: .25rem 0; font-weight: 700; text-decoration: underline; text-underline-offset: .18em; }
    #main .gwh-collection a:focus-visible { outline: 2px solid currentColor; outline-offset: .2rem; }
    #main .gwh-collection p { margin: .3rem 0 0; color: inherit; }
  </style>`;
  return html.replace('<html lang="en">', '<html lang="en" data-gwh-static>')
    .replace(/<body class="(?:is-loading|pzw-loading|site-loading)">/, '<body>')
    .replace('</head>', () => styles + '\n</head>')
    .replace('src="/js/app.js"', 'src="/js/app.js?v=static-20270102"')
    .replace('</main>', () => (pack || '') + '</main>');
}
