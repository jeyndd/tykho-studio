export default function landing({ t, title, pic, icon, crumb, listen, about, heard, collection, link }, items) {
  return `<section class="hero" aria-label="${t('Панелі в інтер’єрі','Panels in interiors')}">
    <div class="scenes">${items.map((p,i)=>`<img class="scene${i?'':' current'}" alt="${p.alt}" ${i?'aria-hidden="true"':'fetchpriority="high"'} src="${pic(p.room)}">`).join('')}</div>
    <div class="wrap hero-inner">
      <div class="intro">
        ${crumb(title)}
        <h1><span>${t('Тиша, що','The shape')}</span><br><em>${t('має форму.','of silence.')}</em></h1>
        <p>${t('Створюємо акустичні панелі з дерева, фетру<br class="wide"> й текстилю для затишних інтер’єрів.','We craft acoustic panels from wood, felt and<br class="wide"> textiles for spaces that feel like home.')}</p>
        <div class="hero-actions"><a class="pill" href="collection.html">${t('Дивитися колекцію','Explore collection')}${icon('ne')}</a>${listen}</div>
      </div>
      <div class="hero-bottom">
        <div class="paging">
          <button class="circle" data-step="-1" aria-label="${t('Попередній інтер’єр','Previous interior')}">${icon('prev')}</button>
          <button class="circle" data-step="1" aria-label="${t('Наступний інтер’єр','Next interior')}">${icon('next')}</button>
          <div class="progress"><span id="slide-num">01</span><span class="track"></span><span>03</span></div>
        </div>
        <a class="scroll" href="#studio" aria-label="${about}">${icon('down')}</a>
        <div class="featured" aria-live="polite">${items.map((p,i)=>`
          <a href="${link(p)}" ${i?'hidden':''}>
            <img width="62" height="62" alt="" src="${pic(p.id,true)}">
            <span><small>${t('Панель у кадрі','Featured panel')}</small>${p.name} · ${p.finishes[0][1]}</span>
            ${icon('ne')}
          </a>`).join('')}</div>
      </div>
    <div class="pin">
      <button class="hotspot" aria-expanded="false" aria-controls="info" aria-label="${t('Деталі проєкту','Project details')}">${icon('plus')}</button>
      <div class="pin-card" id="info" hidden>${items.map((p,i)=>`
        <a href="projects.html#${p.room}" ${i?'hidden':''}><span><small>${p.location} · ${p.year}</small>${p.project}</span>${icon('ne')}</a>`).join('')}
      </div>
    </div>
    </div>
  </section>
  <section class="studio wrap padded" id="studio">
    <div class="studio-words">
      ${crumb(about)}
      <h2>${t('Як звучить<br> ваш <em>простір?</em>','How does your<br> space <em>sound?</em>')}</h2>
    </div>
    <div class="studio-copy">
      <p>${t('У «Тихо» ми починаємо з того, що ви хочете чути. Голос за сусіднім кріслом, улюблену платівку чи власні думки за робочим столом.', 'At Tykho we start with what you want to hear. A voice in the next chair, your favourite record or your own thoughts at your desk.')}</p>
      <p>${t('У нашій київській студії ми підбираємо матеріал, рельєф і розташування панелей під кожну кімнату. Послухайте, як змінюється музика, коли відлуння стає коротшим.', 'In our Kyiv studio, we tailor the material, profile and panel layout to each room. Listen to the music as the reflections fade faster.')}</p>
      ${listen}
    </div>
    <button class="wave" data-open="sound" aria-label="${heard}"><canvas aria-hidden="true"></canvas></button>
  </section>
  <section class="home-collection wrap padded">
    <div class="section-head"><h2>${collection}<sup>(03)</sup></h2><a class="text-link" href="collection.html">${t('Порівняти панелі','Compare panels')}${icon('ne')}</a></div>
    <div class="triptych">${items.map((p,i)=>`
      <a href="${link(p)}">
        <div class="crop"><img loading="lazy" src="${pic(p.id)}" alt="${p.type}"><span class="pic-num">0${i+1}</span></div>
        <div class="caption"><h3>${p.name}</h3>${icon('ne')}</div><p>${p.type}</p>
      </a>`).join('')}</div>
  </section>
  <a class="project-banner" href="projects.html"><img loading="lazy" alt="" src="${pic('cafe')}"><div class="wrap">${crumb(t('Від ідеї до інтер’єру','From sketch to space'))}<h2>${t('Наші <em>проєкти</em>','Our <em>projects</em>')}</h2><span class="circle">${icon('ne')}</span></div></a>`;
}
