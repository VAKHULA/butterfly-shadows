[English](README.md) · **Українська**

# Тіні метеликів

Метеликів тут немає, є лише поодинокі крила, що стирчать зі стіни. Дві кольорові лампи гойдаються в протилежні боки, і їхні тіні домальовують кожному крилу пару.

Потягніть, щоб глянути на стіну збоку, прокрутіть, щоб наблизити, а кольори світла змініть на панелі.

Чистий HTML, CSS і один JavaScript-модуль. [three.js](https://threejs.org) підключено з CDN, збирання немає: Yarn потрібен лише для локального dev-сервера.

<p align="center">
  <a href="https://vakhula.github.io/butterfly-shadows/">
    <img src="shadows.webp" alt="Лампа гойдається перед стіною, а бурштинові та сині тіні крил рухаються, мов метелики: відкрити живу версію" width="100%">
  </a>
</p>

**Превʼю:** https://vakhula.github.io/butterfly-shadows/

**Натхнення:** [Shadows makes butterflies!](https://www.reddit.com/r/oddlysatisfying/comments/1m0amth/shadows_makes_butterflies/) від u/na7oul на r/oddlysatisfying

```
index.html     сторінка та import map з версією three.js
css/style.css  усі стилі
js/main.js     3D-сцена, світло і гойдання
assets/        моделі крила й лампи
shadows.webp   зациклена анімація для цього README
preview.jpg    картинка для превʼю посилань
404.html       сторінка «не знайдено»
package.json   dev-сервер (five-server)
.nvmrc         версія Node.js (26)
.nojekyll      каже GitHub публікувати файли як є
```

## Як це працює

- **Тіні:** тінь крила падає в протилежний від джерела світла бік, тож дві тіні розходяться. Тінь освітлює тільки друге джерело, тому вона набуває його кольору.
- **Гойдання:** джерела світла рухаються ліворуч і праворуч за однією синусоїдою, одне з них дзеркально. Лампа гойдається разом із першим.
- **Розташування:** крила розкидано випадково, тож після кожного перезавантаження картинка нова.

## Налаштування

Це константи на початку `js/main.js`:

| Константа | Значення | Що змінює |
| --- | --- | --- |
| `WINGS` | `10` | кількість крил |
| `SPREAD` | `6` | сторона квадрата, в якому розкидано крила |
| `LIGHT_SWING` | `3` | як далеко світло відходить у кожен бік |
| `BULB_SWING` | `0.5` | як сильно нахиляється лампа, в радіанах |
| `colors` | `#ffbf00`, `#06a8c4` | початкові кольори світла |

Щоб оновити three.js, змініть версію в обох рядках import map в `index.html`.

## Dev-сервер

Потрібні Node.js 26 і Yarn. Якщо у вас nvm, перемкніться на потрібну версію Node.js у папці проєкту:

```sh
nvm use
```

Один раз встановіть залежності:

```sh
yarn install
```

Потім запускайте:

```sh
yarn dev
```

Відкриється `http://localhost:5500`, і сторінка перезавантажуватиметься щоразу, коли ви зберігаєте файл. Відкрити `index.html` просто з диска не вийде: браузери блокують там модулі.

## Публікація

GitHub Pages публікує гілку `main`: кожен push оновлює сайт приблизно за хвилину.

У копії цього репозиторію ввімкніть це один раз: Settings → Pages → *Deploy from a branch* → `main` → `/ (root)` → Save.

Якщо репозиторій називається інакше або сайт має власний домен, змініть посилання `/butterfly-shadows/` у `404.html` і адреси `og:` в `index.html`.

## Автори

- Крило: вирізано з моделі [Animated Butterfly](https://sketchfab.com/3d-models/animated-butterfly-d4fbcbaab845402999f30c5aa75851e6) від [Artistic_side](https://sketchfab.com/leorehman333), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Зміни: одне крило замість цілого метелика, без текстури й анімації.
- Лампа: [Vintage incandescent lamp](https://www.blenderkit.com/asset-gallery-detail/3918ec8a-2f5f-4cc5-a8c3-6d61c23642f3/) від [Oleksii Humeniuk](https://www.artstation.com/zloy-caleb), [BlenderKit Royalty Free](https://www.blenderkit.com/docs/licenses/).
- Структура проєкту: [github-pages-starter](https://github.com/VAKHULA/github-pages-starter).
