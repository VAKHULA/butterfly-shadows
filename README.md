**English** · [Українська](README.uk.md)

# Butterfly shadows

There are no butterflies here, only single wings that stick out of a wall. Two coloured lights swing in opposite directions, and the shadows they cast turn each wing into a pair.

Drag to look at the wall from the side, scroll to zoom, change the light colours in the panel.

Plain HTML, CSS and one JavaScript module. [three.js](https://threejs.org) comes from a CDN and there is no build step: Yarn is only used for the local dev server.

<p align="center">
  <a href="https://vakhula.github.io/butterfly-shadows/">
    <img src="shadows.webp" alt="A bulb swings in front of a wall, and amber and blue shadows of single wings move like butterflies: open the live version" width="100%">
  </a>
</p>

**Live preview:** https://vakhula.github.io/butterfly-shadows/

**Inspired by:** [Shadows makes butterflies!](https://www.reddit.com/r/oddlysatisfying/comments/1m0amth/shadows_makes_butterflies/) by u/na7oul on r/oddlysatisfying

```
index.html     page and the import map with the three.js version
css/style.css  all styles
js/main.js     3D scene, lights and the swing
assets/        wing and bulb models
shadows.webp   looped animation for this README
preview.jpg    picture for link previews
404.html       "page not found" page
package.json   dev server (five-server)
.nvmrc         Node.js version (26)
.nojekyll      tells GitHub to publish the files as they are
```

## How it works

- **Shadows:** each light casts the shadow of a wing away from itself, so the two shadows spread apart. A shadow is lit only by the other light, so it takes that light's colour.
- **Swing:** the lights move left and right along the same sine wave, one of them mirrored. The bulb swings with the first light.
- **Layout:** the wings are scattered at random, so every reload gives a new picture.

## Settings

They are constants at the start of `js/main.js`:

| Constant | Value | What it changes |
| --- | --- | --- |
| `WINGS` | `10` | number of wings |
| `SPREAD` | `6` | side of the square the wings are scattered over |
| `LIGHT_SWING` | `3` | how far the lights move to each side |
| `BULB_SWING` | `0.5` | how far the bulb tilts, in radians |
| `colors` | `#ffbf00`, `#06a8c4` | starting colours of the lights |

To update three.js, change the version in both lines of the import map in `index.html`.

## Dev server

Requires Node.js 26 and Yarn. With nvm, switch to the right Node.js version in the project folder:

```sh
nvm use
```

Install once:

```sh
yarn install
```

Then start it:

```sh
yarn dev
```

It opens `http://localhost:5500` and reloads the page every time you save a file. Opening `index.html` directly from the disk doesn't work: browsers block modules there.

## Publish

GitHub Pages publishes the `main` branch: every push updates the site in about a minute.

In a copy of this repository, turn it on once: Settings → Pages → *Deploy from a branch* → `main` → `/ (root)` → Save.

If the repository has a different name or the site gets its own domain, change the `/butterfly-shadows/` links in `404.html` and the `og:` addresses in `index.html`.

## Credits

- Wing: cut out of [Animated Butterfly](https://sketchfab.com/3d-models/animated-butterfly-d4fbcbaab845402999f30c5aa75851e6) by [Artistic_side](https://sketchfab.com/leorehman333), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: one wing instead of the whole butterfly, no texture, no animation.
- Lamp: [Vintage incandescent lamp](https://www.blenderkit.com/asset-gallery-detail/3918ec8a-2f5f-4cc5-a8c3-6d61c23642f3/) by [Oleksii Humeniuk](https://www.artstation.com/zloy-caleb), [BlenderKit Royalty Free](https://www.blenderkit.com/docs/licenses/).
- Project structure: [github-pages-starter](https://github.com/VAKHULA/github-pages-starter).
