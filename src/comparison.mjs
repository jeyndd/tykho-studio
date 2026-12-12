// Keep the same wave and scale across all three surfaces.
function wave(id,value) {
  const lines = Array.from({length:50},(_,i)=>{
    const x=i*2+1;
    const height=4+12*Math.sin((i+.2)/5)**2+10*Math.sin(i*.91)**2+10*Math.sin(i*.234)**2;
    return `M${x} ${(20-height/2).toFixed(1)}v${height.toFixed(1)}`;
  });
  return `<svg aria-hidden="true" class="meter" viewBox="0 0 100 40" preserveAspectRatio="none" style="--amount:${value}%">
    <path id="wave-${id}" d="${lines.join('')}" stroke-width="1" fill="none" stroke="currentColor"/>
    <use href="#wave-${id}"/>
  </svg>`;
}

export default function comparison({t,collection,link,pic,icon,closeBtn},items) {
  const bands = [
    [125,t('Низькі','Low')], [500,t('Середні','Mid')], [2000,t('Високі','High')]
  ];
  const steps = [
    ['materials', t('Матеріал','Material')],
    ['finish', t('Відтінок','Finish')],
    ['estimate', t('Розрахунок','Estimate')]
  ];
  const absorption=t('Звукопоглинання','Sound absorption');
  const explainer=t('Що означають відсотки?', 'What do the percentages mean?');
  const currency=new Intl.NumberFormat(t('uk-UA','en-GB'),{maximumFractionDigits:0});
  return `<div class="catalog-title">
    <h1>${collection}<sup>(03)</sup></h1>
    <nav class="steps" aria-label="${t('Етапи підбору','Selection steps')}">
      ${steps.map(([id,name],i)=>`<a href="#${id}"><span>0${i+1}</span>${name}</a>`).join('')}
    </nav>
  </div>
  <section class="comparison" aria-labelledby="compare-heading">
    <div class="compare-head">
      <div class="compare-label">
        <h2 id="compare-heading">${absorption}</h2>
        <button class="help" data-open="absorption-info" aria-label="${explainer}">?</button>
      </div>
      <div class="bands" role="group" aria-label="${t('Частота звуку','Sound frequency')}">
        ${bands.map(([hz,name])=>`<button data-hz="${hz}" aria-pressed="${hz===500}">${name}<span>${hz} ${t('Гц','Hz')}</span></button>`).join('')}
      </div>
    </div>
    <div class="samples">${items.map((p,i)=>{
      const value=p.absorption[500];
      const from=Math.min(...p.finishes.map(f=>f[2]))*10000/(p.width*p.height);
      return `<a class="sample ${p.id}" data-series="${i}" href="${link(p)}" ${i?'':'aria-current="true"'}>
        <div class="sample-art">
          <img src="${pic(p.id,true)}" alt="">
          <span class="pick-icon">${icon('check')}${icon('ne')}</span>
        </div>
        <div class="sample-title"><h3>${p.name}</h3><span>${p.surface}</span></div>
        <div class="reading"><strong>${value}%</strong>${wave(p.id,value)}</div>
        <div class="sample-foot">
          <span>${t('від','from')} ${currency.format(from)} ₴/${t('м²','m²')}</span>
          <span class="pick-text"><span class="pick">${t('Обрати','Select')}</span><span class="picked">${t('Відтінки','Finishes')}</span>${icon('down')}</span>
        </div>
      </a>`;
    }).join('')}</div>
    <p class="acoustic-note">${t('Демонстраційні дані. Відсоток показує частку звукової енергії, яку поглинає панель на обраній частоті.','Illustrative values. Each percentage shows the share of incident sound energy absorbed at the chosen frequency.')}</p>
    <div class="visually-hidden" id="band-results" aria-live="polite" aria-atomic="true"></div>
  </section>
  <dialog id="absorption-info" class="panel" aria-labelledby="percentage-title">
    ${closeBtn}
    <div class="eyebrow">${absorption}</div>
    <h2 id="percentage-title">${explainer}</h2>
    <p>${t('Для прикладу, на частоті 500 Гц панель Onda поглинає 85 зі 100 одиниць звукової енергії, що потрапляє на її поверхню. За цим числом не можна визначити, наскільки тихіше стане в кімнаті.', 'In this example, Onda absorbs 85 out of 100 units of sound energy reaching its surface at 500 Hz. This number alone cannot tell you how much quieter the room will be.')}</p>
    <p>${t('Перемикайте частоти, щоб порівняти матеріали для басових, середніх і високих звуків. Усі значення змодельовані для цього сайту. Лабораторних випробувань панелей не проводили.', 'Switch frequencies to compare how the materials respond to low, mid and high tones. All values are made up for this demo. These panels have not been lab tested.')}</p>
    <a target="_blank" rel="noopener" class="text-link" href="https://handbook.ashrae.org/handbooks/F25/IP/F25_Ch08/F25_Ch08_ip.aspx">${t('Про звукопоглинання · ASHRAE','About absorption · ASHRAE')}${icon('ne')}</a>
  </dialog>`;
}
