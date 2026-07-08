# GitHub Pages Deployment

## Configuration

- `vite.config.js` base route set to `/hendeu-portfolio/`
- GitHub Actions workflow created at `.github/workflows/deploy.yml`
- `package.json` includes:
  - `npm run build`
  - `npm run deploy`

## Deployment steps

1. Ensure the repository name is `hendeu-portfolio`.
2. Push the `main` branch to GitHub.
3. The workflow will build and publish `dist` to GitHub Pages.

## Local deploy command

```bash
npm install
npm run build
npm run deploy
```
