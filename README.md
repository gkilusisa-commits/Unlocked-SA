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

The production build is published on the `gh-pages` branch. In the repository settings, choose **Settings → Pages → Build and deployment → Source → Deploy from a branch**, then select **Branch: `gh-pages`** and **Folder: `/(root)`**. Rebuild with `npm run build`, then publish the contents of `dist/` to the root of `gh-pages`. The build includes `.nojekyll`.
