import { PROJECTS } from '@/lib/projects';

export const works = [
  {
    name: 'LugoTUI',
    project: PROJECTS[0],
    url: 'https://vintlgvard.github.io/LugoTUI/#orbit',
    action: ['Run Orbit in Go/WASM', 'Запустить Orbit на Go/WASM'],
    type: ['Terminal UI engine', 'Движок терминальных интерфейсов'],
    headline: ['Keep typing.', 'Продолжайте ввод.'],
    body: [
      'LugoTUI lets you rearrange a terminal app while it runs. Go keeps the widgets and their state. Lua controls the layout. Try a typo in a slot name, then keep typing without clicking back into the field.',
      'В демо Orbit за виджеты терминала и их состояние отвечает Go. Расположение задаёт Lua. Разметку можно менять прямо во время ввода. Если ошибиться в имени слота, на экране останется последняя рабочая версия.',
    ],
  },
  {
    name: 'BreweryX',
    project: PROJECTS[1],
    url: 'https://breweryx.vintlgvard.com/en',
    ruUrl: 'https://breweryx.vintlgvard.com/ru',
    action: ['Open editor', 'Открыть редактор'],
    type: ['Minecraft recipe editor', 'Редактор рецептов для Minecraft'],
    headline: ['From recipe to YAML.', 'Из рецепта в YAML.'],
    body: [
      'I built a recipe editor for the BreweryX Minecraft plugin. Pick ingredients and set the brewing time, then check the generated YAML before you download it.',
      'Выберите ингредиенты и задайте время варки. Редактор сразу покажет, как рецепт будет выглядеть в YAML для плагина BreweryX. Готовый файл можно скачать.',
    ],
  },
  {
    name: 'Steam PricePerHour',
    project: PROJECTS[2],
    url: 'https://github.com/VintlGvard/Steam_PricePerHour',
    action: ['Open repository', 'Репозиторий'],
    type: ['Browser extension', 'Браузерное расширение'],
    headline: ['What does an hour cost?', 'Сколько стоит час?'],
    body: [
      'My browser extension shows the cost per hour next to the price on Steam. Play a $30 game for ten hours and it costs $3 an hour. What if you play for fifty?',
      'Если игра стоит 30 долларов и вы проведёте в ней 10 часов, час игры обойдётся в 3 доллара. Расширение показывает эту цифру рядом с ценой в Steam.',
    ],
  },
];
