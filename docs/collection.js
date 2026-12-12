import {revealSlats, motionOff} from './motion.js';

export function setupCollection({$, $$, t, copy, syncLanguages, setQuote}) {
  const products=JSON.parse($('#panel-data').textContent);
  const q=new URLSearchParams(location.search);
  const img=$('#texture');
  const w=$('#width'), h=$('#height');
  const wall=$('#wall');
  const series=$$('[data-series]');
  const bands=$$('[data-hz]');
  const costs=$$('[data-cost]');
  const views=$$('[data-view]');
  const currency=new Intl.NumberFormat(t('uk-UA','en-GB'),{maximumFractionDigits:0});
  const money=n=>currency.format(n)+' ₴';
  const asset=name=>new URL(`assets/${name}.webp`,import.meta.url).href;
  const mm=t('мм','mm'), cm=t('см','cm');
  const treatments={
    oak:'brightness(1.46) saturate(.72)', ash:'grayscale(.9) brightness(.57)',
    clay:'hue-rotate(-48deg) saturate(1.32)', graphite:'grayscale(1) brightness(.72)',
    pearl:'saturate(.26) brightness(1.12)', cocoa:'hue-rotate(-10deg) saturate(.9) brightness(.55)'
  };
  let panel=products.find(p=>p.id===q.get('series'))||products[0];
  const choices=new Map(products.map(p=>{
    const name=q.get(p===panel?'finish':p.id);
    return [p,p.finishes.find(f=>f[0]===name)||p.finishes[0]];
  }));
  let finish=choices.get(panel);
  let hz=bands.some(b=>b.dataset.hz===q.get('hz'))?q.get('hz'):'500';
  let view='texture';
  let lastSearch=location.search;
  let statsFrame;

  function updateBand(animate) {
    const tab=bands.findIndex(b=>b.dataset.hz===hz);
    $('.bands').style.setProperty('--band',tab);
    bands.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===tab)));
    const label=hz+' '+t('Гц','Hz');
    const readings=series.map((item,i)=>{
      const value=products[i].absorption[hz];
      item.querySelector('.meter').style.setProperty('--amount',value+'%');
      const number=item.querySelector('.reading strong');
      return {number,value,from:parseInt(number.textContent,10)};
    });
    $('#band-results').textContent=label+' · '+products.map(p=>p.name+' '+p.absorption[hz]+'%').join(', ');
    cancelAnimationFrame(statsFrame);
    const start=performance.now();
    function tick(now) {
      const part=!animate||motionOff.matches?1:Math.max(0,Math.min(1,(now-start)/520));
      for(const {number,value,from} of readings) {
        number.textContent=Math.round(value+(from-value)*(1-part)**3)+'%';
      }
      if(part<1)statsFrame=requestAnimationFrame(tick);
    }
    tick(start);
    updateRate();
  }
  function updateRate(){
    $('#product-rate').textContent=panel.absorption[hz]+'% · '+hz+' '+t('Гц','Hz');
  }
  bands.forEach(button=>button.addEventListener('click',()=>{
    hz=button.dataset.hz;
    updateBand(true);
    calculate();
  }));
  for(const field of [w,h]) {
    const value=Number(q.get(field.id));
    if(Number.isInteger(value)&&value>=10&&value<=2000) field.value=value;
    field.addEventListener('input',calculate);
  }
  function updatePreview() {
    const room=view==='room';
    const filter=room ? 'none' : treatments[finish[0]]||'none';
    const next=asset(room?panel.room:panel.id);
    if(img.src!==next && img.complete && img.naturalWidth && img.getBoundingClientRect().top<innerHeight && img.getBoundingClientRect().bottom>0) {
      revealSlats(img,room?1:-1);
    }
    img.classList.toggle('room',room);
    img.src=next;
    img.alt=room?panel.alt:`${panel.name} · ${finish[1]}`;
    img.style.filter=filter;
    views.forEach(b=>b.setAttribute('aria-pressed',String(view===b.dataset.view)));
    $('#shade').textContent=finish[1];
    $('#room-label').hidden=!room;
    $('#room-label').textContent=t('На фото · ','Pictured · ')+panel.finishes[0][1];
  }
  function selectFinish(choice) {
    finish=choice;
    choices.set(panel,finish);
    view='texture';
    updatePreview();
    $$('#swatches button').forEach((b,i)=>b.setAttribute('aria-pressed',String(panel.finishes[i]===finish)));
    const [key,shade,price]=finish;
    $('#unit-price').textContent=money(price);
    $('#sqm-price').textContent='≈ '+money(price*10000/(panel.width*panel.height))+t('/м²','/m²');
    $('#material').textContent=panel.id==='linea'?
      [panel.material,t('Шпон дуба й акустичний фетр','Oak veneer and acoustic felt'),t('Шпон ясена й акустичний фетр','Ash veneer and acoustic felt')][panel.finishes.indexOf(finish)] : panel.material;
    $('#chosen').textContent=panel.name+' · '+shade;
    $('#chosen-img').src=asset(panel.id+'-small');
    $('#chosen-img').style.filter=treatments[key]||'none';
    wall.style.setProperty('--finish-filter',treatments[key]||'none');
    calculate();
  }
  function selectSeries(p,choice=choices.get(p)) {
    panel=p;
    series.forEach((b,i)=>{
      if(products[i]===panel)b.setAttribute('aria-current','true');
      else b.removeAttribute('aria-current');
    });
    $('#product-type').textContent=p.type;
    $('#product-name').textContent=p.name;
    updateRate();
    $('#product-description').textContent=p.description;
    $('#dimensions').textContent=`${p.width*10} × ${p.height*10} × ${p.depth} ${mm}`;
    $('#swatches').replaceChildren(...p.finishes.map(option=>{
      const button=document.createElement('button');
      button.title=option[1];
      button.setAttribute('aria-label',option[1]);
      const sample=new Image();
      sample.alt='';
      sample.src=asset(panel.id+'-small');
      sample.style.filter=treatments[option[0]]||'none';
      const text=document.createElement('span');
      text.textContent=option[1];
      button.append(sample,text);
      button.addEventListener('click',()=>selectFinish(option));
      return button;
    }));
    selectFinish(choice);
  }
  function saveLink() {
    const url=new URL(location.href);
    const params={series:panel.id,finish:finish[0]};
    if(hz!=='500')params.hz=hz;
    for (const [p,choice] of choices) {
      if(p!==panel&&choice!==p.finishes[0])params[p.id]=choice[0];
    }
    if(w.validity.valid&&h.validity.valid) Object.assign(params,{width:w.valueAsNumber,height:h.valueAsNumber});
    url.search=new URLSearchParams(params);
    if (url.search!==location.search) history.replaceState(null,'',url);
    lastSearch=url.search;
    syncLanguages();
    series.forEach((a,i)=>{
      const target=new URL(url);
      const p=products[i];
      target.searchParams.set('series',p.id);
      target.searchParams.set('finish',choices.get(p)[0]);
      target.searchParams.delete(p.id);
      if (p!==panel && finish!==panel.finishes[0]) target.searchParams.set(panel.id,finish[0]);
      target.hash='finish';
      a.href=target.href;
    });
    url.hash='estimate';
    return url.href;
  }
  function calculate() {
    const valid=w.validity.valid&&h.validity.valid;
    const width=w.valueAsNumber, height=h.valueAsNumber;
    $('.error').hidden=valid;
    $('.summary').hidden=!valid;
    $('.layout').hidden=!valid;
    $('.invoice').hidden=!valid;
    $('.result .pill').disabled=!valid;
    $('.share').disabled=!valid;
    $('#share-notice').textContent='';
    const url=saveLink();
    if(!valid) {setQuote(null);return;}
    $('#area').textContent=(width*height/10000).toLocaleString(t('uk-UA','en-GB'),{maximumFractionDigits:4})+t(' м²',' m²');
    const estimates=products.map((p,i)=>{
      const cols=Math.ceil(width/p.width),rows=Math.ceil(height/p.height);
      const count=cols*rows;
      const [,shade,price]=choices.get(p);
      const total=money(count*price);
      const button=costs[i];
      button.setAttribute('aria-pressed',String(p===panel));
      button.querySelector('small').textContent=shade;
      button.querySelector('.qty').textContent=count+t(' шт.',' pcs');
      button.querySelector('strong').textContent=total;
      return {cols,rows,count,total};
    });
    const {cols,rows,count,total}=estimates[products.indexOf(panel)];
    $('#count').textContent=`${cols} × ${rows} = ${count} ${t('шт.','pcs')}`;
    $('#total').textContent=total;
    drawWall(width,height,cols);
    setQuote({panel:$('#chosen').textContent,summary:`${width} × ${height} ${cm} · ${count} × ${money(finish[2])} = ${total}`,url});
  }
  function drawWall(width,height,cols){
    wall.style.setProperty('--ratio',width/height);
    wall.style.setProperty('--column',panel.width/width*100+'%');
    wall.style.setProperty('--columns-width',cols*panel.width/width*100+'%');
    wall.style.setProperty('--row',panel.height/height*100+'%');
    wall.dataset.width=width+' '+cm;
    wall.dataset.height=height+' '+cm;
    if(wall.className===panel.id&&wall.children.length===cols)return;
    wall.className=panel.id;
    wall.replaceChildren(...Array.from({length:cols},(_,i)=>{
      const strip=document.createElement('span');
      strip.style.setProperty('--order',i/cols);
      return strip;
    }));
  }
  series.forEach((b,i)=>b.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    selectSeries(products[i]);
    if(location.hash!=='#finish') history.pushState(null,'','#finish');
    syncLanguages();
    $('#finish').focus({preventScroll:true});
    $('#finish').scrollIntoView({block:'start'});
  }));
  costs.forEach((b,i)=>b.addEventListener('click',()=>{
    if (panel===products[i]) return;
    selectSeries(products[i]);
  }));
  window.addEventListener('popstate',()=>{
    // Keep the current configuration when stepping back through section links.
    if(location.search!==lastSearch)history.replaceState(null,'',location.pathname+lastSearch+location.hash);
    syncLanguages();
  });
  views.forEach(button=>button.addEventListener('click',()=>{
    view=button.dataset.view;
    updatePreview();
  }));
  $('.zoom').addEventListener('click',()=>{
    const big=$('#zoom img');
    big.src=img.src;
    big.alt=img.alt;
    big.style.filter=img.style.filter;
  });
  $('#zoom img').addEventListener('click',()=>$('#zoom').close());
  $('.share').addEventListener('click',()=>{
    const url=new URL(location.href);
    url.hash='estimate';
    copy(url.href,$('#share-notice'));
  });
  updateBand(false);
  selectSeries(panel,finish);
}
