import {setupSound} from './sound.js';
import {setupCollection} from './collection.js?v=2';
import {setupMotion, revealSlats} from './motion.js';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const t = (ua,en) => document.documentElement.lang==='uk'?ua:en;
let quote = null;
const menu=$('#menu');
const brief=$('#brief');
for (const b of $$('[data-open]')) b.addEventListener('click',()=>{
  if(menu.open)menu.close();
  const modal = document.getElementById(b.dataset.open);
  if(modal===brief) prepareBrief();
  modal.showModal();
});
for(const dialog of $$('dialog')) {
  dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(dialog.id==='zoom'||e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom) dialog.close();
  });
}
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.close()));
function syncLanguages(){
  for(const a of $$('.languages a')) {
    a.search=location.search;
    a.hash=location.hash;
  }
}
syncLanguages();
window.addEventListener('hashchange',syncLanguages);
setupSound(t);
if($('.hero')) gallery();
if($('.catalog')) setupCollection({$, $$, t, copy, syncLanguages, setQuote: value=>{quote=value}});
setupMotion();

function gallery(){
  const scenes=$$('.scene');
  const pin=$('.hotspot');
  const hero=$('.hero');
  let index=0;
  function toggle(open) {
    $('#info').hidden=!open;
    pin.setAttribute('aria-expanded',String(open));
  }
  function slide(delta) {
    toggle(false);
    revealSlats(scenes[index],delta);
    index=(index+delta+scenes.length)%scenes.length;
    scenes.forEach((img,i)=>{
      img.classList.toggle('current',i===index);
      img.setAttribute('aria-hidden',String(i!==index));
      $$('.featured a')[i].hidden=i!==index;
      $$('.pin-card a')[i].hidden=i!==index;
    });
    $('#slide-num').textContent='0'+(index+1);
    $('.track').style.setProperty('--pos',`${index*100}%`);
  }
  for(const b of $$('[data-step]')) b.addEventListener('click',()=>slide(Number(b.dataset.step)));
  pin.addEventListener('click',()=>toggle($('#info').hidden));
  document.addEventListener('click',e=>{if(!e.target.closest('.pin'))toggle(false)});
  document.addEventListener('focusin',e=>{if(!e.target.closest('.pin'))toggle(false)});
  document.addEventListener('keydown',e=>{
    if($('dialog[open]')||e.altKey||e.metaKey||hero.getBoundingClientRect().bottom<innerHeight/3)return;
    if(e.key==='Escape'&&!$('#info').hidden){toggle(false);pin.focus()}
    if(e.key==='ArrowLeft'||e.key==='ArrowRight')slide(e.key==='ArrowLeft'?-1:1);
  });
  let start;
  hero.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
  hero.addEventListener('touchend',e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX;
    const dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)slide(dx<0?1:-1);
    start=null;
  });
}

async function copy(text,output) {
  try {
    await navigator.clipboard.writeText(text);
    output.textContent=t('Скопійовано','Copied');
  }catch {
    const box=document.createElement('textarea');
    box.readOnly=true;
    box.value=text;
    output.textContent=t('Виділіть і скопіюйте текст','Select and copy the text');
    output.append(box);
    box.select();
  }
}

const form=brief.querySelector('form');
const notice=brief.querySelector('output');
try {
  const draft = JSON.parse(sessionStorage.getItem('tykho-draft'));
  if(draft){
    form.space.selectedIndex=draft.space;
    form.goal.value=draft.goal;
  }
} catch {}
form.addEventListener('input',()=>{
  notice.textContent='';
  try {sessionStorage.setItem('tykho-draft',JSON.stringify({space:form.space.selectedIndex,goal:form.goal.value}))}catch{}
});
function prepareBrief(){
  $('.brief-quote').hidden=!quote;
  $('.add-quote').hidden=!!quote;
  if(quote) {
    $('.brief-quote b').textContent=quote.panel;
    $('.brief-quote span').textContent=quote.summary;
  }
  notice.textContent='';
}
function asText() {
  const lines = ['Tykho Studio',t('Бриф проєкту','Project brief'),form.space.value,form.goal.value.trim()];
  if(quote) lines.push('',quote.panel,quote.summary,t('Орієнтовно, без монтажу й доставки.','Estimate excluding installation and delivery.'),quote.url);
  return lines.join('\n');
}
form.addEventListener('submit',e=>{
  e.preventDefault();
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\uFEFF',asText()],{type:'text/plain;charset=utf-8'}));
  a.download='tykho-brief.txt';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),5000);
});
$('[data-copy]').addEventListener('click',()=>copy(asText(),notice));
$('.add-quote').addEventListener('click',e=>{
  if($('.catalog')) {
    e.preventDefault();
    brief.close();
    location.hash='estimate';
    $('#width').focus();
  }
});
