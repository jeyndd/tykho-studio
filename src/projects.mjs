export default function projects({ t, pic, projects, icon, link, crumb }, items) {
  return `<div class="wrap cases">
    <div class="project-heading"><h1>${t('Наші <em>проєкти</em>','Our <em>projects</em>')}<sup>(03)</sup></h1>
    <nav aria-label="${projects}">${items.map((p,i)=>`<a href="#${p.room}">0${i+1} · ${p.location}${icon('down')}</a>`).join('')}</nav></div>
    ${items.map((p,i)=>`<article id="${p.room}">
      <div class="case-photo"><img alt="${p.alt}" src="${pic(p.room)}" ${i?'loading="lazy"':'fetchpriority="high"'}>
        <a class="case-mat" href="${link(p)}"><img src="${pic(p.id,true)}" alt="">${p.name} · ${p.finishes[0][1]} ${icon('ne')}</a>
      </div>
      <div class="case-copy">
        <div>${crumb('0'+(i+1)+' &nbsp;/&nbsp; '+p.kind)}<h2>${p.project}</h2><div class="case-meta">${p.location} &nbsp; · &nbsp; ${p.year} &nbsp; · &nbsp; ${p.area} ${t('м² панелей','m² of panels')}</div></div>
        <div><p>${p.task}</p><p>${p.solution}</p><a class="text-link" href="${link(p)}">${t('Панелі','Discover')} ${p.name}${icon('ne')}</a></div>
      </div>
    </article>`).join('')}
  </div>`;
}
