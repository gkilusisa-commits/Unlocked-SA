# UNLOCKED SA website

Mobile-first React, TypeScript and Vite website for UNLOCKED SA, a locksmith and key shop in Fontainebleau, Randburg. Alongside locksmith services and direct call/WhatsApp links, the site includes a sample automotive parts catalog with vehicle fitment search and a WhatsApp enquiry cart. Product prices, availability and compatibility are illustrative and must be confirmed; the site does not take online payments.

## Local development

```sh
npm install
npm run dev
npm test
npm run build
```

The site uses React Router for `/`, `/services`, `/about`, `/emergency-locksmith`, `/products`, `/faq`, and `/contact`, with a not-found view for other paths. `staticwebapp.config.json` configures the SPA fallback for Azure Static Web Apps.

Service, product and FAQ copy is local in `src/data/`. The product schema and sample listings are in `src/data/products.ts`. Replace the sample entries there with verified supplier data; supplier CSV files are not imported automatically and should be mapped to the `Product` type. Add supplier-approved product photos under `public/assets/products/` and set each product's `image` path relative to `public/` (for example, `assets/products/remote-key.jpg`). The public contact details and service information are based on the supplied UNLOCKED SA company profile.

## GitHub Pages

The site is published at `https://gkilusisa-commits.github.io/Unlocked-SA/`. The default `npm run build` uses `/` for root-hosted deployments; use `npm run build:pages` to build with the `/Unlocked-SA/` base path for GitHub Pages. The app uses hash-based routes so direct navigation works on GitHub Pages.

The production build is published on the `gh-pages` branch. In the repository settings, choose **Settings → Pages → Build and deployment → Source → Deploy from a branch**, then select **Branch: `gh-pages`** and **Folder: `/(root)`**. Rebuild with `npm run build:pages`, then publish the contents of `dist/` to the root of `gh-pages`. The build includes `.nojekyll`.
