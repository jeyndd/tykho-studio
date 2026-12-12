export default function dialogs({ t, closeBtn, icon, crumb }) {
  const opts = [t('Дім','Home'),t('Кафе чи ресторан','Café or restaurant'),t('Офіс','Office'),t('Інше','Other')];
  return `<dialog id="sound" class="panel" aria-labelledby="sound-title">
    ${closeBtn}${crumb(t('Звукова студія','Listening room'))}
    <h2 id="sound-title">${t('Почуйте <em>різницю</em>','Hear the <em>difference</em>')}</h2>
    <p>${t('Перемикайте акустику, поки грає музика. Прислухайтеся до пауз між нотами.', 'Switch the acoustics while the music plays. Listen to the pauses between notes.')}</p>
    <div class="audio-graph"><canvas aria-hidden="true"></canvas><button class="circle play" aria-label="${t('Відтворити','Play')}">${icon('play')}${icon('pause')}</button></div>
    <div class="modes"><button data-acoustics="0" aria-pressed="true">${t('Без панелей','Bare walls')}</button><button data-acoustics="1" aria-pressed="false">${t('З панелями','With panels')}</button></div>
    <p class="note">${t('Симуляція відлуння для порівняння. Реальне звучання залежить від кімнати й розташування панелей.', 'This simulated reverb is illustrative. Actual sound depends on the room and the position of the panels.')}</p>
    <output class="notice"></output>
  </dialog>
  <dialog id="brief" class="panel" aria-labelledby="brief-title">
    ${closeBtn}${crumb(t('Перший крок','Get started'))}
    <h2 id="brief-title">${t('Ваш <em>проєкт</em>','Your <em>project</em>')}</h2>
    <p>${t('Збережіть бриф для обговорення зі студією. У демоверсії всі дані залишаються у вашому браузері.', 'Save a brief to discuss with the studio. This demo keeps your details in your browser.')}</p>
    <form>
      <label>${t('Тип простору','Space')}<select name="space">${opts.map(o=>`<option>${o}</option>`).join('')}</select></label>
      <label>${t('Що хочете змінити?','What would you like to change?')}<textarea rows="3" name="goal" maxlength="1000" placeholder="${t('Наприклад, зменшити відлуння у вітальні…','For example, reduce the echo in my living room…')}"></textarea></label>
      <div class="brief-quote" hidden><b></b><span></span></div>
      <a class="text-link add-quote" href="collection.html#estimate">${t('Додати розрахунок','Add an estimate')}${icon('ne')}</a>
      <div class="export"><button class="pill" type="submit">${t('Завантажити .txt','Download .txt')}${icon('save')}</button><button class="text-link" type="button" data-copy>${t('Копіювати','Copy')}${icon('copy')}</button></div>
      <output class="notice"></output>
    </form>
  </dialog>`;
}
