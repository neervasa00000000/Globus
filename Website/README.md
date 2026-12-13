# Globus home page

A responsive, single-page introduction to Globus for Apple Vision Pro. Built with plain HTML, CSS and JavaScript. No build step, framework, external scripts, analytics or API keys are required.

## Live site

https://neervasa00000000.github.io/Globus/

## Local files

All source files are in the repository’s `Website/` folder. `index.html` contains the page content, `styles.css` controls its appearance, and `script.js` draws the interactive globe preview.

## Preview

Run `python3 -m http.server 4173 --directory Website` from the repository root and open http://localhost:4173. The page uses relative asset URLs so it also works under GitHub Pages' `/Globus/` path.

## Publishing

The default source branch is `codex/globus-website`, whose root contains only `Website/`. GitHub Pages serves generated output from the separate `codex/pages-deploy` branch, keeping the public URL unchanged without adding root-level workflow files.

After editing, commit your changes, then run from the repository root:

```sh
sh Website/publish.sh
```

The script pushes the source branch and publishes the committed `Website/` directory to the deployment branch. The deployment branch is generated output; edit the source branch instead. No application code is stored or changed here.

## Imagery and product status

The globe illustration uses the NASA GIBS `BlueMarble_NextGeneration` global composite, retrieved as a 4096 × 2048 JPEG. Credit: **NASA Earth Observatory**.

- Dataset: https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/
- Source: https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.1.1&LAYERS=BlueMarble_NextGeneration&STYLES=&SRS=EPSG:4326&BBOX=-180,-90,180,90&WIDTH=4096&HEIGHT=2048&FORMAT=image/jpeg
- NASA media guidance: https://www.nasa.gov/nasa-brand-center/images-and-media/

The web globe is an illustrative interactive preview, not a screenshot or embedded version of the visionOS app. No Esri imagery is bundled in or requested by this website. The page identifies Globus as a development preview and does not claim a public App Store release or verified live multi-headset SharePlay. Apple Vision Pro is a trademark of Apple Inc.
