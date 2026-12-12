export default function catalog({ t, collection, icon, link, pic, crumb, estimate, trigger, closeBtn }, items) {
  return `<div class="wrap catalog" id="materials">
    <div class="catalog-title"><h1>${collection}<sup>(03)</sup></h1>
      <nav class="series" aria-label="${collection}">${items.map((p,i)=>`<a href="${link(p)}" data-series="${i}" ${i?'':'aria-current="true"'}><img src="${pic(p.id,true)}" alt="">${p.name}</a>`).join('')}</nav>
    </div>
    <section class="product">
      <div class="viewer">
        <button class="zoom" data-open="zoom" aria-label="${t('Збільшити зображення','Enlarge image')}">
          <img id="texture" src="${pic(items[0].id)}" alt="${items[0].type}" fetchpriority="high">
          <span class="circle">${icon('expand')}</span>
          <span id="room-label" hidden></span>
        </button>
        <div class="mode"><button data-view="texture" aria-pressed="true">${t('Фактура','Texture')}</button><button data-view="room" aria-pressed="false">${t('В інтер’єрі','In a room')}</button></div>
      </div>
      <div class="product-data">
        <div id="product-type" class="eyebrow"></div>
        <h2 id="product-name" aria-live="polite"></h2>
        <p id="product-description"></p>
        <dl>
          <div><dt>${t('Матеріал','Material')}</dt><dd id="material"></dd></div>
          <div><dt>${t('Розмір','Dimensions')}</dt><dd id="dimensions"></dd></div>
        </dl>
        <div class="finish"><span>${t('Відтінок','Finish')} <b id="shade"></b></span><div id="swatches"></div></div>
        <div class="product-actions"><span><strong id="unit-price"></strong> / ${t('шт.','panel')}</span><a class="pill" href="#estimate">${estimate}${icon('down')}</a></div>
      </div>
    </section>
    <section class="estimate padded" id="estimate">
      <div class="estimate-head">${crumb(t('Калькулятор','Calculator'))}<h2>${t('Ваша <em>стіна</em>','Your <em>wall</em>')}</h2></div>
      <div class="calculator">
        <div class="inputs"><div class="fields">
          ${['width','height'].map((id,i)=>`<label>${i?t('Висота, см','Height, cm'):t('Ширина, см','Width, cm')}<input type="number" id="${id}" min="10" max="2000" step="1" required inputmode="numeric" value="${i?'260':'360'}"></label>`).join('')}
        </div>
        <p class="error" hidden>${t('Вкажіть цілі розміри від 10 до 2 000 см.','Enter whole numbers from 10 to 2,000 cm.')}</p>
        <div class="layout"><div id="wall"></div></div>
        <div class="summary" aria-live="polite"><span id="count"></span><strong id="total"></strong></div>
        <p class="note">${t('Рахуємо цілі панелі вертикальними рядами. Вартість орієнтовна, без повторного використання обрізків, монтажу та доставки.','Whole panels in vertical columns. This estimate excludes offcut reuse, installation and delivery.')}</p></div>
        <div class="result"><a href="#materials" class="result-info"><img alt="" id="chosen-img"><span><small>${t('Ваш вибір','Your selection')}</small><span id="chosen"></span></span>${icon('up')}</a>
        ${trigger(t('Скласти бриф','Create brief'))}
        <button class="text-link share">${t('Скопіювати посилання','Copy link')}${icon('copy')}</button><output class="notice" id="share-notice"></output></div>
      </div>
    </section>
  </div>
  <dialog id="zoom" aria-label="${t('Збільшене зображення','Image preview')}">${closeBtn}<img alt=""></dialog>
  <script type="application/json" id="panel-data">${JSON.stringify(items)}</script>`;
}
