# Cyberphox — Engineering & Technical Laboratory

A lightweight, responsive public website built with HTML, CSS and vanilla JavaScript. Designed for GitHub Pages.

## Contents

- `index.html` — homepage and tool directory
- `assets/css/style.css` — layout, theme and responsive styling
- `assets/js/main.js` — tool search, category filters and mobile navigation
- `assets/images/` — logo and favicon SVG assets

## Run locally

You can open `index.html` directly in a browser. For a local development server, use the VS Code Live Server extension.

## Publish with GitHub Pages

1. Create a public repository named exactly `cyberphox.github.io` under the `Cyberphox` account.
2. Upload the contents of this folder to the repository root. `index.html` must be at the root, not inside another nested folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for deployment, then visit `https://cyberphox.github.io`.

If Pages is already enabled for the repository, committing changes to the configured branch should trigger a new deployment automatically.

## Update workflow with Git

```powershell
git add .
git commit -m "Update Cyberphox homepage"
git push
```

## Notes

- The homepage currently lists planned tools; the calculator pages will be added separately.
- Google Fonts is used for typography. If the site must work without third-party requests, remove the `@import` line in `assets/css/style.css`; system font fallbacks are included.
- GitHub Pages publishes public repository content. Do not commit passwords, API keys, private data or proprietary source code.
