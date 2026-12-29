# Грань

[Открыть инструмент](https://pentaoo.github.io/gran-cube-synth/) · [Смотреть видео (MP4)](https://pentaoo.github.io/gran-cube-synth/preview/gran-live.mp4) · [Открыть исходники](https://github.com/pentaoo/gran-cube-synth/tree/codex/source) · [Как использовался ИИ](AI_USAGE.md) · [Макет интерфейса в Figma](https://www.figma.com/design/12N30mInfMIM1zzQSn4er2/?node-id=12-404)

«Грань» — одностраничный синтезатор на React. Поверните куб, чтобы выбрать один из шести жанров, или сдвиньте горизонтальный слой, чтобы изменить одну партию. В ручном режиме повторяются три выбранные фразы. Нажмите «Вручную», чтобы включить автоигру и услышать вариации и переходы между жанрами.

Исходники и тесты находятся в ветке `codex/source`. В `main` лежит собранный сайт для GitHub Pages.

## Первый эксперимент

1. Нажмите «Играть». В бум-бэпе при 89 BPM барабаны звучат на шагах 1, 3 и 7.
2. Во время второго такта потяните нижний ряд вправо. Со следующего такта добавятся удары бочки на шагах 4 и 8. Эти шаги подсветятся на два повтора.
3. Нажмите «Соло» рядом с барабанами и потяните тот же ряд влево. Вы услышите исходный ритм. Повторное нажатие «Соло» вернёт все три голоса.

## Управление

На передней грани сверху вниз расположены мелодия, бас и барабаны. В каждом ряду три фразы по восемь шагов. Знак движется вместе с плиткой. Куб запоминает правки каждой плитки отдельно для каждого голоса и жанра. Они сохраняются до сброса или перезагрузки страницы.

| Действие | Как выполнить |
| --- | --- |
| Повернуть слой | Потяните переднюю плитку по горизонтали или вертикали. |
| Сменить жанр | Нажмите на верхнюю или боковую грань, воспользуйтесь кнопками со стрелками или наведите курсор на куб и проведите двумя пальцами по трекпаду. |
| Изменить фразу | Нажмите на переднюю плитку или название голоса. Редактор включит ручной режим. На вкладке «Партии» выберите фразу и измените шаг. Во время игры стрелка у голоса указывает на фразу для следующего такта. После остановки можно прослушать фразу отдельно. |
| Настроить голос | «Синтез» управляет громкостью и тембром дорожки. В «Эффектах» можно добавить и настроить параллельные посылы этой дорожки. |
| Обработать весь микс | Во время игры откройте FX, удерживайте один или несколько пэдов и меняйте глубину. При отпускании пэда эффект выключится. У эха и зала останется хвост. |
| Остановить или сбросить | После «Стоп» следующий запуск начнётся с первой доли. Нажмите «Сначала» и подтвердите сброс, чтобы вернуть исходную раскладку, звук, ручной режим и настройки. |

После нажатия «Играть» фокус переходит на куб.

- Стрелки поворачивают куб, `Shift` со стрелкой поворачивает выбранный слой. Изначально выбрана левая плитка нижнего ряда.
- `1`, `2` и `3` открывают редактор мелодии, баса и барабанов соответственно. `Enter` открывает выбранную плитку, `F` переключает фронтальный вид.
- Пробел на сцене запускает или останавливает игру. `Esc` закрывает редактор или FX.
- В открытой панели FX клавиши `Q`, `W`, `E` включают фильтр, эхо и зал, а `A`, `S`, `D` — дробь, биткраш и ленту. Работают и соответствующие клавиши русской раскладки. Для последних трёх эффектов нужен AudioWorklet. Используйте HTTPS, `localhost` или `127.0.0.1`.

## Локальный запуск

Для Vite 7 нужны npm и Node.js (20.x начиная с 20.19.0 либо 22.12.0 и выше). Проект проверен на Node.js 22.23.2 и 24.12.0. Версии зависимостей зафиксированы в [package-lock.json](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/package-lock.json).

```sh
git clone -b codex/source https://github.com/pentaoo/gran-cube-synth.git
cd gran-cube-synth
npm ci
npm run dev
```

Откройте локальный адрес из вывода Vite. Прямой запуск `index.html` через `file://` не поддерживается.

## Тесты и сборка

В корне проекта выполните `npm test`. Тесты проверяют [повороты куба](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/test/cube-score.test.js), [жесты](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/test/trackpad-swipe.test.js), [состояние партий](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/test/performance-state.test.js), [автоигру](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/test/composition.test.js), [аудиограф](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/test/audio.test.js), [цифровые эффекты](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/test/performance-effects.test.js) и [реакцию сцены](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/test/scene-motion.test.js). Для проверки звука и подсветки в браузере повторите первый эксперимент.

| Где будет работать сайт | Собрать | Проверить локально |
| --- | --- | --- |
| В корне домена | `npm run build` | `npm run preview` |
| На GitHub Pages | `npm run build -- --base=/gran-cube-synth/` | `npm run preview -- --base=/gran-cube-synth/` |

Обе сборки записывают результат в `dist/`. Для Pages опубликуйте содержимое этой папки по пути `/gran-cube-synth/`. Vite включает в сборку шрифты, значок вкладки и модуль AudioWorklet.

## Карта проекта

| Путь | Что здесь находится |
| --- | --- |
| [index.html](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/index.html) | Загрузчик Vite с контейнером `#root` и ссылкой на [точку входа React](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/index.jsx). |
| [src/pages](https://github.com/pentaoo/gran-cube-synth/tree/codex/source/src/pages/) | Единственная страница синтезатора — [SynthPage.jsx](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/pages/SynthPage.jsx). |
| [src/javascripts](https://github.com/pentaoo/gran-cube-synth/tree/codex/source/src/javascripts/) | [Компоненты React](https://github.com/pentaoo/gran-cube-synth/tree/codex/source/src/javascripts/components/), [сцена](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/cube-scene.js), [секвенсор](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/composition.js) и [звуковой движок](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/music.js). |
| [src/stylesheets](https://github.com/pentaoo/gran-cube-synth/tree/codex/source/src/stylesheets/) | [index.css](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/stylesheets/index.css) задаёт порядок подключения. После [сброса](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/stylesheets/reset.css), [шрифтов](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/stylesheets/fonts.css) и [кнопок](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/stylesheets/controls.css) идут [компоновка](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/stylesheets/layout.css) и стили компонентов. [Адаптивные правила](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/stylesheets/adaptive.css) подключаются последними. |
| [src/fonts](https://github.com/pentaoo/gran-cube-synth/tree/codex/source/src/fonts/) | [index.css](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/fonts/index.css) подключает Manrope и IBM Plex Mono из локальных пакетов Fontsource. |
| [src/images](https://github.com/pentaoo/gran-cube-synth/tree/codex/source/src/images/) | [favicon.svg](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/images/favicon.svg) задаёт значок вкладки. Сам куб отрисовывается программно. |
| [test](https://github.com/pentaoo/gran-cube-synth/tree/codex/source/test/) | Тесты на встроенном модуле `node:test`. Команды запуска определены в [package.json](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/package.json). |
| [LICENSES](https://github.com/pentaoo/gran-cube-synth/tree/codex/source/LICENSES/) | Тексты лицензий библиотек и шрифтов. |

## Как устроена страница React

[Точка входа](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/index.jsx) вызывает `createRoot` и монтирует [SynthPage](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/pages/SynthPage.jsx). Страница связывает сцену, выбранную плитку, редактор и транспорт. У каждого из трёх хуков своя задача.

| Хук | Ответственность |
| --- | --- |
| [useScore](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/hooks/use-score.js) | Хранит раскладку, выбор фраз, настройки и правки шагов. Передаёт одну и ту же партитуру интерфейсу и секвенсору. |
| [useCubeScene](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/hooks/use-cube-scene.js) | Подключает трёхмерную сцену к странице, передаёт жесты и результат поворота обратно в React, освобождает ресурсы при закрытии. |
| [useTransport](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/hooks/use-transport.js) | Запускает аудио по действию пользователя, управляет воспроизведением, соло и прослушиванием фразы, отслеживает звучащий шаг. |

### Где искать элементы интерфейса

- [SynthHeader](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/components/synth-header.jsx) объединяет сброс, режим и полноэкранный просмотр. [Transport](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/components/transport.jsx) отвечает за воспроизведение и стрелки жанров.
- [CubeStage](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/components/cube-stage.jsx) принимает команды клавиатуры. [StageLabel и CubeGuide](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/components/performance-display.jsx) показывают жанр, темп и результат поворота.
- [Voices](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/components/voices.jsx) показывает три партии, текущий шаг и ожидаемые изменения. [InstrumentEditor](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/components/instrument-editor.jsx) загружается при открытии через `React.lazy`. Его вкладки `Parts`, `Synthesis` и `Effects` управляют шагами, тембром и обработкой выбранного голоса. Начальные значения заданы в [instrument-settings.js](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/instrument-settings.js).
- Пэд «Эхо» в [FxPanel](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/components/fx-panel.jsx) и клавиша W управляют одним эффектом `echo`. Пока пэд нажат, [live-effects.js](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/live-effects.js) направляет сигнал всего микса в задержку. После отпускания посыл закрывается и повторы затихают.

## От поворота куба до звука

1. [cube-scene.js](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/cube-scene.js) находит плитку по пересечению луча с блоком и поворачивает слой на 90°. [cube-score.js](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/cube-score.js) переводит нормаль передней грани в координаты блока и определяет видимый знак. Ряд задаёт голос, столбец — позицию фразы.
2. [Секвенсор](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/composition.js) фиксирует партитуру в начале такта. В ручном режиме он повторяет выбранные фразы. В автоигре он строит вариации по [жанровым аранжировкам](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/station-arrangements.js). Форма длится `4 × round(BPM / 16)` тактов. Каждые четыре такта автоматика может повернуть слой, в конце формы меняет грань.
3. [Instrument](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/music.js) планирует ноты по часам `AudioContext`, синтезирует звук и задаёт панораму. На каждой дорожке прямой сигнал суммируется с [параллельными посылами](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/effect-rack.js). По умолчанию у мелодии включён дилей, у барабанов — сатурация и реверберация.
4. Три дорожки с независимыми уровнями сходятся в общий микс. При открытии FX модуль [live-effects.js](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/live-effects.js) подключает общую обработку, включая [цифровой процессор AudioWorklet](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/performance-processor.js). На выходе стоят компрессор и мягкий ограничитель.
5. Сцена получает метки времени звука для подсветки плиток. Three.js задаёт геометрию и камеру, [WebGL](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/lit-cube.js) и [шейдеры](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/cube-shaders.js) рисуют материал и гравировки, [space.js](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/space.js) отвечает за фон и отражения. Без WebGL работает [векторный куб](https://github.com/pentaoo/gran-cube-synth/blob/codex/source/src/javascripts/vector-cube.js).

## Использование ИИ

Сведения об использовании ИИ при разработке собраны в [AI_USAGE.md](AI_USAGE.md).
