function ui(lang) {
  const t=(ua,en)=>lang==='uk'?ua:en;
  const path=t('','../');
  const icons = {
    ne: 'M5 19 19 5M6 5h13v13',
    check: 'M3.5 12.5 9 18 20.5 6.5',
    next: 'M2.5 12h19M14 4.5l7.5 7.5-7.5 7.5',
    prev: 'M21.5 12h-19M10 4.5 2.5 12l7.5 7.5',
    down: 'M12 2v19M4.5 13.5 12 21l7.5-7.5',
    up: 'M12 22V3M4.5 10.5 12 3l7.5 7.5',
    cross: 'M5 5l14 14M19 5 5 19',
    plus: 'M12 3v18M3 12h18',
    burger: 'M1 8h22M1 16h22',
    sound: 'M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-10v6',
    play: 'M7 4 20 12 7 20Z',
    pause: 'M8 4v16m8-16v16',
    save: 'M12 2v14m-6-6 6 6 6-6M3 15v6h18v-6',
    copy: 'M8 8h12v14H8zM5 16H3V2h12v3',
    expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6'
  };
  const icon = key => `<svg aria-hidden="true" class="ico i-${key}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="${icons[key]}"/></svg>`;
  const mark = `<svg aria-hidden="true" class="mark" viewBox="0 0 40 40" fill="currentColor">${[10,22,34,40,26,16,10].map((h,i)=>`<rect x="${i*6}" y="${(40-h)/2}" width="4" height="${h}"/>`).join('')}</svg>`;
  const pic = (name, small=false) => `${path}assets/${name}${small?'-small':''}.webp`;
  const home = t('Головна','Home');
  const collection = t('Колекція','Collection');
  const projects = t('Проєкти','Projects');
  const about = t('Про студію','Studio');
  const title = t('Студія акустичних панелей','Acoustic panel studio');
  const discuss = t('Обговорити проєкт','Start a project');
  const heard = t('Почути різницю','Hear the difference');
  const estimate = t('Розрахувати вартість','Estimate cost');
  const crumb = s => `<div class="eyebrow">${s}</div>`;
  const trigger = (text, cls='pill') => `<button class="${cls}" data-open="brief">${text} ${icon('ne')}</button>`;
  const closeBtn = `<button class="circle close" data-close aria-label="${t('Закрити','Close')}">${icon('cross')}</button>`;
  const listen = `<button class="listen" data-open="sound"><span class="circle">${icon('sound')}</span>${heard}</button>`;
  const brand = `<a class="brand" href="./" aria-label="Tykho • ${home}">${mark}<span>tykho</span></a>`;
  const link = p => `collection.html?series=${p.id}#finish`;
  const pages=['index','collection','projects'];
  function nav(page) {
    return [[home,'./'],[collection,'collection.html'],[projects,'projects.html'],[about,page===0?'#studio':'./#studio']].map(([name,url],i) =>
      `<a href="${url}" ${i===page?'aria-current="page"':''}>${name}</a>`).join('');
  }
  function header(page) {
    const file = page ? pages[page]+'.html' : '';
    const languages = `<div class="languages"><a hreflang="uk" href="${t('./','../')}${file}" lang="uk" ${t('aria-current="true"','')}>UA</a><span>/</span><a hreflang="en" lang="en" href="${t('en/','./')}${file}" ${t('','aria-current="true"')}>EN</a></div>`;
    return `<header class="site-header wrap">
      ${brand}
      <nav aria-label="${t('Навігація','Navigation')}">${nav(page)}</nav>
      <div class="head-actions">${languages}${trigger(discuss,'pill outline')}<button class="menu-toggle" data-open="menu" aria-label="${t('Меню','Menu')}">${icon('burger')}</button></div>
    </header>
    <dialog id="menu" aria-label="${t('Меню','Menu')}">
      <div class="menu-head">${brand}${closeBtn}</div>
      <nav>${nav(page)}</nav>
      ${trigger(discuss)}
    </dialog>`;
  }
  function footer(page) {
    return `<footer><div class="wrap">
      <div class="footer-cta">
        <h2>${t('Знайдемо вашу <em>тишу?</em>','Find your <em>quiet.</em>')}</h2>
        ${trigger(discuss)}
      </div>
      <div class="footer-nav">${brand}<nav>${nav(page)}</nav><a class="circle" href="#top" aria-label="${t('Нагору','Back to top')}">${icon('up')}</a></div>
      <div class="fineprint"><span>© Tykho Studio 2026</span><span>${t('Демонстраційний сайт · Інтер’єри та ціни є умовними','Portfolio concept · Illustrative interiors and pricing')}</span></div>
    </div></footer>`;
  }
  return { t, path, pages, icon, mark, pic, home, collection, projects, about, title, discuss, heard, estimate, crumb, trigger, closeBtn, listen, link, header, footer };
}

export default ui;
