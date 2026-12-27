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
      'In Orbit, Go owns the terminal widgets and their state. Lua decides where they go. You can reload the layout while typing. If a slot name is wrong, the last working screen stays in place.',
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
      'Pick ingredients and set the brewing time in your browser. The editor writes the YAML for the BreweryX plugin as you go, so you can check it before exporting.',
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
      'A $30 game costs $3 an hour if you play for ten hours. My extension puts that figure next to the price on Steam. Try a different price or playtime here.',
      'Если игра стоит 30 долларов и вы проведёте в ней 10 часов, час игры обойдётся в 3 доллара. Расширение показывает эту цифру рядом с ценой в Steam.',
    ],
  },
];
