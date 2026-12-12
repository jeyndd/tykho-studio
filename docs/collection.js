export function setupCollection({$, $$, t, copy, syncLanguages, setQuote}) {
  const products=JSON.parse($('#panel-data').textContent);
  const q=new URLSearchParams(location.search);
  const img=$('#texture');
  const w=$('#width'), h=$('#height');
  const wall=$('#wall');
  const series=$$('[data-series]');
  const views=$$('[data-view]');
  const money=n=>new Intl.NumberFormat('uk-UA').format(n)+' ₴';
  const asset=name=>new URL(`assets/${name}.webp`,import.meta.url).href;
  const mm=t('мм','mm'), cm=t('см','cm');
  const treatments={
    oak:'brightness(1.46) saturate(.72)', ash:'grayscale(.9) brightness(.57)',
    clay:'hue-rotate(-48deg) saturate(1.32)', graphite:'grayscale(1) brightness(.72)',
    pearl:'saturate(.26) brightness(1.12)', cocoa:'hue-rotate(-10deg) saturate(.9) brightness(.55)'
  };
  let panel=products.find(p=>p.id===q.get('series'))||products[0];
  let finish=panel.finishes.find(f=>f[0]===q.get('finish'))||panel.finishes[0];
  let view='texture';
  for(const field of [w,h]) {
    const value=Number(q.get(field.id));
    if(Number.isInteger(value)&&value>=10&&value<=2000) field.value=value;
    field.addEventListener('input',calculate);
  }
  function updatePreview() {
    const room=view==='room';
    const filter=room ? 'none' : treatments[finish[0]]||'none';
    img.classList.toggle('room',room);
    img.src=asset(room?panel.room:panel.id);
    img.alt=room?panel.alt:`${panel.name} · ${finish[1]}`;
    img.style.filter=filter;
    views.forEach(b=>b.setAttribute('aria-pressed',String(view===b.dataset.view)));
    $('#shade').textContent=finish[1];
    $('#room-label').hidden=!room;
    $('#room-label').textContent=t('На фото · ','Pictured · ')+panel.finishes[0][1];
  }
  function selectFinish(choice) {
    finish=choice;
    view='texture';
    updatePreview();
    $$('#swatches button').forEach((b,i)=>b.setAttribute('aria-pressed',String(panel.finishes[i]===finish)));
    const [key,shade,price]=finish;
    $('#unit-price').textContent=money(price);
    $('#material').textContent=panel.id==='linea'?
      [panel.material,t('Шпон дуба й акустичний фетр','Oak veneer and acoustic felt'),t('Шпон ясена й акустичний фетр','Ash veneer and acoustic felt')][panel.finishes.indexOf(finish)] : panel.material;
    $('#chosen').textContent=panel.name+' · '+shade;
    $('#chosen-img').src=asset(panel.id+'-small');
    $('#chosen-img').style.filter=treatments[key]||'none';
    wall.style.setProperty('--texture',`url("${asset(panel.id+'-small')}")`);
    wall.style.filter=treatments[key]||'none';
    calculate();
  }
  function selectSeries(p,choice=p.finishes[0]) {
    panel=p;
    series.forEach((b,i)=>{
      if(products[i]===panel)b.setAttribute('aria-current','true');
      else b.removeAttribute('aria-current');
    });
    $('#product-type').textContent=p.type;
    $('#product-name').textContent=p.name;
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
      button.append(sample);
      button.addEventListener('click',()=>selectFinish(option));
      return button;
    }));
    selectFinish(choice);
  }
  function calculate() {
    const valid=w.validity.valid&&h.validity.valid;
    const width=w.valueAsNumber, height=h.valueAsNumber;
    $('.error').hidden=valid;
    $('.summary').hidden=!valid;
    $('.layout').hidden=!valid;
    $('.result .pill').disabled=!valid;
    $('.share').disabled=!valid;
    $('#share-notice').textContent='';
    const url=new URL(location.href);
    const params={series:panel.id,finish:finish[0]};
    if(valid) Object.assign(params,{width,height});
    url.search=new URLSearchParams(params);
    history.replaceState(null,'',url);
    syncLanguages();
    if(!valid) {setQuote(null);return;}
    const cols=Math.ceil(width/panel.width),rows=Math.ceil(height/panel.height);
    const count=cols*rows;
    const total=money(count*finish[2]);
    $('#count').textContent=`${cols} × ${rows} = ${count} ${t('шт.','pcs')}`;
    $('#total').textContent=total;
    wall.style.setProperty('--ratio',width/height);
    wall.style.setProperty('--size',`${panel.width/width*100}% ${panel.height/height*100}%`);
    url.hash='estimate';
    setQuote({panel:$('#chosen').textContent,summary:`${width} × ${height} ${cm} · ${count} × ${money(finish[2])} = ${total}`,url:url.href});
  }
  series.forEach((b,i)=>b.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    selectSeries(products[i]);
  }));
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
  selectSeries(panel,finish);
}
