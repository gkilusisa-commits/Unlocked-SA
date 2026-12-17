# UNLOCKED SA website

Mobile-first React, TypeScript and Vite website for UNLOCKED SA, a locksmith and key shop in Fontainebleau, Randburg. The site includes 24/7 mobile callout details, key cutting and car key programming information, and direct call/WhatsApp links. This is a static frontend with no backend, API, database, authentication, booking system, or checkout.

## Local development

```sh
npm install
npm run dev
npm test
npm run build
```

The site uses React Router for `/`, `/services`, `/about`, `/emergency-locksmith`, `/products`, `/faq`, and `/contact`, with a not-found view for other paths. `staticwebapp.config.json` configures the SPA fallback for Azure Static Web Apps.

Service, product and FAQ copy is local in `src/data/`. The public contact details and service information are based on the supplied UNLOCKED SA company profile.

## GitHub Pages

The site is configured for the repository URL `https://gkilusisa-commits.github.io/Unlocked-SA/`. Vite builds with the `/Unlocked-SA/` base path, and the app uses hash-based routes so direct navigation works on GitHub Pages.

The `Deploy to GitHub Pages` workflow builds the site and publishes `dist/` whenever a commit is pushed to `main`. In the repository settings, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. The workflow copies `public/.nojekyll` into the published root.
