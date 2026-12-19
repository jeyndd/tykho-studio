import {mkdirSync, writeFileSync} from 'node:fs';
import {panels} from './panels.mjs';
import ui from './ui.mjs';
import landing from './landing.mjs';
import catalog from './catalog.mjs';
import projects from './projects.mjs';
import dialogs from './dialogs.mjs';

const base = 'https://jeyndd.github.io/tykho-studio/';
mkdirSync('docs/en', {recursive:true});
const {mark}=ui('uk');
writeFileSync('docs/icon.svg',mark.replace('aria-hidden="true"','xmlns="http://www.w3.org/2000/svg"').replace('currentColor','#ec7441'));
function render(lang) {
  const config=ui(lang);
  const { t, path, pages, title, header, footer }=config;
  const locale = t('', 'en/');
  const items = panels(t);
  const titles = [title,config.collection,config.projects];
  const descriptions = [t('Акустичні панелі з дерева, фетру й текстилю. Дослідіть фактури та послухайте, як змінюється відлуння.', 'Acoustic wood, felt and textile panels. Explore our finishes and hear the difference.'),t('Порівняйте звукопоглинання та ціни трьох серій, виберіть відтінок і розрахуйте вартість панелей для вашої стіни.','Compare sound absorption and prices across three series, choose a finish and estimate the cost for your wall.'), t('Три історії про акустику квартири, кав’ярні й робочого кабінету.', 'Three acoustic studies for an apartment, café and office.')];
  pages.forEach((page,i)=>{
    const file = i?page+'.html':'';
    const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <script>
    // GA4 page views only. Each load has a fresh ID, with no storage or cross-page tracking.
    document.addEventListener('DOMContentLoaded', () => {
      if (location.hostname !== 'jeyndd.github.io' || self !== top || navigator.webdriver) return;
      const now = Date.now();
      const hit = new URLSearchParams({
        v: '2', tid: 'G-53MXTPS1VC', en: 'page_view', npa: '1',
        cid: crypto.getRandomValues(new Uint32Array(2)).join('.'),
        sid: Math.floor(now / 1000), _p: now,
        dl: location.origin + location.pathname, dt: document.title
      });
      fetch('https://www.google-analytics.com/g/collect?' + hit, {
        method: 'POST', mode: 'no-cors', credentials: 'omit',
        referrerPolicy: 'no-referrer', keepalive: true, priority: 'low'
      }).catch(() => {});
    }, {once: true});
  </script>
  <title>${titles[i]} — Tykho</title>
  <meta name="description" content="${descriptions[i]}">
  <meta name="theme-color" content="${i?'#f7f5ef':'#21160f'}">
  <meta property="og:title" content="${titles[i]} — Tykho">
  <meta property="og:description" content="${descriptions[i]}">
  <meta property="og:image" content="${base}assets/lounge.webp">
  <link rel="canonical" href="${base+locale+file}">
  <link rel="alternate" hreflang="uk" href="${base+file}">
  <link rel="alternate" hreflang="en" href="${base+'en/'+file}">
  <link rel="icon" href="${path}icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${path}style.css?v=2">${i===1?`\n  <link rel="stylesheet" href="${path}compare.css">`:''}
  <link rel="stylesheet" href="${path}motion.css">
  <script type="module" src="${path}app.js?v=2"></script>
</head>
<body id="top" class="${page}">
  <a href="#content" class="skip">${t('До змісту','Skip to content')}</a>
  ${header(i)}
  <main id="content">${[landing,catalog,projects][i](config,items)}</main>
  ${footer(i)}
  ${dialogs(config)}
</body>
</html>`;
    writeFileSync('docs/'+locale+page+'.html',html);
  });
}
for (const lang of ['uk', 'en']) render(lang);
