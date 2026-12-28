# Johar Collective

Responsive one-page marketing site for Johar Collective, built with Next.js App Router, TypeScript, Tailwind CSS, and Resend.

## Run locally

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in `.env.local` to enable inquiry delivery. Keep the API key server-side and use a sender domain verified in Resend for production.

See `AGENTS.md`, `STYLE.md`, `PLANNING.md`, and `SKILLS.md` for project guidance.

## Homepage inspection

Start the development server on port 3000. Use a local installation of Chrome or set `CHROME_PATH` to the browser executable.

```powershell
node tools/inspect-home.mjs --local
node tools/inspect-home.mjs
```

The first command inspects Johar. The second inspects only the Nirvana Canada homepage and its linked assets when network access is available. Add `--static` to skip the browser pass. Each run stores its own site's data under the ignored `reference-inspection/` folder. Check the command exit code and the errors in `assets.json` before relying on a capture.

The static pass saves HTML, section attributes, linked assets, CSS rules, and JavaScript hook snippets. The browser pass records rendered HTML, computed styles, active animations and screenshots while scrolling at 1440 and 390 pixels wide. The desktop pass also samples hover transitions. Keep downloaded bundles and fonts out of the published site.

Development output lives in `.next-dev` and production output in `.next` so a build can run alongside the dev server.
