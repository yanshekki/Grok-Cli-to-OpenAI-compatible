# 更新日誌

[English](./CHANGELOG.md)

由新到舊。每個版本按類別分組。沒有變更的類別略去。

類別：**新功能**、**改進**、**修正**、**安全**、**依賴升級**、**內部／CI**。

[README.md](./README.md) 與 [README-ZH.md](./README-ZH.md) 只列最近三個版本。本檔是完整記錄。

條目來自 git 歷史、標籤，以及 [GitHub Releases](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases)。`package.json` 有過、但未曾發佈到 npm 的版本會註明。npm 日期是登錄庫發佈時間（香港時間，UTC+8）。沒有把 commit 說明改寫成 commit 本身沒有的說法。

## [1.7.14] - 2026-12-07

### 改進

- 在 `README.md`、`README-ZH.md` 與 `CONTRIBUTING.md` 頂部加上停止維護公告：本專案已停止維護。請改用 **YSK Omni**（`ysk-omni`）——[GitHub](https://github.com/yanshekki/ysk-omni)、[npm `ysk-omni`](https://www.npmjs.com/package/ysk-omni)、[產品頁](https://ysk.hk/products/ysk-omni)。
- `package.json` 的 `description` 仍說明本 Grok CLI gateway，並以 `UNMAINTAINED — switch to YSK Omni (ysk-omni)` 開頭。

### 內部／CI

- 文件修補版本 **1.7.13 → 1.7.14**。Admin fixtures 已更新。沒有改 runtime、CI 或依賴。

## [1.7.13] - 2026-12-06

### 安全

- 以 `overrides` 鎖定傳遞依賴 `cross-spawn` **7.0.6 → 7.1.2**（eslint 9、execa 5.1.1、glob／`foreground-child`）。7.0.6 落在 GHSA-ghv9-86vm-4v8m 與 GHSA-m6qr-m48x-3xhh（Critical，Windows 命令／參數注入；7.1.0 已修）以及 GHSA-w3gc-668g-rf8f（Critical，命令不是單純程式名或路徑時的 Windows 命令注入；7.1.1 已修）範圍內。7.x 最新是 7.1.2。沒有跳 execa（HOLD 5.1.1）或 cross-spawn 8。
- Admin 內嵌的 DOMPurify 由 **3.5.0** 升到 **3.5.1**（`public/admin/vendor/purify.min.js`，官方 `dompurify@3.5.1` minified build，與 GitHub release asset 相同；`public/admin/index.html` 版本註解）。這是 bugfix／加固，不是新的 GHSA。GHSA-hrxw-jjj6-2g2j 仍由 3.5.0 修補（受影響範圍 `< 3.5.0`）。3.5.1：`WHOLE_DOCUMENT` 不再丟掉只含文字與註解的 `body`；當 `body`／`html` DOM 根節點被禁止或視為風險時，`sanitize()` 不再丟例外（改為回傳已消毒內容，與字串輸入相同）；`WHOLE_DOCUMENT` 在字串輸入且 `html` 被禁止時不再丟例外；`RETURN_DOM`／`RETURN_DOM_FRAGMENT` 的 TypeScript 回傳型別包含 `null`；加強 `IN_PLACE` 對 `<selectedcontent>` 的處理；HTML 命名空間以外、名稱為 `BODY`／`HTML` 的 DOM 節點不再當作 walk root。對話 markdown 仍用 **字串** 輸入與 `USE_PROFILES: { html: true }` 消毒（不是 `SAFE_FOR_TEMPLATES`、`IN_PLACE`、`WHOLE_DOCUMENT`、`RETURN_DOM`，沒有 hook／custom-element handling）。呼叫點把 `sanitize` 標成回傳 `string`，因此新的 `| null` `RETURN_DOM` 型別不適用。測試套件核對 3.5.1 檔頭與 Admin 呼叫點。對此內嵌檔做過一次性 jsdom 檢查：html profile 會去掉 `<script>`／`onerror`；`SAFE_FOR_TEMPLATES` 巢狀 `<form>` 再解析後沒有 `{{` 文字節點；字串 `USE_PROFILES.html` 不丟例外；`WHOLE_DOCUMENT` 加上禁止 `html` 不再丟例外。happy-dom 15（測試 DOM，HOLD）無法承載 sanitizer。沒有跳到 DOMPurify 4／`isomorphic-dompurify` 4。

### 內部／CI

- 本機 Grok Build 檢查：`grok update --check --json` 回報 `currentVersion` 1.0.70、`latestVersion` 1.0.104、`updateAvailable` true、channel stable。官方 [x.ai/changelog/build](https://x.ai/changelog/build) 列 Latest **2.0.9** · 2026-12-03——這是 major／unified-channel 變更（`grok update --channel unified`），不是 1.0.x 修補。notes 檔去到 [2.0.14.external.md](https://x.ai/cli/changelogs/2.0.14.external.md)（2026-12-05）與 [1.0.105.external.md](https://x.ai/cli/changelogs/1.0.105.external.md)（2026-12-05）；notes 可以比 live Latest／`grok update --check` 更前。沒有安裝 2.0；沒有執行 `grok update --channel unified`；沒有安裝 1.0.104。本 gateway 仍對準 Grok Build **1.0**：發出 `-p <prompt>` 然後 flags，或 `--prompt-file`／`--prompt-json`；`--output-format streaming-json`（1.0.70 接受 `plain`／`json`／`streaming-json`／`streaming-messages-json`；`stream-json` 無效）。`grok <flag> --version` 仍接受 `--no-auto-update`、`--no-ask-user`、`--no-memory`、`--experimental-memory`、`--verbatim`、`--disable-web-search`、`--no-subagents`、`--no-plan`、`--resume`。`--best-of-n` 同 `--check` 仍是未預期參數。`sessions delete` 與 `inspect --json` 仍在 `--help`。2.0 列為 HOLD／後續跟進。沒有做 gateway 對 1.0.70、1.0.104 或 2.0 的行為煙測：未有數據。
- 生產環境 Node 下限不變：**≥22.23.5／≥24.22.3／≥26.13.1**。截至 2026-12-06，nodejs.org 目前版本是 **22.23.5**（安全版，2026-11-11）、**24.23.0**（LTS，2026-11-30，不是安全版）、**26.14.0**（LTS，2026-11-30，不是安全版）。2026-11-11 之後沒有更新的 22/24/26 安全版本（nodejs.org 列了 2026-12-09 的安全發佈頁，但尚未發佈）。`engines` 仍是 `>=20`。CI 仍用 Node 22 並設 `check-latest: true`；發佈工作流程仍用 Node 24。`actions/checkout@v7`／`actions/setup-node@v7` 仍浮動；最新標籤 **v7.0.1**／**v7.2.0**。沒有 major bump。Admin fixtures 改為 1.7.13；Admin bundle 已重建。Omni 1.0.9 的佇列排空已在 main（1.7.12）；Omni 1.0.10 沒有更多要移植的共用核心 OTP／Admin／佇列／API 金鑰／DDoS 修正。

## [1.7.12] - 2026-11-29

### 修正

- 佇列 worker 停止時排空進行中的工作，捕捉 `runJob` 拒絕，並吞掉 Prisma `$disconnect` 之後的寫入，避免測試 teardown 變成未處理拒絕。由 Omni 1.0.9 共用核心移植（OTP 登入、Admin、佇列、API 金鑰、DDoS）。本 repo 沒有 llama 專用路徑；單元測試覆蓋空閒 `drain()`。

### 安全

- Admin 內嵌的 DOMPurify 由 **3.4.18** 升到 **3.5.0**（`public/admin/vendor/purify.min.js`，官方 3.5.0 minified build；`public/admin/index.html` 版本註解）。安全版本；不會再有 3.4.x。修 GHSA-hrxw-jjj6-2g2j（低）：巢狀標籤可在消毒輸出再解析時重組 `SAFE_FOR_TEMPLATES` 表達式。3.5.0 亦加固 DOM 輸入的 template 繞過、`IN_PLACE` 失敗即關閉／hook 情況、custom-element 命名空間檢查，以及 hook config 隔離。對話 markdown 仍用 **字串** 輸入與 `USE_PROFILES: { html: true }` 消毒（不是 `SAFE_FOR_TEMPLATES`、不是 `IN_PLACE`，沒有 hook／custom-element handling）。測試套件核對 3.5.0 檔頭與 Admin 呼叫點。對此內嵌檔做過一次性 jsdom 檢查：html profile 會去掉 `<script>`／`onerror`；`SAFE_FOR_TEMPLATES` 巢狀 `<form>` 再解析後沒有 `{{` 文字節點。happy-dom 15（測試 DOM，HOLD）無法承載 sanitizer。沒有跳到 DOMPurify 4／`isomorphic-dompurify` 4。

### 依賴升級

- `typescript-eslint` 8.73.0 → **8.74.0**（對應的 `@typescript-eslint/*` 一併更新）。plugin：`adjacent-overload-signatures` 的 `ignoreAccessors` 選項；修正 `no-implied-eval`、`no-unsafe-enum-assignment`、`consistent-generic-constructors`、`no-deprecated`、`array-type` autofix；parser 在 automatic JSX runtime 偵測 `jsxPragma`。8.73.0 的 `no-unsafe-class-instance-assignment` 仍不在本 repo 非 type-checked 的 `recommended`。沒有採用 canary `8.74.1-alpha.*`。
- lockfile `@types/node` 22.20.5 → **22.20.7**（留在 22.x；不跳到 24/26）。
- `package.json` 下限對齊 lockfile 已有版本：`dotenv` `^16.6.1`、`express-rate-limit` `^7.5.1`、`helmet` `^8.3.0`、`pino` `^9.14.0`、`pino-http` `^10.5.0`、`@types/express` `^4.17.25`。實際解析版本沒有變：Vite **6.4.6**、qs override **6.17.1**、body-parser override **1.20.9**、multer **2.5.0**、express **4.22.3**、prisma／`@prisma/client` **6.19.3**。

### 內部／CI

- 本機 Grok Build 檢查：`grok update --check --json` 回報 `currentVersion` 1.0.70、`latestVersion` 1.0.92、`updateAvailable` true、channel stable。官方 [x.ai/changelog/build](https://x.ai/changelog/build) 列 Latest **v1.0.92** · 2026-11-19。1.0.91：`-p` 之後可以放 flags，多餘的字會併入 prompt；單獨的 `-p` 讀 stdin。本 gateway 已是 `-p <prompt>` 然後 flags（`--output-format`、`--cwd`、`--no-auto-update` 等），或改用 `--prompt-file`／`--prompt-json`；沒有用單獨的 `-p`。本機沒有安裝 1.0.92。`grok <flag> --version` 仍接受 `--no-auto-update`、`--no-ask-user`、`--no-memory`、`--experimental-memory`、`--verbatim`、`--disable-web-search`、`--no-subagents`、`--no-plan`、`--resume`。`--best-of-n` 同 `--check` 仍是未預期參數。`sessions delete` 與 `inspect --json` 仍在 `--help`。沒有做 gateway 對 1.0.70 或 1.0.92 的行為煙測：未有數據。
- 生產環境 Node 下限不變：**≥22.23.5／≥24.22.3／≥26.13.1**（截至 2026-11-29，nodejs.org 這三條線最新仍是這些版本；2026-11-11 之後沒有更新的 22/24/26 安全版本）。`engines` 仍是 `>=20`。CI 仍用 Node 22 並設 `check-latest: true`；發佈工作流程仍用 Node 24。`actions/checkout@v7`／`actions/setup-node@v7` 最新標籤仍是 v7.0.1／v7.1.0；沒有 major bump。

## [1.7.11] - 2026-11-22

### 依賴升級

- `typescript-eslint` 8.72.2 → **8.73.0**（對應的 `@typescript-eslint/*` 一併更新）。plugin：`consistent-type-imports` 報告位置收窄；新增規則 `no-unsafe-class-instance-assignment`（在 `strict-type-checked`，不是本 repo 的 `recommended`）。typescript-estree 新增 `projectService.EXPERIMENTAL_backend`（TypeScript 7.1 native parser over IPC；未啟用）。

### 內部／CI

- 本機 Grok Build 檢查：`grok update --check --json` 回報 `currentVersion` 1.0.70、`latestVersion` 1.0.92、`updateAvailable` true、channel stable。官方 [x.ai/changelog/build](https://x.ai/changelog/build) 列 Latest **v1.0.89** · 2026-11-17。notes 檔去到 [1.0.93.external.md](https://x.ai/cli/changelogs/1.0.93.external.md)（包括日期為 2026-11-19 的 [1.0.92.external.md](https://x.ai/cli/changelogs/1.0.92.external.md)）。`grok <flag> --version` 仍接受 `--no-auto-update`、`--no-ask-user`、`--no-memory`、`--experimental-memory`、`--verbatim`、`--disable-web-search`、`--no-subagents`、`--no-plan`、`--resume`。`--best-of-n` 同 `--check` 仍是未預期參數。`sessions delete` 與 `inspect --json` 仍在 `--help`。本機沒有安裝 1.0.92。沒有做 gateway 對 1.0.70 或 1.0.92 的行為煙測：未有數據。

## [1.7.10] - 2026-11-15

### 安全

- 鎖定的 Vite 由 **6.4.5** 升到 **6.4.6**（GHSA-p4f5-76q4-ffq7，Critical）。未跳脫的 `__vite-browser-external`／`__vite-optional-peer-dep` 虛擬模組 ID 可在 Vite **開發伺服器**對外暴露（`--host`／`server.host`）時造成 RCE。受影響：Vite `>=4.0.0,<=6.4.5`。已修：6.4.6（changelog：「fix: escape ids in resolve virtual modules」）。生產環境 Admin 是建置後的靜態 bundle；`dev:admin` 與 lockfile 內的 Vite 仍需這次修補。
- Admin 內嵌的 DOMPurify 由 **3.4.17** 升到 **3.4.18**（`public/admin/vendor/purify.min.js`，官方 3.4.18 minified build）。3.4.17 落在 GHSA-qm7q-q8h9-jg8q（中等，`SAFE_FOR_TEMPLATES` 再解析繞過）範圍內。3.4.18 亦修補 hook 擴寬的 allow-list 在把 config 物件交回 `sanitize()` 時外洩。對話 markdown 仍用 `USE_PROFILES: { html: true }` 消毒（不是 `SAFE_FOR_TEMPLATES`）。
- 生產環境 Node 建議：**22.23.5+**、**24.22.3+** 或 **26.13.1+**（2026-11-11 Node 安全更新，CVE-2026-123863、CVE-2026-123864 及同批）。`engines` 仍是 `>=20`。

### 依賴升級

- `typescript-eslint` 8.72.1 → **8.72.2**（對應的 `@typescript-eslint/*` 一併更新）。只含 plugin 修正：prefer-string-starts-ends-with、no-deprecated 循環別名、no-unnecessary-type-assertion、prefer-nullish-coalescing。

### 內部／CI

- CI 的 `actions/setup-node` 註解改為跟 2026-11-11 下限（`>=22.23.5`）。job 仍用 Node 22 並設 `check-latest: true`。發佈工作流程仍用 Node 24。
- 本機 Grok Build 檢查：`grok update --check --json` 回報 `currentVersion` 1.0.70、`latestVersion` 1.0.77、`updateAvailable` true、channel stable。官方 [x.ai/changelog/build](https://x.ai/changelog/build) 現列 Latest **v1.0.77** · 2026-11-05。notes 檔去到 [1.0.87.external.md](https://x.ai/cli/changelogs/1.0.87.external.md)（包括日期為 2026-11-13 的 [1.0.85.external.md](https://x.ai/cli/changelogs/1.0.85.external.md)），但按 `grok update --check` 與 changelog 頁，這些不是 live stable。`grok <flag> --version` 仍接受 `--no-auto-update`、`--no-ask-user`、`--no-memory`、`--experimental-memory`、`--verbatim`、`--disable-web-search`、`--no-subagents`、`--no-plan`、`--resume`。`--best-of-n` 同 `--check` 仍是未預期參數。`sessions delete` 與 `inspect --json` 仍在 `--help`。本機沒有安裝 1.0.77。沒有做 gateway 對 1.0.70 或 1.0.77 的行為煙測：未有數據。

## [1.7.9] - 2026-11-08

### 安全

- 把傳遞依賴 `qs` 的 `overrides` 由 **6.16.2** 升到 **6.17.1**（express 與 body-parser 仍宣告 `~6.16.0`）。6.16.2 對 GHSA-6pq8-jhm2-2vcw 同 GHSA-w4cr-vjpx-p82q 已是 OSV 乾淨。6.17.1 是目前 6.x（衛生升級）。qs changelog 6.17.0／6.17.1 亦有 parse 加固：深度 0 的方括號 prototype key 防護、稀疏陣列元素計入 `arrayLimit`、自有 `__proto__` key 當資料複製、百分號編碼的點不分大小寫解碼。沒有新的 GHSA 把 6.16.2 列為受影響。

### 依賴升級

- `package.json` 下限對齊 lockfile 已有版本：`cors` `^2.8.6`、`@types/cors` `^2.8.19`。實際解析版本沒有變。

### 內部／CI

- 本機 Grok Build 檢查：`grok update --check --json` 回報 `currentVersion` 1.0.70、`latestVersion` 1.0.77、`updateAvailable` true、channel stable。官方 [x.ai/changelog/build](https://x.ai/changelog/build) 仍列 Latest **v1.0.70** · 2026-10-23。`grok <flag> --version` 仍接受 `--no-auto-update`、`--no-ask-user`、`--no-memory`、`--experimental-memory`、`--verbatim`、`--disable-web-search`、`--no-subagents`、`--no-plan`、`--resume`。`--best-of-n` 同 `--check` 仍是未預期參數。`sessions delete` 與 `inspect --json` 仍在 `--help`。本機沒有安裝 1.0.77。沒有做 gateway 對 1.0.70 或 1.0.77 的行為煙測：未有數據。

## [1.7.8] - 2026-11-01

### 安全

- 用 `overrides` 把傳遞依賴 `qs` 釘在 **6.16.2**（express 與 body-parser 宣告 `~6.16.0`）。lockfile 先前是 6.16.0，落在 GHSA-6pq8-jhm2-2vcw（中等，`qs.stringify` 配 `arrayFormat: 'comma'` 遇到不可呼叫的自有 `toString` 會拋錯；6.16.1 已修）同 GHSA-w4cr-vjpx-p82q（低，`allowEmptyArrays` 沒有編碼空陣列的 key；6.16.2 已修）。
- Admin 內嵌的 DOMPurify 由 **3.2.4** 升到 **3.4.17**（`public/admin/vendor/purify.min.js`）。3.2.4 落在 CVE-2025-15599（3.2.7 已修）同 CVE-2026-0540（3.3.2 已修）範圍內。對話 markdown 仍用 `USE_PROFILES: { html: true }` 消毒。
- 生產環境 Node 建議加上 **26.12.1+**，與 **22.23.4+**、**24.22.1+** 並列（CVE-2026-111497，Brotli 越界寫入）。`engines` 仍是 `>=20`。

### 依賴升級

- `typescript-eslint` 8.72.0 → **8.72.1**。
- `package.json` 下限對齊 lockfile 已有版本：`@types/node` `^22.20.5`、`pino-pretty` `^13.2.0`、`tsx` `^4.23.15`。實際解析版本沒有變。

### 修正

- `formatApiError` 把頂層後備物件標成同 `error` 一樣的 body，`npm run typecheck:admin` 才讀得到 `details.feature`、`flag`、`reason`。執行路徑沒有變：`root.error` 是物件就用它，否則用頂層 body。

### 內部／CI

- CI 的 `actions/setup-node` 由 Node 20 改為 Node 22，並設 `check-latest: true`。Node 20 已 EOL，而且早於 CVE-2026-111497 的修正。發佈工作流程仍用 Node 24。
- 本機 Grok Build 檢查：`grok update --check --json` 回報 `currentVersion` 1.0.70、`latestVersion` 1.0.70、`updateAvailable` false、channel stable（公開最新版日期 2026-10-23）。`grok <flag> --version` 仍接受 `--no-auto-update`、`--no-ask-user`、`--no-memory`、`--experimental-memory`。`--best-of-n` 同 `--check` 仍是未預期參數。沒有做 gateway 對 CLI 的行為煙測：未有數據。

## [1.7.7] - 2026-10-25

### 安全

- 將 `multer` 由 1.4.5-lts.2 升到 **2.5.0**，修 CVE-2026-77078（High，multipart 欄位名稱 DoS）以及其後 2.x 的 multipart 修正（含 CVE-2026-113872）。上傳路徑仍用 `memoryStorage()`。過大或格式錯誤的 multipart 會把 `MulterError` 對應成 **413**／**400**，不再變成 500。
- 用 `overrides` 把 `body-parser` 鎖在 **1.20.9**（CVE-2026-111181），讓 `express.json`／`urlencoded` 用到已修的傳遞依賴。倉庫 lockfile 先前是 1.20.8。
- 營運建議：2026-10-21 Node 安全更新之後，生產環境優先用 **22.23.4+** 或 **24.22.1+**（High Brotli 越界寫入 CVE-2026-111497）。`engines` 仍是 `>=20`。

### 依賴升級

- `express` 範圍 `^4.21.2` → `^4.22.3`（實際解析版本本來已是 4.22.3）。
- `vite` 6.4.4 → **6.4.5**（GHSA-8g5g-mxqh-grgj，`server.fs.deny` 回移植不完整；只影響 Admin Vite 開發伺服器）。
- `typescript-eslint` 8.71.1 → **8.72.0**。
- `@types/multer` 1.4.13 → **2.3.0**（multer 2 不自帶型別）。

## [1.7.6] - 2026-10-11

### 依賴升級

- `pino-pretty` 13.1.3 → 13.2.0
- `tsx` 4.23.1 → 4.23.15
- `vite` 6.4.3 → 6.4.4
- `typescript-eslint` 8.64.0 → 8.71.1
- `prisma` 與 `@prisma/client` 6.5.0 → 6.19.3（同步升級）。CLI、update、prepare 與測試 harness 的後備路徑釘死 `npx prisma@6.19.3`。
- `express` 4.22.2 → 4.22.3
- `@types/node` 22.20.1 → 22.20.5

### 內部／CI

- ESLint 設定涵蓋 `admin/src`，並允許現有的 `@ts-nocheck` 與測試裡無 `yield` 的 async generator mock，`typescript-eslint` 8.71.1 下 `npm run lint` 仍通過。

## [1.7.5] - 2026-10-05

### 改進

- README 加上產品頁連結（[ysk.hk/products/gctoac](https://ysk.hk/products/gctoac)，英文：[ysk.hk/en/products/gctoac](https://ysk.hk/en/products/gctoac)）。（`ac63380`）

### 內部／CI

- 推送 `vX.Y.Z` 標籤後，由 `.github/workflows/release.yml` 發佈。認證只用 npm 受信任發佈（OIDC），並附來源證明（provenance）。工作流程不使用 npm token，也不使用 GitHub environment。
- 重新執行時，若該版本已在登錄庫，就跳過 `npm publish`，再執行 `npm view grok-cli-to-openai-compatible@<version>`；GitHub Release 只在尚未建立時才建立。
- CI 的 `actions/checkout` 與 `actions/setup-node` 由 v4 改為 v7。發佈 job 使用 Node 24，以便內建 npm 為 11.5.1 或更新。
- 更新日誌：兩份 README 只保留最近三個版本，並按類別分組。較舊版本在本檔與 `CHANGELOG.md`。

## [1.7.4] - 2026-08-14

標籤 [`v1.7.4`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.7.4)。已發佈到 npm。

### 修正

- Grok CLI 在檔案寫好之後以 exit `1` 結束時（`maxTurns`／失敗的 `use_tool` 複製），`/v1/images/generations` 仍交回 Imagine 圖片。1.7.3 只在串流正常結束後才收 session `images/`，錯誤會在收集之前拋出。Gateway 會取回今次 run 的 session 圖片與沙箱 `output.*`，串流期間輪詢並複製；`n=1` 一拿到檔案就停止行程。（`caadf98`）

### 內部／CI

- 為 v1.7.3 的 i18n 字串重新建置 `public/admin/boot.js`。（`922a5f1`）

## [1.7.3] - 2026-08-14

標籤 [`v1.7.3`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.7.3)。已發佈到 npm。

### 修正

- Grok Imagine 只把圖寫到今次 run 的 `~/.grok/sessions/<encoded-cwd>/<uuid>/images/`、沙箱沒有 `output.png` 時，`/v1/images/generations` 仍交回圖片。media-run 的 agent 沒有 bash，不能自己複製。Gateway 把今次 run 最新一張複製到沙箱 `output.*`。收圖順序仍是沙箱根目錄 `output.*`、沙箱、今次 session 的 `images/`。只有完全沒有檔案時才回 502 `no_image_in_sandbox`。（`e4efd6f`）

### 改進

- README 與 README-ZH 寫明圖片請求、收圖路徑，以及 `/v1/images/*` 與 `/v1/media/assets/*`。（`634acfb`）

## [1.7.2] - 2026-08-13

標籤 [`v1.7.2`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.7.2)。已發佈到 npm。

### 修正

- 生成與編輯傳入工具允許清單（`image_gen`／`image_edit`），避免 agent 先 `web_fetch` 或先呼叫 `image_edit`。收集器會走遍沙箱，優先 `output.png`；根目錄沒有檔案時仍交回 `refs/*.jpg`。（`5213dd4`）
- `readdir` 改為推斷 `Dirent`，`tsc` 才可以發佈。（`91babc6`）

## [1.7.1] - 2026-08-13

標籤 [`v1.7.1`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.7.1)。已發佈到 npm。

### 修正

- 窄螢幕上 Admin 資料表改為帶標籤的卡片。Dashboard 的 KPI、安全與運行數值，以及捷徑按鈕不再被裁切。Playground 設定收成一行，對話紀錄保持可見，輸入列留在底部。（`d23ab46`、`d9d2a06`）
- `pm2` 不在 `PATH` 時，`gctoac restart` 由 PM2 退回 gctoac。（`6c62299`）

### 內部／CI

- `NODE_ENV=test` 或正在跑 Vitest 時，測試拒絕真正的 `POST /admin/api/system/update`，避免 `npm install`／`prisma generate` 弄壞 Vitest worker。同時穩定 Vitest worker。（`6c62299`、`be2ad7a`）

## [1.7.0] - 2026-08-13

標籤 [`v1.7.0`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.7.0)。已發佈到 npm。

### 新功能

- Admin → 支持頁：GitHub Sponsors、Linktree、加密貨幣地址、YSK Limited，以及 `mailto:email@ysk.hk`。靜態頁，沒有新 API。（`4b49034`）

### 改進

- Admin 與 README 的繁體中文改為香港書面語。（`83a1be0`）
- 以中英文記錄 Grok 1.0.3 的 Admin 與 API 介面。（`787bcfb`）

### 修正

- 替換 DOM `RequestRedirect` 型別，`tsc` 才可以發佈。（`2f1a12d`）

### 安全

- Safe mode 不再接受客戶端的 `tools`、`allow`、`permission`、`sandbox` 或 `agent`。遠端圖片擷取封鎖私有位址與 metadata 主機，並且不跟隨開放重新導向。預設 agent 工作目錄是 `storage/workspaces/default`；允許清單用 `realpath`。Grok 子行程環境變數是白名單。Admin API 有速率限制。OTP 只用一次。除非 `GCTOAC_UPDATE_DEV=1`，git 頻道的 `gctoac update` 安裝生產依賴。（`0274353`）
- `resume` 按租戶隔離，移除影片 IDOR 後備路徑，並釘死 Grok 工作目錄。（`f183ae9`）
- OTP 建立的列留在 admin 金鑰上。最後一個 admin 不能撤銷。（`babec8b`）
- 在 nginx 後面忽略偽造的 `CF-Connecting-IP`。（`385176c`）

## [1.6.1] - 2026-08-13

標籤 [`v1.6.1`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.6.1)。已發佈到 npm。

### 修正

- git 頻道的 `gctoac update` 會安裝 devDependencies，建置才編譯得到。`.env` 設了 `NODE_ENV=production`，之前因此漏了 `@types/*` 與 Vite。（`017cf6d`）
- Admin → 系統：Grok inspect 卡片對齊，Grok sessions 分頁一律顯示工作階段數量。（`f01df63`）

## [1.6.0] - 2026-08-13

標籤 [`v1.6.0`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.6.0)。已發佈到 npm。

### 新功能

- 對齊 Grok Build 1.0.3。工作階段只建立一次，其後用 `--resume`。移除 `--best-of-n` 與 `--check`。客戶端 `session_id` 按 API 金鑰對應。解析 ACP 事件與費用。預設模型是 `grok-4.6`。提供 inspect、effort、1–15 秒影片，以及 URL 視覺。（`4c5d2a2`）
- 列出並刪除本機 Grok Build 工作階段。（`c67f3a8`）
- Playground：Grok 工作階段 resume／fork，以及工具 chips。（`989447a`）
- `reference_to_video` 支援預設聲線。（`73f6daa`）
- 在 OpenAI SSE 串流上送出 Grok `tool_call` 與 `plan` 事件。（`ea2de7d`）
- Playground 的記憶、計劃與權限控制。（`d9443f0`）

### 修正

- `gctoac update` 即使更新出錯，也會執行 `gctoac migrate`。（`cf04ae3`）

## [1.5.2] - 2026-07-18

標籤 [`v1.5.2`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.5.2)。已發佈到 npm。

### 新功能

- Admin 列表在 API 端以 `sortBy`／`sortDir` 排序，預設時間由新到舊。涵蓋對話、API 金鑰、文件、稽核日誌、媒體資產與工作、對話佇列、用量，以及 DDoS 即時連線、黑名單與事件。Admin SPA 的欄位標題可點擊排序。（`4c247ff`）

## [1.5.1] - 2026-07-16

標籤 [`v1.5.1`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.5.1)。已發佈到 npm。

### 修正

- 佇列清除會立即刪除全部 dead-letter 工作。成功、失敗、已取消的工作仍只在完成超過 24 小時後才清除。（`dc74ae2`）
- Admin 清除對話框顯示刪除數量與更清楚的確認文字，點擊處理保持穩定。（`3777612`）

## [1.5.0] - 2026-07-16

標籤 [`v1.5.0`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.5.0)。已發佈到 npm。

### 新功能

- 持久化對話佇列：每次 chat completion 都入隊（SQLite `ChatJob`、行程內 worker，含租約、公平輪替、暫停／排空／DLQ）。Admin SPA 以一次性 OTP 登入（`gctoac admin otp`）。API 金鑰改為 scrypt，舊的 SHA-256 列在驗證時遷移。（`85f8176`）
- OpenAI 形狀的媒體（`/v1/images`、files、videos、audio）、Admin 媒體庫、由 `admin/src` 建置的 hash 路由 Admin 面板、API 功能開關、assistants／responses／Anthropic 路由，以及擴充的 `gctoac` 指令。（`2f6494e`）
- Admin 分頁（佇列、媒體、系統、PM2、DDoS、API 功能）與 KPI 列。媒體工作室：生成、編輯、影片。預覽燈箱。（`efa9931`）

### 改進

- API 錯誤本地化；沒有即時 Response 時，佇列離線收集串流。（`efa9931`）

### 內部／CI

- 恢復 `.github/workflows/ci.yml`，README 徽章才連得到。（`385449c`）
- CI 使用合法的 32-byte `ENCRYPTION_KEY`。（`e38bab2`）

## [1.4.0] - 2026-07-15

標籤 [`v1.4.0`](https://github.com/yanshekki/Grok-Cli-to-OpenAI-compatible/releases/tag/v1.4.0)。已發佈到 npm。標籤 commit 只把版本從 1.3.1 提升。（`89b3eb7`）

GitHub Release（2026-07-16 發佈）提到持久化對話佇列、Admin OTP、scrypt 金鑰、DDoS 策略、CSP 下的 Admin SPA，以及文件／CLI 對齊。這些 commit 相對標籤落在 1.3.1 與 1.5.0，記錄在該兩節。

### 內部／CI

- 版本號提升，並把 1.3.1 的樹發佈到 npm。

## [1.3.1] - 2026-07-15

已發佈到 npm。沒有 git 標籤。

### 新功能

- `gctoac update` 顯示即時進度。（`a27fe72`）
- Admin DDoS 中心、反向代理客戶端 IP、對話紀錄與 CLI 維運。運行時 DDoS／濫用策略與自動封鎖預設、nginx／Cloudflare 客戶端 IP、多輪對話、文件安全檢查、PM2 port 控制，以及日誌清除／自動裁剪。（`f9bee14`）

### 改進

- 簡潔置中的 Admin 登入，並可複製金鑰指令。（`f97bbc2`）

### 修正

- `gctoac update` 自動遷移資料庫，並且一定會結束行程。（`e889245`）
- Admin 空白頁語法錯誤；更新在重啟後結束。（`54b5965`）
- DDoS 捲動、admin 認證、pm2 安裝，以及 chat playground。（`5d633d0`）
- stop／start 時釋放佔用 port 的孤兒行程。（`0b34f4f`）
- `gctoac update` 的步驟計數包含 pm2。（`7a05d5e`）
- PM2 `EADDRINUSE` 崩潰迴圈與衝突提示。（`b9392c7`）
- 在 CSP 下恢復 Admin SPA（`boot.js` 與 Google Fonts）。（`d4fc0e5`）

### 安全

- 收緊客戶端 IP 信任，並在啟動時載入封鎖名單。（`54ff3b7`）

### 內部／CI

- 倉庫不再追蹤 `.github`。（`e279c60`）

## [1.3.0] - 2026-07-14

只在 `package.json`。未曾以 1.3.0 發佈到 npm（登錄庫下一版是 1.3.1）。

### 新功能

- Admin 面板：全高版面、i18n、對話篩選、用量與模型。（`d8a158a`）
- 完整 i18n、API 金鑰 IP 白名單、DDoS 中心與 PM2 控制。（`b0f2cd6`）

### 改進

- Admin 面板改成 ysk.hk 的視覺。（`c396946`）

### 內部／CI

- 只經 npm 安裝。git 不再追蹤 `dist`。（`cf55a46`）

## [1.2.7] - 2026-07-14

已發佈到 npm。沒有 git 標籤。

### 修正

- `gctoac update` 顯示完即結束，不用再按 Ctrl+C。（`8c23d48`）

## [1.2.6] - 2026-07-14

只在 `package.json`。未曾以 1.2.6 發佈到 npm。

### 新功能

- `gctoac key create`、`list`、`revoke`，用來管理 admin API 金鑰。（`22a5715`）

## [1.2.5] - 2026-07-14

已發佈到 npm。沒有 git 標籤。

### 修正

- 釘選 `execa@5`，CommonJS 伺服器才啟動得到。（`0f8f2bd`）

### 內部／CI

- 忽略運行時檔案 `gctoac.pid`。（`38461bf`）

## [1.2.4] - 2026-07-14

已發佈到 npm。沒有 git 標籤。

### 修正

- `gctoac setup` 不再依賴會失敗的 `npx prisma`。（`f9a4c03`）

## [1.2.3] - 2026-07-14

已發佈到 npm。沒有 git 標籤。

### 修正

- 穩定的全域安裝，不再依賴 Prisma runtime。（`da963a1`）
- `version` 與 `doctor` 不需要 `.env`。（`e5fe74a`）
- `install.sh` 保留永久的 `~/.gctoac/src` 供 `npm link`。（`c42ed4d`）

### 改進

- 文件改為建議 `install.sh` 或 clone 後 link，而不是從 GitHub `npm install`。（`3cf6c3e`）
- 重寫中英文 README，以 npm 安裝為主，並整理快速開始。（`158a008`、`2182c81`）

## [1.2.2] - 2026-07-14

只在 `package.json`。未曾以 1.2.2 發佈到 npm。

### 修正

- 從 GitHub 做全域安裝時不需要 Prisma CLI。（`a8a85e4`）

## [1.2.1] - 2026-07-14

只在 `package.json`。未曾以 1.2.1 發佈到 npm。

### 修正

- 從 GitHub 做可靠的全域安裝（預先建置的 `dist` 與 `prepare`）。（`13bf46e`）

## [1.2.0] - 2026-07-14

已發佈到 npm。沒有 git 標籤。登錄庫上的第一個版本（`1.0.0` 與 `1.1.0` 沒有發佈）。

### 新功能

- `gctoac update` 自我更新，以及 Admin 一鍵更新。（`86b4e7b`）

### 改進

- 加入 `README.md` 與 `README-ZH.md`。（`87ee7f4`）

### 內部／CI

- 從 `package-lock.json` 移除意外的自我依賴。（`f977019`）

## [1.1.0] - 2026-07-14

只在 `package.json`。未曾發佈到 npm。

### 新功能

- 預設 port `3847`。npm 套件的 bin 為 `gctoac` 與 `gcoa`。（`b87b702`）

## [1.0.0] - 2026-07-14

只在 `package.json`。未曾發佈到 npm。包含第一次 commit（`cc9eae5`）。

### 新功能

- OpenAI 相容的 Grok CLI gateway：Express／TypeScript、此 commit 時的 Prisma／MySQL、AES-256-GCM、API 金鑰認證、稽核日誌、文件、PM2、Vitest，以及 GitHub Actions CI。（`936cd7b`）
- Thinking 以 DeepSeek `reasoning_content` 加上 Grok metadata 露出。（`fd77604`）
- 按金鑰的 safe／agent 政策，以及 Admin 面板（`/admin` 與 `/admin/api`：儀表板、對話、金鑰、文件、稽核、設定）。（`0a80d09`）

### 改進

- 重寫 README。（`8c237d6`）

### 修正

- SQLite 資料庫改放在專案根目錄的 `data/`。（`54258f0`）

### 內部／CI

- 資料庫由 MySQL 改為 SQLite。（`cbb4c81`）
- 整理 Admin UI，並加入 Admin API 整合測試。（`23782b5`）
