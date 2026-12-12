// Sizes in cm (depth in mm). Prices per panel and absorption % at each
// frequency are illustrative values for the fictional studio, not test data.
export function panels(t) {
  return [
    {
      id: 'linea', name: 'Linea', room: 'lounge', width: 60, height: 280, depth: 22,
      surface: t('Дерево та фетр','Wood and felt'),
      absorption: {125: 20, 500: 65, 2000: 75},
      type: t('Рейкові панелі', 'Slatted panels'),
      material: t('Шпон горіха й акустичний фетр', 'Walnut veneer and acoustic felt'),
      finishes: [
        ['walnut', t('Горіх', 'Walnut'), 3180],
        ['oak', t('Світлий дуб', 'Light oak'), 2940],
        ['ash', t('Чорний ясен', 'Black ash'), 3360]
      ],
      description: t('Тонкі рейки зі шпону задають ритм стіні. Між ними відкривається шар щільного фетру, що поглинає частину звуку.', 'Slim veneer slats give the wall a steady rhythm. The gaps expose a dense felt backing that absorbs sound.'),
      alt: t('Горіхові рейки, помаранчеве крісло та хромований торшер у вітальні', 'Walnut slats behind a burnt orange lounge chair and chrome floor lamp'),
      project: t('Квартира на Подолі', 'Podil apartment'),
      location: t('Київ', 'Kyiv'), kind: t('Житловий простір', 'Residential'), area: '12', year: 2026,
      task: t('У вітальні з високою стелею та дубовою підлогою музика довго відлунювала після кожної паузи.', 'In this tall living room with oak floors, the music lingered through every pause.'),
      solution: t('Ми закрили стіну за кріслом рейками Linea на чорному фетрі. Біля вікна залишили місце для штори, а крок рейок підібрали під ширину паркетної дошки.', 'We lined the wall behind the listening chair with Linea slats on black felt. We left a recess for the curtain and matched the spacing of the slats to the oak floorboards.')
    },
    {
      id: 'onda', name: 'Onda', room: 'cafe', width: 60, height: 120, depth: 45,
      surface: t('Рельєфний фетр','Sculpted felt'),
      absorption: {125: 35, 500: 85, 2000: 90},
      type: t('Фетрові панелі', 'Felt panels'),
      material: t('Формований ПЕТ-фетр', 'Moulded PET felt'),
      finishes: [
        ['olive', t('Олива', 'Olive'), 1620],
        ['clay', t('Теракота', 'Terracotta'), 1620],
        ['graphite', t('Графіт', 'Graphite'), 1560]
      ],
      description: t('Глибокі хвилі з формованого фетру м’яко розсіюють світло. Рельєфна поверхня допомагає приглушити гул голосів у відкритих просторах.', 'Deep folds of moulded felt soften the light. The textured surface helps quiet the hum of conversation in open spaces.'),
      alt: t('Оливкові хвилі фетру за столиком кав’ярні біля вікна', 'Fluted olive felt behind a café table near the window'),
      project: t('Кав’ярня Misto', 'Misto café'),
      location: t('Львів', 'Lviv'), kind: t('Кав’ярня', 'Hospitality'), area: '18', year: 2025,
      task: t('У вузькій залі з кам’яною підлогою розмови за сусідніми столиками зливалися в один гул.', 'In the narrow café, conversations at neighbouring tables blended into a single hum above the stone floor.'),
      solution: t('Уздовж спільної лави ми розмістили рельєфні панелі Onda. М’яка поверхня за спинами гостей поглинає частину відбитого звуку, а оливковий фетр продовжує лінію шкіряної оббивки.', 'A continuous run of Onda panels follows the banquette. The soft surface behind guests absorbs reflected sound, while the olive felt picks up the colour of the leather seats.')
    },
    {
      id: 'modulo', name: 'Modulo', room: 'atelier', width: 80, height: 60, depth: 40,
      surface: t('Лляна тканина','Linen fabric'),
      absorption: {125: 30, 500: 75, 2000: 95},
      type: t('Текстильні панелі', 'Textile panels'),
      material: t('Лляна тканина та волокниста основа', 'Linen over a fibre core'),
      finishes: [
        ['sand', t('Пісок', 'Sand'), 1280],
        ['pearl', t('Перлина', 'Pearl'), 1280],
        ['cocoa', t('Какао', 'Cocoa'), 1390]
      ],
      description: t('Об’ємні модулі в лляній оббивці можна комбінувати на стіні. Волокниста основа за тканиною пом’якшує відлуння під час розмов і відеодзвінків.', 'Combine linen-covered modules across a wall. The fibre core behind the weave softens reflections during conversations and video calls.'),
      alt: t('Світлі лляні модулі на стіні кабінету за дерев’яним столом', 'Light linen modules behind a wooden desk in a home office'),
      project: t('Кабінет архітектора', 'Architect’s study'),
      location: t('Одеса', 'Odesa'), kind: t('Робочий простір', 'Workspace'), area: '8', year: 2025,
      task: t('За робочим столом біля великого вікна добре чути, як власний голос повертається від стіни під час відеодзвінків.', 'At the desk by the large window, a speaker could hear their own voice bouncing off the wall during calls.'),
      solution: t('Ми зібрали композицію з текстильних модулів на рівні робочого місця. Зміщені стики підкреслюють малюнок сонячних тіней, а теплий льон урівноважує темний дуб столу.', 'We arranged upholstered panels around the desk at seated height. The offset seams trace the changing shadows, and warm linen balances the dark oak of the desk.')
    }
  ];
}
