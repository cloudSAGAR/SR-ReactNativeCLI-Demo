# AI × React Native Lab

The dashboard is a separate React application. Assignment descriptions and curriculum live in `../learning-data/`. The build embeds the Markdown documents from `../docs/` and `../CLAUDE.md`.

## Run locally

From this directory, run `npm install` followed by `npm run dev`. Open the local URL printed by the server. Restart the server after editing Markdown documents to refresh embedded copies.

## Build

Run `npm run build`. The static site is in `dist/`, and `dist/lab-standalone.html` can be opened directly in a browser. Publish the static site to an approved hosting location when deployment is authorized.

Personal notes, exercise checks and prompt entries are stored in browser local storage. Export them from the dashboard to retain a JSON copy. They do not sync to GitHub or other devices. Update version-controlled records separately after review.

The mobile AI Training tab awaits approval of U06. The hosted dashboard is updated after an approved merge to main.

## GitHub Pages

The workflow in `.github/workflows/learning-dashboard-pages.yml` builds and publishes the dashboard on pushes to `main` after the learning branch is reviewed and merged. In the repository settings, select **Pages → Build and deployment → GitHub Actions** as the publishing source. The deployment action reports the actual public URL after a successful run. The expected project URL is https://cloudsagar.github.io/SR-ReactNativeCLI-Demo/.

The workflow publishes the dashboard build, including the learning documents embedded in it. Review those documents before approving a push. Browser-local notes are not published.
