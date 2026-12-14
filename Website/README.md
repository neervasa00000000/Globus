# Globus website

Live: https://neervasa00000000.github.io/Globus/

The single page is `Website/index.html`, including its styles. It contains the project title, a short introduction to Globus, authors, download status, and video status. Replace the download and video placeholders with public links when available. The app repository is currently private; do not publish its archive URL as a public download.

All source files stay inside `Website/`. The `codex/pages-deploy` branch is generated publishing output, not a second source website.

After editing and committing the page on `codex/globus-website`, publish with:

```sh
sh Website/publish.sh
```
