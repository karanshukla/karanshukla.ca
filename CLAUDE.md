# CLAUDE.md

Personal site: a React/Vite app in `src/`, plus Python scripts in `scripts/` that GitHub Actions runs to
regenerate committed data.

## Commands

```bash
yarn dev                                       # http://localhost:3000
yarn build                                     # tsc + vite build, into build/ (not dist/)
yarn test:run src/tests/CommonHooks.test.tsx   # one file; plain `yarn test` is watch mode
yarn test:coverage                             # what CI runs
yarn test:e2e                                  # Playwright against `vite preview` of build/, so run yarn build first
yarn lint && yarn prettier --check <files>     # not run in CI; format:check fails on older files
```

## Architecture

- **Routing** is `createHashRouter` in `src/main.tsx`, because GitHub Pages can't rewrite paths. A
  hash-free URL such as `/blog/<slug>` is rewritten to `/#/blog/<slug>` on load by
  `moveUrlPathIntoHashRoute()`.
- **All hooks live in `src/hooks/CommonHooks.tsx`.** `useAppTheme` builds the whole MUI theme there; there
  is no separate theme file.
- **Theme choice**: a saved `theme` in `localStorage` wins, then the device's `prefers-color-scheme`
  (live), then dark.
- **Colours are generated, not edited.** `src/constants/materialSchemes.ts` is Material You output for
  `THEME_SEED` from `@material/material-color-utilities`, a devDependency kept out of the bundle. Change
  the seed and regenerate the values; `materialSchemes.test.ts` fails until they match.
- **`src/modules/AsherZone.ts` and `AsherZoneContent.tsx`** (the `/asher-zone` Easter egg) are excluded
  from coverage on purpose. Keep them out of the include list.
- `useGitHubRepo` calls the GitHub API from the browser with no token, so it is on the public rate limit.
- The deploy workflows write `CNAME` into `build/`.

## Generated files

Workflows commit these, and the app imports the JSON at build time with no runtime fetch. Don't hand-edit
them.

| File                                                                                | Generator                          | Workflow                                               |
| ----------------------------------------------------------------------------------- | ---------------------------------- | ------------------------------------------------------ |
| `src/data/pulse.json`                                                               | `scripts/summarize.py`             | `pulse.yml`, every 3 days                              |
| `src/data/stats.json`                                                               | `scripts/generate_stats.py`        | `stats.yml`, Mondays 02:00 UTC                         |
| `src/data/standardSiteRecords.json`, `public/.well-known/site.standard.publication` | `scripts/publish_standard_site.py` | `standard-site.yml`, when a post or the script changes |

The scripts use only the standard library. `summarize.py` authenticates with Workload Identity Federation
in Actions (`ANTHROPIC_API_KEY` works locally) and keeps the previous summary when it fails.
`publish_standard_site.py` is idempotent and logs in with `PDS_APP_PASSWORD` and `PDS_IDENTIFIER`; keep the
identifier set to the account's DID, so a handle change doesn't break it.

## Blog

Adding a post under `src/data/posts/` is the whole job: the latest-post card, the prerendered page and the
Standard.site record all follow from it.

`prerenderBlogPages.ts` writes `build/blog/<slug>.html` for each post, with its own title, Open Graph tags
and `site.standard.document` link, so crawlers and Standard.site can read it without JS. That is why the
Standard.site records point at `/blog/<slug>` and not the hash route.

## Code style

Comments are only for a WHY that isn't obvious: a hidden constraint, a subtle invariant, a workaround for a
specific bug. Before writing one, check whether a domain-named hook or helper would say it instead; logic
that needs explaining inside a component usually wants to move out of it.

## Tests

- Unit tests live in `src/tests/`, named after the component. Keep `setupTests.ts` minimal.
- The Playwright tests run against the built site, so the CSP meta tag in `index.html` is enforced. Any
  console error fails them, a CSP violation included. Mock third-party APIs with `page.route`.
