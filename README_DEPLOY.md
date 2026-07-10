# GitHub Pages Deployment

This project is configured to deploy to GitHub Pages using Vite.

## Setup

1. Ensure the repository has a Git remote pointing to GitHub.
2. Push your branch to GitHub.
3. The deployment workflow runs on pushes to `main` or `master`.

## Commands

- `npm run build` — build production files in `dist`
- `npm run deploy` — deploy `dist` to the `gh-pages` branch via `gh-pages`

## Notes

- Vite `base` is set to `./` for relative asset paths.
- The workflow builds on GitHub Actions and publishes `dist` to `gh-pages`.
