# Changelog

[中文](./CHANGELOG.zh.md)

Newest first. Each version is grouped by category. Empty categories are omitted.

Categories: **New features**, **Improvements**, **Fixes**, **Security**, **Dependency upgrades**, **Internal/CI**.

[README.md](./README.md) and [README-ZH.md](./README-ZH.md) list only the latest three versions. This file is the full history.

Entries come from git history, tags, and [GitHub Releases](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases). A version that appears in `package.json` history but was never published to npm is marked. npm dates are the registry publish time in Hong Kong (UTC+8). Commit subjects are not rewritten into claims the commits do not make.

## [1.7.14] - 2026-12-07

### Improvements

- Add a prominent sunset notice at the top of `README.md`, `README-ZH.md`, and `CONTRIBUTING.md`: this project is no longer maintained. Switch to **YSK Omni** (`ysk-omni`) — [GitHub](https://github.com/yanshekki/ysk-omni), [npm `ysk-omni`](https://www.npmjs.com/package/ysk-omni), [product page](https://ysk.hk/products/ysk-omni).
- `package.json` `description` still names this Grok CLI gateway and now starts with `UNMAINTAINED — switch to YSK Omni (ysk-omni)`.

### Internal/CI

- Docs-patch version **1.7.13 → 1.7.14**. Admin fixtures updated. No runtime, CI, or dependency changes.

## [1.7.13] - 2026-12-06

### Security

- Pin transitive `cross-spawn` **7.0.6 → 7.1.2** via `overrides` (eslint 9, execa 5.1.1, glob/`foreground-child`). 7.0.6 is inside GHSA-ghv9-86vm-4v8m and GHSA-m6qr-m48x-3xhh (Critical, Windows command/argument injection; patched in 7.1.0) and GHSA-w3gc-668g-rf8f (Critical, Windows command injection when the command is not a plain program name; patched in 7.1.1). Latest 7.x is 7.1.2. Did not jump execa (HOLD 5.1.1) or cross-spawn 8.
- Vendor Admin DOMPurify **3.5.0 → 3.5.1** (`public/admin/vendor/purify.min.js`, official minified 3.5.1 build from `dompurify@3.5.1`, identical to the GitHub release asset; `public/admin/index.html` version comment). Bugfix/hardening, not a new GHSA. GHSA-hrxw-jjj6-2g2j remains patched since 3.5.0 (affected `< 3.5.0`). 3.5.1: `WHOLE_DOCUMENT` no longer drops a `body` that held only text and a comment; `sanitize()` no longer throws for `body`/`html` DOM-node input when the root is forbidden or risky (returns sanitized content, as for string input); `WHOLE_DOCUMENT` no longer throws for string input when `html` is forbidden; `RETURN_DOM` / `RETURN_DOM_FRAGMENT` TypeScript return types include `null`; better `IN_PLACE` hardening for `<selectedcontent>`; a DOM node named `BODY`/`HTML` outside the HTML namespace is no longer used as walk root. Admin chat still sanitizes **string** HTML with `USE_PROFILES: { html: true }` (not `SAFE_FOR_TEMPLATES`, `IN_PLACE`, `WHOLE_DOCUMENT`, `RETURN_DOM`, hooks, or `CUSTOM_ELEMENT_HANDLING`). The call-site types `sanitize` as returning `string`, so the new `| null` `RETURN_DOM` typing does not apply. Suite asserts the 3.5.1 file header and the Admin call-site. One-off jsdom check of this vendored file: html profile strips `<script>` / `onerror`; `SAFE_FOR_TEMPLATES` nested-`<form>` reparse leaves no `{{` text node; string `USE_PROFILES.html` does not throw; `WHOLE_DOCUMENT` + forbidden `html` no longer throws. happy-dom 15 (test DOM, HOLD) cannot host the sanitizer. Did not jump to DOMPurify 4 / `isomorphic-dompurify` 4.

### Internal/CI

- Grok Build check on this machine: `grok update --check --json` reported `currentVersion` 1.0.70, `latestVersion` 1.0.104, `updateAvailable` true, channel stable. Official [x.ai/changelog/build](https://x.ai/changelog/build) lists Latest **2.0.9** · Dec 3, 2026 — a major/unified-channel change (`grok update --channel unified`), not a 1.0.x patch. Notes files exist through [2.0.14.external.md](https://x.ai/cli/changelogs/2.0.14.external.md) (2026-12-05) and [1.0.105.external.md](https://x.ai/cli/changelogs/1.0.105.external.md) (2026-12-05); notes can exist ahead of live Latest / `grok update --check`. 2.0 was not installed; `grok update --channel unified` was not run; 1.0.104 was not installed. Gateway still targets Grok Build **1.0**: it emits `-p <prompt>` then flags, or `--prompt-file` / `--prompt-json`; `--output-format streaming-json` (1.0.70 accepts `plain` / `json` / `streaming-json` / `streaming-messages-json`; `stream-json` is invalid). `grok <flag> --version` still accepts `--no-auto-update`, `--no-ask-user`, `--no-memory`, `--experimental-memory`, `--verbatim`, `--disable-web-search`, `--no-subagents`, `--no-plan`, and `--resume`. `--best-of-n` and `--check` are still unexpected arguments. `sessions delete` and `inspect --json` are still in `--help`. Flag 2.0 as HOLD / follow-up. Deep behavioral compatibility of the gateway against 1.0.70, 1.0.104, or 2.0 was not smoke-tested: 未有數據.
- Production Node floor unchanged: **≥22.23.5 / ≥24.22.3 / ≥26.13.1**. As of 2026-12-06, nodejs.org current builds are **22.23.5** (security, 2026-11-11), **24.23.0** (LTS, 2026-11-30, not a security release), and **26.14.0** (LTS, 2026-11-30, not a security release). No newer 22/24/26 security release after 2026-11-11 (nodejs.org lists a Dec 9, 2026 security-release post that is not yet published). `engines` stays `>=20`. CI stays Node 22 + `check-latest: true`; release workflow stays Node 24. `actions/checkout@v7` / `actions/setup-node@v7` still float; latest tags **v7.0.1** / **v7.2.0**. No major bump. Admin fixtures bumped to 1.7.13; Admin bundle rebuilt. Queue teardown from Omni 1.0.9 is already on main (1.7.12); Omni 1.0.10 had no further shared-core OTP / admin / queue / API-key / DDoS fix to port.

## [1.7.12] - 2026-11-29

### Fixes

- Drain in-flight chat-queue jobs when the worker stops, catch `runJob` rejection, and swallow Prisma writes after `$disconnect`, so test teardown does not become an unhandled rejection. Ported from Omni 1.0.9 shared-core (OTP login, admin panel, queue, API keys, DDoS). No llama-only path in this repo; unit test covers idle `drain()`.

### Security

- Vendor Admin DOMPurify **3.4.18 → 3.5.0** (`public/admin/vendor/purify.min.js`, official minified 3.5.0 build; `public/admin/index.html` version comment). Security release; no further 3.4.x. Fixes GHSA-hrxw-jjj6-2g2j (Low): nested tags could reassemble `SAFE_FOR_TEMPLATES` expressions when sanitized output is reparsed. 3.5.0 also hardens DOM-input template bypasses, `IN_PLACE` fail-closed / hook cases, custom-element namespace checks, and hook config isolation. Chat markdown still sanitizes **string** input with `USE_PROFILES: { html: true }` (not `SAFE_FOR_TEMPLATES`, not `IN_PLACE`, no hooks / custom-element handling). Suite asserts the 3.5.0 file header and the Admin call-site. One-off jsdom check of this vendored file: html profile strips `<script>` / `onerror`; `SAFE_FOR_TEMPLATES` nested-`<form>` reparse leaves no `{{` text node. happy-dom 15 (test DOM, HOLD) cannot host the sanitizer. Did not jump to DOMPurify 4 / `isomorphic-dompurify` 4.

### Dependency upgrades

- `typescript-eslint` 8.73.0 → **8.74.0** (matching `@typescript-eslint/*`). Plugin: `adjacent-overload-signatures` `ignoreAccessors` option; fixes for `no-implied-eval`, `no-unsafe-enum-assignment`, `consistent-generic-constructors`, `no-deprecated`, `array-type` autofix; parser `jsxPragma` for the automatic JSX runtime. `no-unsafe-class-instance-assignment` (8.73.0) is still not in this repo’s non-type-checked `recommended` set. Canary `8.74.1-alpha.*` not taken.
- Lockfile `@types/node` 22.20.5 → **22.20.7** (stay on 22.x; do not jump to 24/26).
- Raise package.json floors to versions already in the lockfile: `dotenv` `^16.6.1`, `express-rate-limit` `^7.5.1`, `helmet` `^8.3.0`, `pino` `^9.14.0`, `pino-http` `^10.5.0`, `@types/express` `^4.17.25`. Resolved versions unchanged: Vite **6.4.6**, qs override **6.17.1**, body-parser override **1.20.9**, multer **2.5.0**, express **4.22.3**, prisma / `@prisma/client` **6.19.3**.

### Internal/CI

- Grok Build check on this machine: `grok update --check --json` reported `currentVersion` 1.0.70, `latestVersion` 1.0.92, `updateAvailable` true, channel stable. Official [x.ai/changelog/build](https://x.ai/changelog/build) lists Latest **v1.0.92** · Nov 19, 2026. 1.0.91: `-p` now accepts flags after it and joins extra words into the prompt; bare `-p` reads stdin. This gateway already emits `-p <prompt>` then flags (`--output-format`, `--cwd`, `--no-auto-update`, …), or `--prompt-file` / `--prompt-json` instead of `-p`; it does not use bare `-p`. 1.0.92 was not installed. `grok <flag> --version` still accepts `--no-auto-update`, `--no-ask-user`, `--no-memory`, `--experimental-memory`, `--verbatim`, `--disable-web-search`, `--no-subagents`, `--no-plan`, and `--resume`. `--best-of-n` and `--check` are still unexpected arguments. `sessions delete` and `inspect --json` are still in `--help`. Deep behavioral compatibility of the gateway against 1.0.70 or 1.0.92 was not smoke-tested: 未有數據.
- Production Node floor unchanged: **≥22.23.5 / ≥24.22.3 / ≥26.13.1** (nodejs.org latest on those lines as of 2026-11-29; no newer 22/24/26 security release after 2026-11-11). `engines` stays `>=20`. CI stays Node 22 + `check-latest: true`; release workflow stays Node 24. `actions/checkout@v7` / `actions/setup-node@v7` latest tags still v7.0.1 / v7.1.0; no major bump.

## [1.7.11] - 2026-11-22

### Dependency upgrades

- `typescript-eslint` 8.72.2 → **8.73.0** (matching `@typescript-eslint/*`). Plugin: narrower `consistent-type-imports` report location; new rule `no-unsafe-class-instance-assignment` (on `strict-type-checked`, not this repo’s `recommended`). typescript-estree adds `projectService.EXPERIMENTAL_backend` for TypeScript 7.1 native parser over IPC (not enabled).

### Internal/CI

- Grok Build check on this machine: `grok update --check --json` reported `currentVersion` 1.0.70, `latestVersion` 1.0.92, `updateAvailable` true, channel stable. Official [x.ai/changelog/build](https://x.ai/changelog/build) lists Latest **v1.0.89** · Nov 17, 2026. Notes files through [1.0.93.external.md](https://x.ai/cli/changelogs/1.0.93.external.md) exist (including [1.0.92.external.md](https://x.ai/cli/changelogs/1.0.92.external.md) dated 2026-11-19). `grok <flag> --version` still accepts `--no-auto-update`, `--no-ask-user`, `--no-memory`, `--experimental-memory`, `--verbatim`, `--disable-web-search`, `--no-subagents`, `--no-plan`, and `--resume`. `--best-of-n` and `--check` are still unexpected arguments. `sessions delete` and `inspect --json` are still in `--help`. 1.0.92 was not installed on this machine. Deep behavioral compatibility of the gateway against 1.0.70 or 1.0.92 was not smoke-tested: 未有數據.

## [1.7.10] - 2026-11-15

### Security

- Upgrade locked Vite **6.4.5 → 6.4.6** (GHSA-p4f5-76q4-ffq7, Critical). Unescaped `__vite-browser-external` / `__vite-optional-peer-dep` virtual module IDs allowed RCE when the Vite **dev** server is exposed (`--host` / `server.host`). Affected: Vite `>=4.0.0,<=6.4.5`. Patched: 6.4.6 (changelog: “fix: escape ids in resolve virtual modules”). Production Admin is the built static bundle; `dev:admin` and the locked Vite still needed the patch.
- Vendor Admin DOMPurify **3.4.17 → 3.4.18** (`public/admin/vendor/purify.min.js`, official minified 3.4.18 build). 3.4.17 is inside GHSA-qm7q-q8h9-jg8q (Moderate, `SAFE_FOR_TEMPLATES` reparse bypass). 3.4.18 also stops a hook-widened allow-list from carrying over when a hook passes the config object back to `sanitize()`. Chat markdown still sanitizes with `USE_PROFILES: { html: true }` (not `SAFE_FOR_TEMPLATES`).
- Production Node guidance: **22.23.5+**, **24.22.3+**, or **26.13.1+** after the 2026-11-11 Node security releases (CVE-2026-123863, CVE-2026-123864, and siblings). `engines` stays `>=20`.

### Dependency upgrades

- `typescript-eslint` 8.72.1 → **8.72.2** (matching `@typescript-eslint/*`). Plugin bugfixes only: prefer-string-starts-ends-with, no-deprecated circular aliases, no-unnecessary-type-assertion, prefer-nullish-coalescing.

### Internal/CI

- CI `actions/setup-node` comment now tracks the 2026-11-11 floor (`>=22.23.5`). Job stays on Node 22 with `check-latest: true`. Release workflow stays on Node 24.
- Grok Build check on this machine: `grok update --check --json` reported `currentVersion` 1.0.70, `latestVersion` 1.0.77, `updateAvailable` true, channel stable. Official [x.ai/changelog/build](https://x.ai/changelog/build) now lists Latest **v1.0.77** · Nov 5, 2026. Notes files through [1.0.87.external.md](https://x.ai/cli/changelogs/1.0.87.external.md) (including [1.0.85.external.md](https://x.ai/cli/changelogs/1.0.85.external.md) dated 2026-11-13) exist but are not the live stable according to `grok update --check` or the changelog page. `grok <flag> --version` still accepts `--no-auto-update`, `--no-ask-user`, `--no-memory`, `--experimental-memory`, `--verbatim`, `--disable-web-search`, `--no-subagents`, `--no-plan`, and `--resume`. `--best-of-n` and `--check` are still unexpected arguments. `sessions delete` and `inspect --json` are still in `--help`. 1.0.77 was not installed on this machine. Deep behavioral compatibility of the gateway against 1.0.70 or 1.0.77 was not smoke-tested: 未有數據.

## [1.7.9] - 2026-11-08

### Security

- Raise the transitive `qs` override **6.16.2 → 6.17.1** (express and body-parser still declare `~6.16.0`). 6.16.2 is already OSV-clean for GHSA-6pq8-jhm2-2vcw and GHSA-w4cr-vjpx-p82q. 6.17.1 is the current 6.x (hygiene). qs changelog 6.17.0/6.17.1 also includes parse hardening: guard bracket-wrapped prototype keys at depth 0, count sparse-array elements against `arrayLimit`, copy an own `__proto__` key as data, decode percent-encoded dots case-insensitively. No new GHSA lists 6.16.2 as affected.

### Dependency upgrades

- Raise package.json floors to versions already in the lockfile: `cors` `^2.8.6`, `@types/cors` `^2.8.19`. Resolved versions unchanged.

### Internal/CI

- Grok Build check on this machine: `grok update --check --json` reported `currentVersion` 1.0.70, `latestVersion` 1.0.77, `updateAvailable` true, channel stable. Official [x.ai/changelog/build](https://x.ai/changelog/build) still lists Latest **v1.0.70** · Oct 23, 2026. `grok <flag> --version` still accepts `--no-auto-update`, `--no-ask-user`, `--no-memory`, `--experimental-memory`, `--verbatim`, `--disable-web-search`, `--no-subagents`, `--no-plan`, and `--resume`. `--best-of-n` and `--check` are still unexpected arguments. `sessions delete` and `inspect --json` are still in `--help`. 1.0.77 was not installed on this machine. Deep behavioral compatibility of the gateway against 1.0.70 or 1.0.77 was not smoke-tested: 未有數據.

## [1.7.8] - 2026-11-01

### Security

- Pin transitive `qs` at **6.16.2** via `overrides` (express and body-parser declare `~6.16.0`). Lockfile was 6.16.0, which is inside GHSA-6pq8-jhm2-2vcw (moderate, `qs.stringify` with `arrayFormat: 'comma'` throws on a non-callable own `toString`; patched in 6.16.1) and GHSA-w4cr-vjpx-p82q (low, `allowEmptyArrays` did not encode empty-array keys; patched in 6.16.2).
- Vendor Admin DOMPurify **3.2.4 → 3.4.17** (`public/admin/vendor/purify.min.js`). 3.2.4 is inside CVE-2025-15599 (fixed in 3.2.7) and CVE-2026-0540 (fixed in 3.3.2). Chat markdown still sanitizes with `USE_PROFILES: { html: true }`.
- Production Node guidance adds **26.12.1+** beside **22.23.4+** and **24.22.1+** (CVE-2026-111497, Brotli OOB). `engines` stays `>=20`.

### Dependency upgrades

- `typescript-eslint` 8.72.0 → **8.72.1**.
- Raise package.json floors to versions already in the lockfile: `@types/node` `^22.20.5`, `pino-pretty` `^13.2.0`, `tsx` `^4.23.15`. Resolved versions unchanged.

### Fixes

- `formatApiError` types the top-level fallback as the same body as `error`, so `npm run typecheck:admin` can read `details.feature`, `flag`, and `reason`. The runtime branch is unchanged: use `root.error` when it is an object, otherwise the top-level body.

### Internal/CI

- CI `actions/setup-node` moves from Node 20 to Node 22 with `check-latest: true`. Node 20 is EOL and predates the CVE-2026-111497 fix. The release workflow stays on Node 24.
- Grok Build check on this machine: `grok update --check --json` reported `currentVersion` 1.0.70, `latestVersion` 1.0.70, `updateAvailable` false, channel stable (public latest 2026-10-23). `grok <flag> --version` still accepts `--no-auto-update`, `--no-ask-user`, `--no-memory`, and `--experimental-memory`. `--best-of-n` and `--check` are still unexpected arguments. Deep behavioral compatibility was not smoke-tested: 未有數據.

## [1.7.7] - 2026-10-25

### Security

- Upgrade `multer` 1.4.5-lts.2 → **2.5.0** for CVE-2026-77078 (High multipart field-name DoS) and later 2.x multipart fixes including CVE-2026-113872. Upload routes still use `memoryStorage()`. Oversize and malformed multipart now map `MulterError` to **413** / **400** instead of 500.
- Lock `body-parser` at **1.20.9** (CVE-2026-111181) via `overrides` so `express.json` / `urlencoded` pick up the patched transitive. Repo lockfile was on 1.20.8.
- Operators: prefer Node **22.23.4+** or **24.22.1+** after the 2026-10-21 Node security releases (High Brotli OOB CVE-2026-111497). `engines` stays `>=20`.

### Dependency upgrades

- `express` range `^4.21.2` → `^4.22.3` (resolved version already 4.22.3).
- `vite` 6.4.4 → **6.4.5** (GHSA-8g5g-mxqh-grgj, incomplete `server.fs.deny` backport; Admin Vite dev server only).
- `typescript-eslint` 8.71.1 → **8.72.0**.
- `@types/multer` 1.4.13 → **2.3.0** (multer 2 does not ship its own types).

## [1.7.6] - 2026-10-11

### Dependency upgrades

- `pino-pretty` 13.1.3 → 13.2.0
- `tsx` 4.23.1 → 4.23.15
- `vite` 6.4.3 → 6.4.4
- `typescript-eslint` 8.64.0 → 8.71.1
- `prisma` and `@prisma/client` 6.5.0 → 6.19.3 (lockstep). CLI, update, prepare, and test harness fallbacks pin `npx prisma@6.19.3`.
- `express` 4.22.2 → 4.22.3
- `@types/node` 22.20.1 → 22.20.5

### Internal/CI

- ESLint config covers `admin/src` and allows existing `@ts-nocheck` plus async-generator test mocks, so `npm run lint` stays green with `typescript-eslint` 8.71.1.

## [1.7.5] - 2026-10-05

### Improvements

- README links the product page ([ysk.hk/products/gctoac](https://ysk.hk/products/gctoac), English: [ysk.hk/en/products/gctoac](https://ysk.hk/en/products/gctoac)). (`ac63380`)

### Internal/CI

- Publish from a pushed `vX.Y.Z` tag with `.github/workflows/release.yml`. Authentication is npm Trusted Publishing (OIDC) with provenance. The workflow does not use an npm token or a GitHub environment.
- A re-run skips `npm publish` when that version is already on the registry, checks `npm view grok-cli-to-openai-compatible@<version>`, and creates the GitHub Release only when it is missing.
- CI `actions/checkout` and `actions/setup-node` move from v4 to v7. The publish job uses Node 24 so the bundled npm is 11.5.1 or newer.
- Changelogs: the READMEs keep the latest three versions, by category. Older versions live in this file and `CHANGELOG.zh.md`.

## [1.7.4] - 2026-08-14

Tag [`v1.7.4`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.7.4). Published to npm.

### Fixes

- `/v1/images/generations` returns the Imagine image when Grok CLI exits 1 after the file was written (`maxTurns` / failed `use_tool` copies). 1.7.3 harvested session `images/` only after a clean stream, so the error was thrown before collect. The gateway recovers this run’s session images and sandbox `output.*`, polls and copies during the stream, and for `n=1` stops the process once a file is in hand. (`caadf98`)

### Internal/CI

- Rebuild `public/admin/boot.js` for the v1.7.3 i18n strings. (`922a5f1`)

## [1.7.3] - 2026-08-14

Tag [`v1.7.3`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.7.3). Published to npm.

### Fixes

- `/v1/images/generations` returns the image when Grok Imagine wrote it only under this run’s `~/.grok/sessions/<encoded-cwd>/<uuid>/images/` and the sandbox has no `output.png`. The media-run agent has no bash to copy the file. The gateway copies the newest file for this run into sandbox `output.*`. Collect order stays sandbox-root `output.*`, then the sandbox, then this run’s session `images/`. A 502 `no_image_in_sandbox` happens only when nothing was written. (`e4efd6f`)

### Improvements

- README and README-ZH document the images request, the harvest path, and `/v1/images/*` plus `/v1/media/assets/*`. (`634acfb`)

## [1.7.2] - 2026-08-13

Tag [`v1.7.2`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.7.2). Published to npm.

### Fixes

- Generate and edit pass a tools allowlist (`image_gen` / `image_edit`) so the agent cannot `web_fetch` or call `image_edit` first. The collector walks the sandbox, prefers `output.png`, and still returns `refs/*.jpg` when the root file is missing. (`5213dd4`)
- Let `readdir` infer `Dirent` so `tsc` can publish. (`91babc6`)

## [1.7.1] - 2026-08-13

Tag [`v1.7.1`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.7.1). Published to npm.

### Fixes

- Admin data tables become labeled cards on narrow screens. Dashboard KPI, safety, and runtime values and shortcut buttons no longer clip. Playground settings collapse so the transcript stays visible and the composer stays at the bottom. (`d23ab46`, `d9d2a06`)
- `gctoac restart` falls back from PM2 when `pm2` is not on `PATH`. (`6c62299`)

### Internal/CI

- Tests refuse a live `POST /admin/api/system/update` when `NODE_ENV=test` or Vitest is running, so `npm install` / `prisma generate` cannot break Vitest workers. Vitest workers are stabilized. (`6c62299`, `be2ad7a`)

## [1.7.0] - 2026-08-13

Tag [`v1.7.0`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.7.0). Published to npm.

### New features

- Admin → Support page: GitHub Sponsors, Linktree, crypto addresses, YSK Limited, and `mailto:email@ysk.hk`. Static page, no new API. (`4b49034`)

### Improvements

- Admin and README zh-Hant copy is Hong Kong written Chinese. (`83a1be0`)
- Document Grok 1.0.3 Admin and API surfaces in English and Chinese. (`787bcfb`)

### Fixes

- Replace the DOM `RequestRedirect` type so `tsc` can publish. (`2f1a12d`)

### Security

- Safe mode no longer accepts client `tools`, `allow`, `permission`, `sandbox`, or `agent`. Vision fetch blocks private and metadata hosts and does not follow open redirects. Default agent cwd is `storage/workspaces/default`; the cwd allowlist uses `realpath`. The Grok child environment is a whitelist. The Admin API is rate-limited. OTP is single-use. Git `gctoac update` installs production dependencies unless `GCTOAC_UPDATE_DEV=1`. (`0274353`)
- `resume` is tenant-scoped, the video IDOR fallback is removed, and the Grok cwd is pinned. (`f183ae9`)
- OTP-created rows stay on an admin key. The last admin cannot be revoked. (`babec8b`)
- Ignore a spoofed `CF-Connecting-IP` behind nginx. (`385176c`)

## [1.6.1] - 2026-08-13

Tag [`v1.6.1`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.6.1). Published to npm.

### Fixes

- Git-channel `gctoac update` installs devDependencies so the build can compile. `.env` sets `NODE_ENV=production`, which had omitted `@types/*` and Vite. (`017cf6d`)
- Admin → System: Grok inspect cards line up, and the Grok sessions tab always shows the session count. (`f01df63`)

## [1.6.0] - 2026-08-13

Tag [`v1.6.0`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.6.0). Published to npm.

### New features

- Align the gateway with Grok Build 1.0.3. Session create is once, then `--resume`. Dropped `--best-of-n` and `--check`. Client `session_id` is mapped per API key. ACP events and cost are parsed. Default model is `grok-4.6`. Inspect, effort, 1–15s video, and URL vision are exposed. (`4c5d2a2`)
- List and delete local Grok Build sessions. (`c67f3a8`)
- Playground: Grok session resume and fork, and tool chips. (`989447a`)
- `reference_to_video` with preset voices. (`73f6daa`)
- Stream Grok `tool_call` and `plan` events on the OpenAI SSE stream. (`ea2de7d`)
- Playground memory, plan, and permission controls. (`d9443f0`)

### Fixes

- `gctoac update` always runs `gctoac migrate`, including when the update errors. (`cf04ae3`)

## [1.5.2] - 2026-07-18

Tag [`v1.5.2`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.5.2). Published to npm.

### New features

- Admin list tables sort on the API with `sortBy` / `sortDir`. The default is time descending. Covers chats, API keys, documents, audit logs, media assets and jobs, chat queue jobs, usage, and DDoS live connections, blacklist, and events. The Admin SPA gets clickable column headers. (`4c247ff`)

## [1.5.1] - 2026-07-16

Tag [`v1.5.1`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.5.1). Published to npm.

### Fixes

- Queue purge deletes every dead-letter job immediately. Succeeded, failed, and cancelled jobs still purge only when they finished more than 24 hours ago. (`dc74ae2`)
- The Admin purge dialog shows the deleted count and clearer confirm labels, and the click handler stays stable. (`3777612`)

## [1.5.0] - 2026-07-16

Tag [`v1.5.0`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.5.0). Published to npm.

### New features

- Durable chat queue: every chat completion is enqueued (`ChatJob` in SQLite, in-process worker with leases, fair round-robin, pause / drain / DLQ). Admin SPA login is a one-time OTP (`gctoac admin otp`). API keys move to scrypt, and legacy SHA-256 rows migrate on verify. (`85f8176`)
- OpenAI-shaped media (`/v1/images`, files, videos, audio), admin media library, hash-routed Admin panel built from `admin/src`, API feature flags, assistants / responses / Anthropic routes, and expanded `gctoac` commands. (`2f6494e`)
- Admin tabbed pages (Queue, Media, System, PM2, DDoS, API Features) with KPI strips. Media studio: generate, edit, and video. Preview lightbox. (`efa9931`)

### Improvements

- Localized API errors and queue offline stream collect when there is no live Response. (`efa9931`)

### Internal/CI

- Restore `.github/workflows/ci.yml` so the README badge resolves. (`385449c`)
- CI uses a valid 32-byte `ENCRYPTION_KEY`. (`e38bab2`)

## [1.4.0] - 2026-07-15

Tag [`v1.4.0`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.4.0). Published to npm. The tag commit only bumps the version from 1.3.1. (`89b3eb7`)

The GitHub Release (published 2026-07-16) highlights durable chat queue, Admin OTP, scrypt keys, DDoS policy, the CSP Admin SPA, and docs/CLI alignment. Those commits are listed under 1.3.1 and 1.5.0, which is where they landed relative to the tags.

### Internal/CI

- Version bump and npm publish of the 1.3.1 tree.

## [1.3.1] - 2026-07-15

Published to npm. No git tag.

### New features

- `gctoac update` shows a live progress UI. (`a27fe72`)
- Admin DDoS center, reverse-proxy client IP, chat history, and CLI ops. Runtime DDoS/abuse policy with auto-ban presets, nginx/Cloudflare client IP, multi-turn conversations, document safety sniffing, PM2 port control, and log clear / auto-trim. (`f9bee14`)

### Improvements

- Minimal centered Admin login with a copy-key command. (`f97bbc2`)

### Fixes

- `gctoac update` auto-migrates the database and always exits. (`e889245`)
- Admin blank page syntax error; update exits after restart. (`54b5965`)
- DDoS scroll, admin auth, pm2 install, and chat playground. (`5d633d0`)
- Free orphan processes on the port during stop/start. (`0b34f4f`)
- `gctoac update` step counter includes pm2. (`7a05d5e`)
- PM2 `EADDRINUSE` crash loop and conflict UX. (`b9392c7`)
- Restore the Admin SPA under CSP (`boot.js` and Google Fonts). (`d4fc0e5`)

### Security

- Harden client-IP trust and load bans at bootstrap. (`54ff3b7`)

### Internal/CI

- Stop tracking `.github` in the repository. (`e279c60`)

## [1.3.0] - 2026-07-14

`package.json` only. Not published to npm as 1.3.0 (the next registry publish is 1.3.1).

### New features

- Admin panel: full-height layout, i18n, chat filters, usage, and models. (`d8a158a`)
- Full i18n, API-key IP whitelist, DDoS center, and PM2 control. (`b0f2cd6`)

### Improvements

- Restyle the Admin panel to match ysk.hk branding. (`c396946`)

### Internal/CI

- npm-only install. Stop tracking `dist` in git. (`cf55a46`)

## [1.2.7] - 2026-07-14

Published to npm. No git tag.

### Fixes

- `gctoac update` exits after it finishes displaying output, without waiting for Ctrl+C. (`8c23d48`)

## [1.2.6] - 2026-07-14

`package.json` only. Not published to npm as 1.2.6.

### New features

- `gctoac key create`, `list`, and `revoke` for admin API keys. (`22a5715`)

## [1.2.5] - 2026-07-14

Published to npm. No git tag.

### Fixes

- Pin `execa@5` so the CommonJS server can start. (`0f8f2bd`)

### Internal/CI

- Ignore the `gctoac.pid` runtime file. (`38461bf`)

## [1.2.4] - 2026-07-14

Published to npm. No git tag.

### Fixes

- `gctoac setup` works without the broken `npx prisma` invocation. (`f9a4c03`)

## [1.2.3] - 2026-07-14

Published to npm. No git tag.

### Fixes

- Stable global install without a Prisma runtime dependency. (`da963a1`)
- `version` and `doctor` do not require `.env`. (`e5fe74a`)
- `install.sh` keeps a permanent `~/.gctoac/src` for `npm link`. (`c42ed4d`)

### Improvements

- Docs recommend `install.sh` or clone-and-link instead of `npm install` from GitHub. (`3cf6c3e`)
- Rewrite the English and Chinese READMEs around npm install, then polish the quick start. (`158a008`, `2182c81`)

## [1.2.2] - 2026-07-14

`package.json` only. Not published to npm as 1.2.2.

### Fixes

- Global GitHub install works without the Prisma CLI. (`a8a85e4`)

## [1.2.1] - 2026-07-14

`package.json` only. Not published to npm as 1.2.1.

### Fixes

- Reliable global install from GitHub (prebuilt `dist` and `prepare`). (`13bf46e`)

## [1.2.0] - 2026-07-14

Published to npm. No git tag. First version on the registry (`1.0.0` and `1.1.0` were not published).

### New features

- `gctoac update` self-update and Admin one-click update. (`86b4e7b`)

### Improvements

- Add `README.md` and `README-ZH.md`. (`87ee7f4`)

### Internal/CI

- Remove an accidental self-dependency from `package-lock.json`. (`f977019`)

## [1.1.0] - 2026-07-14

`package.json` only. Not published to npm.

### New features

- Default port `3847`. npm package bins `gctoac` and `gcoa`. (`b87b702`)

## [1.0.0] - 2026-07-14

`package.json` only. Not published to npm. Includes the first commit (`cc9eae5`).

### New features

- OpenAI-compatible Grok CLI gateway: Express/TypeScript, Prisma/MySQL at this commit, AES-256-GCM, API-key auth, audit logging, documents, PM2, Vitest, and GitHub Actions CI. (`936cd7b`)
- Thinking is exposed as DeepSeek `reasoning_content` plus Grok metadata. (`fd77604`)
- Per-key safe/agent policy and the Admin panel (`/admin` and `/admin/api` for dashboard, chats, keys, documents, audit, and settings). (`0a80d09`)

### Improvements

- Rewrite the README. (`8c237d6`)

### Fixes

- Store the SQLite database under the project-root `data/` directory. (`54258f0`)

### Internal/CI

- Switch the database from MySQL to SQLite. (`cbb4c81`)
- Polish the Admin UI and add Admin API integration tests. (`23782b5`)
