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

## Customer assistant and API

The public site includes a reusable, customer-facing assistant drawer. Tenant presentation settings live in `src/config/assistantTenants.ts`; `unlockedSaAssistant` is the active client, and `assistantTenantTemplate` is the safe starting point for another client. Keep tenant prompts, routing rules and catalogues in the server-only `api/shared/tenants.js` registry, keyed by both `client_id` and `tenant_slug`.

`POST /api/assistant/chat` is an Azure Functions HTTP trigger under `api/assistant-chat`. It validates tenant/mode/message/history, returns a trace ID, and currently uses deterministic server fixtures for intake, FAQ and catalogue lookup. With the API unreachable or unconfigured (including GitHub Pages), the widget uses a clearly labelled local deterministic fallback. No model key is shipped to the browser. `api/shared/adapters.js` marks the extension points for a supplier catalogue/inventory database and an operator-approved CRM or WhatsApp Business handoff. Handoff currently prepares a response only; it does not dispatch messages or jobs.

For local API development, run `func start --script-root api --port 7071` alongside `npm run dev`; Vite proxies `/api/*` to that Functions host. Run `npm run test:api` for endpoint contract tests. `ASSISTANT_RATE_LIMIT_PER_MINUTE` optionally sets the per-instance limit (default 20 requests per minute per forwarded client address); no environment variables are required for fixture mode. The in-memory limit is a basic hook, not a distributed production limiter.

The standalone `Unlocked SA AI ecosystem.html` file supplied separately is outside this repository root; it is not linked by app routes and is not copied into `dist/`. The public app contains no dispatch simulation, inventory approval console, ROI board, or Claude browser script.

Before production AI/handoff use: connect a vetted server-side model provider using function-app secrets (never `VITE_*` secrets), persist rate limits and audit events, configure the real tenant registry/catalogue, add operator authentication/authorization for any approval or CRM action, validate POPIA retention/consent policy, and connect/test WhatsApp Business webhooks. The current public endpoint is anonymous by design for customer intake; it only returns deterministic information and does not perform privileged actions.
