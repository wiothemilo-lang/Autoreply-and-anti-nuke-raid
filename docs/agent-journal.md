# Nhật ký tiến trình agent

## 29/11/2026 — Kiểm chứng onboarding từ clone sạch

- Tái hiện thiếu install (70/90 suite, build thiếu Vite), thiếu browser và chọn Bun ngoài PATH; sửa README/setup docs và hai script test, không đụng runtime production.
- Nhật ký bằng chứng, giới hạn môi trường và các bước dịch vụ chưa chạy: `docs/setup-audit.md`. Kết quả kiểm chứng cuối cùng trong PR của thay đổi.

## 29/11/2026 — Token âm không được xoá chi phí AI

- Tái hiện: sau 1M token đầu vào OpenAI (0,15 USD), usage âm làm tổng tiền
  giảm và gỡ cảnh báo hạn mức 0,10 USD. `estimateCost` và `recordUsage` chỉ
  kiểm tra số hữu hạn, chưa loại số âm.
- Test hồi quy được viết trước: 36 PASS / 10 FAIL; sau vá: 46 PASS / 0 FAIL.
  Bỏ qua từng phần token âm, giữ phần hợp lệ và số lượt gọi; usage chỉ có
  token âm trả chi phí không rõ thay vì tiền âm.
- Kiểm chứng: coverage 90/90 suite + mọi sàn xanh; TypeScript 35/35 suite;
  typecheck, lint và Prettier xanh (bỏ qua riêng `.hoplite/` sinh bởi nền tảng).
  Chromium dùng bản có sẵn qua `CHROME_BIN`; cài đủ dependency bot từ lockfile.

## Audit UX — 29/11/2026

- Đã sửa form góp ý: xác thực email bằng HTML và gửi bằng Enter; dùng cảnh báo sẵn có để không mất bản nháp khi rời trang hoặc tải lại.
- Kiểm chứng: 90/90 suites CJS, 35/35 suites TS (78 kiểm tra form), typecheck, lint, build và format đều xanh. Format bỏ qua riêng `.hoplite/` do nền tảng sinh; browser contracts dùng Chromium đã cài qua `CHROME_BIN`.
- Trình duyệt: email sai bị chặn, email tùy chọn + Enter hoạt động, huỷ rời trang giữ bản nháp, xác nhận cho đi tiếp, form trống không cảnh báo, mobile không tràn ngang. Chặn submit tại trình duyệt nên không gửi góp ý thật; chưa kiểm chứng thao tác cần phiên Discord.

## Đang dở

- 🚧 **Hồ sơ pháp lý đang dở (12/11/2026)**: DPIA + CTIA đã soạn nháp trong
  `docs/legal/` nhưng **chưa điền họ tên/địa chỉ/email và chưa nộp**. Chứng từ
  nhà cung cấp giờ là **URL công bố + ngày truy cập + PDF/ảnh chụp** (không cần
  xin DPA ký song phương) — còn lưu ảnh chụp cho 8 vendor. Hiện chưa có pháp
  nhân nên hồ sơ đứng tên cá nhân — nếu lập hộ kinh doanh/công ty thì cập nhật
  trong 10 ngày (Điều 20(2) NĐ 356).

- 🚧 **Verify web RFTV đang TẠM KHOÁ — chờ NGƯỜI dùng (13/11/2026)**: bản
  khoá đã lên Convex prod (probe `/verify/complete` trả 503
  `ip_collection_disabled`) và bot VPS đã restart chạy code mới, tự lùi về xác
  minh bằng nút. **Còn (việc người dùng)**: đổi RFTV sang Button/Captcha trên
  dashboard (hiệu lực tức thì); chỉ mở lại sau khi có người đứng tên + nộp
  DPIA/CTIA; `IP_HASH_SECRET` vẫn ở `~/.secrets/protogon-ip-hash-secret` 0600 —
  chuyển vào password manager rồi xoá.

- ✅ **PR gia cố web 13/11/2026 — ĐÃ MERGE + DEPLOY**: 7 commit đã ở `main`
  (`88eecc0`…), CI deploy Convex xanh (khoá IP sống trên prod), bot VPS đã
  `git pull` + `pm2 restart` (11 server online, welcomeCard OK). **Còn (việc
  người dùng)**: sửa `VITE_CONVEX_SITE_URL` trên Vercel (code fail-closed nên
  không chặn deploy). P8 (ghim CSP) hoãn có lý do trong `docs/decision-log.md`;
  P9/P10 (token trong localStorage, `OWNER_SEED` đi qua browser) vẫn backlog.

- ✅ **`scripts/audit-ai-provider.cjs` đã vào repo** (PR #117, 13/11): công cụ
  audit AI provider 833 dòng chạy tay, không vào suite CI (cần key/mạng thật).

- ✅ **XFF production đã xác nhận (12/11/2026)** — self-test trên edge
  `accomplished-chipmunk-74.convex.site` trả `ip.source=xff`, `chainLength=1`,
  `spoofRisk=false`; gửi `x-forwarded-for: 8.8.8.8` và `9.9.9.9` tới
  `/geo_lang` đều trả `VN` (không phải US/CH), nghĩa là edge không để client
  điều khiển mục cuối. `probe_missing` chỉ vì edge xoá header thử, không phải
  dấu hiệu giả mạo.

- 📋 **Nợ sau 5 đợt audit (50 subagent)** — chưa làm vì cần đổi schema/hành vi hoặc
  rủi ro trung bình: `revenueStats` `take(1000)`; `getJobBacklog` full scan; payload/chunk
  backup lớn; dedupe `useGuildPlan`/`useSessionMe`; gom hook watch job của
  `BackupPanel` (214 dòng, 3 bản `judgeJobWatch`); tách `HaimiyaChat` media helpers;
  `SiteNav` tách `PagesPanel` + theme store; bỏ monkey-patch `globalThis.fetch`
  trong `ai.js`; gộp khối lặp giữa `handleAttributeEvent`/`handleAuditEntry` của
  `antinuke/audit.js`; tách
  `ticketActionButton`; `AdminCard` (16 card shell),
  `formatDateTime` 6 bản, i18n key EN/DE trùng 21+20 key, `plans.catalog()` chưa trả
  giá/rank; test: 116 bản `check()` chép tay trong `scripts/test-*`, mock discord.js/Convex ctx trùng ở
  ~10 suite; `eslint` chưa phủ `scripts/**/*.ts` (31 suite TS không được lint). Đợt 2 còn nợ dedupe: `messages.js` `finalizeAutoPunish`
  (~110 dòng trùng), `externalApp.js` 4 khối punish (~60 dòng), verify panel 3 bản
  (prefix/setup/hidden), facade `handlers/backup.js`. Đợt 3 còn nợ: `ticketActivity`
  chỉ nhận category cha (auto-close nhầm ticket theo kind),
  `guildStats` `take(1000)` cắt mất ngày cũ khi raid, hidden panel/giveaway
  trùng web↔bot, `getGuild`/`getBotConfig` phình field chết, 4 bản chọn entitlement
  lệch tie-break.

- 🔎 **botKeySeed 06/10 08:49:33 — đã thu hẹp, chưa chốt danh tính.** Xác nhận
  xoay qua `botBootstrapAction:requestBotKey` (chỉ đường này ghi
  `lastBootstrapAt`; `setBotSecrets` không ghi) ⇒ caller có DISCORD_TOKEN +
  Application ID khớp. Bot thật không gọi (out.log không có bootstrap, cache
  `bot/.bot-key` vẫn 05/10). Máy dev hiện tại không phải VPS, không SSH/log
  tháng 10 ⇒ cần lấy từ VPS: shell history quanh 08:49, pm2/out.log xoay vòng,
  OpenCode session storage, `.bot-key` lạ ngoài `bot/`, Convex logs (nếu còn).
  **Đã chặn tái diễn** (entry "2026-11-09 (3)"): `requestBotKey` từ chối xoay
  khi `lastHeartbeat` < 6 phút (2 nhịp sync 180s) — còn lại chỉ là truy nguyên danh tính.

- ✅ **Backlog rà soát 30/09: đã sửa xong phần bug kỹ thuật** (entry "01/10/2026 (1)").
  Còn lại các mục cần **người quyết định chính sách** trên đường raid — xem mục "Backlog"
  trong entry "30/09/2026 (3)".

- ✅ **GIẢI TRỪ reinstall (25/09 20:15)**: staff Bhadoria420 xác nhận VM 205
  KHÔNG nằm trên India node sắp reinstall ("The vps are not on india node"),
  chưa mua node mới ("Not now"), reinstall node khác sẽ giải phóng đĩa host
  ("The disk would be somewhat freed" — đúng gốc rễ sự cố #1/#2), và không cần
  backup ("No need"). Việc deploy bản refactor lên VPS trở lại như kế hoạch
  bình thường: user chạy git pull + bun install + pm2 restart (hướng dẫn đã
  gửi); CI đã deploy Convex xanh; hosting mirror deployable.
- 🔍 **Review refactor trên nhánh `host-deploy` (commit `df7dd00`, 18:56 25/09)**
  — XONG phần review + ĐÃ MERGE (commit b6e2fcd + a639490): zip `l7qsdt.zip` =
  snapshot repo nguyên vẹn tên `protogon-quality-pass`, niêm phong 24/09 06:04,
  base ≈ main sau 24/09 sáng (journal có tới 3 mục 24/09, thiếu t3-devbox.md).
  Refactor thật ~105 file, các nhóm chính: (1) **claimAt lease fencing** cho
  backup (chống 2 lượt xử lý trùng, sửa cả lỗi chính tả "BÁO LỄN" main đang
  có), (2) **cứng hoá sessionAuth** (rate-limit login + chuẩn hoá redirect URI),
  (3) **botBootstrapAction** fetch Discord có AbortController 8s + xác nhận app
  ID khớp, (4) **relay** chặn scan unbounded (MAX_SOURCE_HASHES/…), (5) **bộ
  artifact Vercel** mới toàn phần: vercel.json (CSP có hash, noindex route
  riêng tư), seo.ts, convexUrl.ts (allowlist URL Convex fail-closed), 404.js,
  og-image — main chưa từng có. **Kiểm chứng trên chính code zip: 61/61 suite
  CJS + 9/9 TS + tsc + lint + format XANH** (chạy trong /tmp, node_modules
  riêng). Zip sạch secret (không .env/.pem/bot-key). → ĐÃ MERGE TOÀN BỘ (user
  chốt "lấy hết") vào main: commit b6e2fcd (merge + chữa 3 regression của
  zip: 2 index Convex, otherSlots ×2, seed authVersion cho 2 e2e) + a639490
  (bỏ CSP hash chết trong Dockerfile.web/vercel.json + bổ sung /status vào
  SPA routes — phát hiện khi build verify trước deploy).
- ⬇️ **HẠ CẤP — reinstall KHÔNG còn đe doạ VM 205** (xem mục ✅ giải trừ
  phía trên): cảnh báo 17:50 của staff Hiro (MLX) về reinstall India node
  từng đặt VM 205 vào tình huống dữ liệu sẽ mất (geo-IP `203.154.14.8` =
  Thái Lan, coi như bị ảnh hưởng tới khi staff xác nhận). Staff Bhadoria420
  đã xác nhận 20:03–20:14: VM 205 không nằm trên node đó, chưa mua node mới,
  reinstall node khác sẽ giải phóng đĩa host, không cần backup. Checklist
  backup gấp hạ cấp thành việc nên làm khi rảnh (env vẫn nên lưu + xoay 2
  key lộ vì đã vào screenshot). Runbook dự phòng vẫn giữ ở
  `docs/t3-devbox.md` mục 7.

---

---

## 2026-11-29 — Khóa nhánh phục hồi cấu hình và làm mới quyền Discord

- Bổ sung 21 khẳng định trong hai suite có sẵn: phục hồi sau lỗi Convex, race khi thay lượt đọc cấu hình, phiên hết hạn và OAuth khác tài khoản. Không đổi mã production hay thêm dependency.
- Kiểm chứng tập trung: 60/60 và 73/73; 90/90 suite CommonJS, 35/35 suite TypeScript, typecheck, lint, sàn coverage và Prettier trên file tracked đạt. Chromium sandbox cần đặt `CHROME_BIN` tới trình duyệt đã cài.

## 2026-11-26 — Thử worker cho lượt quét tài khoản phụ định kỳ

- ✅ Cờ `ALT_SCAN_WORKER=1` bật worker cho lịch quét. Giữ trần 2.000 thành viên, hạn 20 giây và đường dự phòng cùng bộ chấm điểm.
- 🧪 90/90 bộ CommonJS, 35/35 bộ TypeScript và sàn coverage đạt. Lượt mô phỏng đã quét 2.000 thành viên bằng worker, trả 49 cặp.
- ▶️ Còn đo trên host chạy PM2 khi có truy cập VPS.

## 2026-11-26 — Benchmark bộ quét tài khoản phụ

- ✅ Benchmark trong `scripts/` so bộ quét trên luồng chính và worker của bot với bản Rust độc lập, đối chiếu kết quả ở tám ngưỡng.
- 🧪 Với 2.000 thành viên mô phỏng, thử nghiệm ban đầu đo trung vị 12,28 giây cho bản trước tối ưu, 3,57 giây cho Bun worker và 1,68 giây cho Rust.

## 2026-11-25 — Rà soát bot, dashboard và Convex

- ✅ Sửa vòng render và thứ tự loại ticket. Giữ loại đang tắt khi chỉnh sửa.
- ✅ Giữ hạn cảnh báo backup, nạp lại cấu hình Discord hết hạn và chờ mẫu metrics cuối khi tắt bot.
- 🧪 90/90 bộ CommonJS, 35/35 bộ TypeScript, coverage, lint, typecheck và format đạt.

## 2026-11-25 — Chuyển bảo trì chìa khóa bot về máy chủ

- ✅ Gỡ form và mutation web nhận seed. Dùng luồng bootstrap xác minh với Discord để cấp lại khóa.
- 🧪 90/90 suites CommonJS, 35/35 suites TypeScript, sàn coverage, typecheck và lint đạt.
- ▶️ Còn triển khai cookie `HttpOnly` qua endpoint cùng miền với dashboard.

## 2026-11-25 — Ghi nhận server sở hữu file upload dashboard

- ✅ HTTP upload xác minh quyền, lưu file và ghi quyền sở hữu trước khi gắn ảnh hoặc đặt yêu cầu import.
- ✅ Dọn file được quản lý khi hết tham chiếu hoặc import kết thúc. File cũ tiếp tục dùng được.
- 🧪 90/90 suites CommonJS, 35/35 suites TypeScript, sàn coverage, typecheck và lint đạt.

## 2026-11-25 — Tổng hợp biểu đồ 7 ngày theo giờ Việt Nam

- ✅ Tích lũy lượt tham gia và lượt chặn mỗi ngày, kể cả khi log chi tiết bị dọn.
- ✅ Cộng dữ liệu cũ còn lưu khi triển khai giữa ngày. Dọn tổng đã lưu sau 30 ngày.
- 🧪 90/90 suites CommonJS, 35/35 suites TypeScript, sàn coverage, typecheck và lint đạt.

## 2026-11-25 — Ổn định bộ lọc ký tự thẻ chào trên Canvas 1.1.1

- ✅ Dùng bảng glyph của font nhúng để kết quả giữ chữ không phụ thuộc font hệ thống.
- 📁 `bot/src/handlers/welcomeCard.js`, `scripts/test-welcome-card.ts`.
- 🧪 Thẻ chào 32/32, CommonJS 90/90, TypeScript 35/35, sàn coverage, typecheck và lint đạt.

## 2026-11-25 — Gia cố quyền dashboard và tham chiếu file

- ✅ Hết hạn quyền Discord sau một giờ và làm mới qua OAuth trong phiên hiện tại.
- ✅ Các luồng ảnh chào và import backup chỉ thay đổi tham chiếu file chưa xác minh sở hữu.
- 🧪 90/90 suites CommonJS ở chế độ nghiêm ngặt, 35/35 suites TypeScript, sàn coverage, typecheck, lint và build đạt.
- ▶️ Còn luồng upload có theo dõi chủ sở hữu file và phiên quản trị qua cookie cùng miền.

## 2026-11-25 — Giữ hoạt động ticket và thống nhất bản thử auto-reply

- ✅ Ghi hoạt động ticket theo ID khi đổi danh mục, dùng chung hàm rút gọn phản hồi và cảnh báo thống kê chạm trần.
- 📁 `bot/src/handlers/ticketActivity.js`, `convex/tickets.ts`, `src/lib/autoreplySim.ts`, `convex/guildStats.ts`, `src/pages/StatsPage.tsx`.
- 🧪 90/90 suites CommonJS ở chế độ nghiêm ngặt, 35/35 suites TypeScript, sàn coverage, typecheck, lint và build đạt.
- ▶️ Còn tổng hợp thống kê theo ngày và xác thực phiên quản trị bằng cookie cùng miền.

## 2026-11-25 — Rút gọn auto-reply theo cụm ký tự

- ✅ Giữ nguyên cụm Unicode ở vị trí cắt và sửa phép kiểm tiến trình zombie trên Linux.
- 📁 `bot/src/handlers/messageCreate.js`, `scripts/test-message-create.cjs`, `scripts/test-run-all-tests.cjs`.
- 🧪 90/90 suites CommonJS ở chế độ nghiêm ngặt, 35/35 suites TypeScript, typecheck, lint và format đạt.
- ▶️ Đẩy nhánh `fix/autoreply-emoji-truncation` và mở PR vào `main`.

## 2026-11-13 (3) — Audit khoá thu thập IP

- ✅ Xong: rà 5 lớp khoá — cờ `IP_COLLECTION_ENABLED=false`; HTTP
  `/verify/complete` trả 503 TRƯỚC `getRequestMetadata()`/XFF/body; action
  `verifyActions.complete` chặn lần 2 trước ipapi/DB; `botCreateSession` ném
  lỗi; `updateSettings` từ chối ghi `web`. Payload `getGuild`/`getBotConfig`/
  `getVerifySendPanelGuilds`/`bot_tick` đều hạ web→button; dashboard khoá option
  Web + banner, bot tự lùi về nút.
- 🧪 Kiểm chứng: `test-web-contracts` 474 PASS (9 assertion khoá, gồm thứ tự
  gate trước khi đọc IP), `test-verify-flow` 123/123 (3 assertion khoá); probe
  prod `/verify/complete` → 503 `ip_collection_disabled`; bot online 3h.
- ⚠️ Còn hở nhỏ: `/verify/self-test` vẫn đọc IP admin (metadata/XFF) để
  rate-limit + dò spoof khi khoá — không lưu, không gửi ipapi (probe dùng
  1.1.1.1), UI đã ẩn card nhưng gọi thẳng API vẫn chạy. Muốn "không đọc IP mọi
  đường" thì gate self-test khi khoá.
- ▶️ Tiếp theo: chờ người dùng quyết có vá self-test không; dữ liệu cũ giữ
  theo retention DPIA §6 (session 7 ngày, intel 24h, signal 730 ngày, ipBan
  90 ngày sau hết hiệu lực).

## 2026-11-13 (2) — Kiểm tra môi trường + deploy bot sau pull

- ✅ Môi trường VPS: bun 1.4.2 · node 20.20.2 · đĩa 11% (67G trống) · RAM
  984Mi/32Gi · bot `protogon-bot` online. `main` sau pull khớp `origin/main`
  (7 commit verify web + pháp lý); lockfile/package.json KHÔNG đổi → không cần
  `bun install`.
- ✅ Kiểm chứng trước restart: format · lint · typecheck · **90/90 CJS suites**
  (147,6s) xanh; 10 cổng hợp đồng OK (repo-map, convex-contract,
  settings-signal, cron-boundary, timer-allowlist, bot-payload,
  retention-clamp, log-lang, ai-status, i18n 0 FAIL).
- ✅ Xác nhận Convex prod đã deploy bản khoá IP: `POST /verify/complete` trả
  503 `ip_collection_disabled` (từ chối trước khi đọc IP).
- ✅ `pm2 restart protogon-bot` → online, 11 server, 20 slash commands,
  welcomeCard sẵn sàng, không crash loop. Bot giờ chạy code verify web mới
  (link ephemeral, SSRF welcomeCard, lùi về nút khi IP bị khoá).
- 🧹 Ghi nhận: `scripts/audit-ai-provider.cjs` vẫn untracked; 106 bản dịch
  i18n không còn dùng (ℹ️, không phải lỗi).
- ▶️ Tiếp theo: việc người dùng — đổi RFTV sang Button/Captcha, sửa
  `VITE_CONVEX_SITE_URL` trên Vercel, chuyển `IP_HASH_SECRET` vào password
  manager; phần còn lại là backlog audit trong "Đang dở".

## 2026-11-13 (1) — PR gia cố bảo mật web + bỏ geo-detect/font Google

- 🔐 Vá P3–P8 sau audit web: validate OAuth/redirect trước khi tiêu bucket login;
  token bot đã xác minh được miễn trần bootstrap (chống DoS self-heal); dwell
  verify do server quyết định (`servedAt` + `MIN_VERIFY_DWELL_MS`, thiếu mốc →
  deny); `welcomeCard` kiểm lại TỪNG chặng redirect (SSRF); allowlist HTTPS
  cho `paymentUrl`/`githubUrl` ở cả Convex lẫn UI.
- 🕵️ Bỏ hẳn geo-detect (`/geo_lang` + `country.is`) và Google Fonts — IP người
  dùng không còn đi sang bên thứ ba trước consent; tự host Inter/JetBrains Mono
  (OFL, `public/fonts/`), CSP `font-src 'self'`. `convex/geoGuard.ts` đổi tên
  `httpRateGuard.ts` (chỉ còn trần verify/self-test).
- 🐛 Vá P1: production bỏ qua `VITE_CONVEX_SITE_URL` localhost; `build.mjs` ghi
  đè chuỗi rỗng để `.env` không bake `127.0.0.1:3211` (dist đã xác minh 0 lần).
- 🧪 90/90 CJS · 34/34 TS · coverage 95,67% + sàn engine xanh · typecheck/lint/
  format + 9 cổng hợp đồng sạch; `bun run build` OK (font copy, CSP đúng).
- ▶️ Tiếp theo: PR → CI → merge → CI deploy Convex; nhắc RFTV đổi Verify sang
  Button/Captcha và sửa env Vercel (việc của người dùng).

## 2026-11-12 (7) — Vá công tắc module biến mất trên dashboard

- 🐛 Gốc rễ: `.modern-toggle__stack` là grid item `justify-self: center`
  (shrink-to-fit) mà `.modern-toggle__switch` đặt `width: 100%` → 100% của hộp
  `auto` resolve thành `auto`; con của switch đều absolute nên bề rộng nội
  dung 0 → track/núm **0×0**, toàn bộ công tắc module vô hình dù DOM vẫn đủ.
- ✅ Vá: `width: 100%` cho stack (lấy mốc từ grid area 36px của
  `.threeui-switch`); thêm test trình duyệt **L1** đo layout thật trên CSS đã
  build — đã chứng minh ĐỎ (0×0) khi thiếu fix, XANH (36×20.45) khi có.
- 🧪 90/90 CJS · 34/34 TS · typecheck/lint/format sạch.
- ▶️ Tiếp theo: PR → CI → merge; nhắc RFTV đổi Verify sang Button/Captcha.

## 2026-11-12 (6) — Tạm khoá thu thập IP, bot vẫn chạy

- ✅ Xong: công tắc `IP_COLLECTION_ENABLED=false` trong `convex/ipCollectionLock.ts`;
  `/verify/complete` từ chối **trước** `getRequestMetadata()` (503
  `ip_collection_disabled`), action không gọi ipapi.is, `botCreateSession`
  không tạo phiên; payload guild hạ `web → button` nên bot tự dùng xác minh
  bằng nút; dashboard khoá lựa chọn Web + hiện băng "tạm khoá"; `updateSettings`
  từ chối GHI trạng thái web (tránh tự bật lại khi mở công tắc)
- 📁 File đụng: `convex/ipCollectionLock.ts`, `convex/{http,verify,verifyActions,guilds,bot_tick}.ts`,
  `convex/guilds/updateSettings.ts`, `src/components/dashboard/VerifyPanel.tsx`,
  `src/pages/VerifyPage.tsx`, `src/lib/{types,i18n.en,i18n.de}.ts`,
  `scripts/test-{verify-flow,web-contracts}.*`, `docs/{decision-log,verify-ip-architecture}.md`
- 🧪 Kiểm chứng: 90/90 CJS · 34/34 TS · typecheck/lint/format sạch · i18n OK ·
  settings-signal OK; test mới khoá đúng hàng rào (web→button, không tạo phiên)
- ▶️ Tiếp theo: **đổi RFTV sang Button/Captcha trên dashboard NGAY**; merge PR →
  CI deploy Convex → `/deploy` VPS; chỉ mở lại sau khi có người đứng tên +
  nộp DPIA/CTIA

## 2026-11-12 (5) — Thông báo dữ liệu nhạy cảm + bỏ bước DPA rườm rà

- ✅ Xong: trang `/verify` có khối "Dữ liệu cá nhân nhạy cảm" (Điều 4(l), 6(4)
  NĐ 356) trước checkbox, nêu ipapi.is + Đức/Hoa Kỳ/Singapore + từ chối = không
  xác minh; tin nhắn DM/ephemeral của bot nêu cùng thông tin; `VERIFY_CONSENT_VERSION`
  lên `2026-11-12`
- 📄 Chính sách VI/EN/DE mục 6/8/13 nêu cơ sở nhạy cảm, bên nhận và nước xử lý;
  DPIA/CTIA/runbook/kiến trúc cập nhật; `docs/legal/README` thêm bảng "việc có
  thể bỏ" (không cần DPA ký song phương, không có tờ khai thứ ba) + mức phạt
  NĐ 330/2026; vendor register chuyển sang URL + ngày truy cập + ảnh chụp
- 🧪 Kiểm chứng: `test-verify-web-bot` bắt buộc "nhạy cảm" + 3 nước;
  `test-web-contracts` bắt buộc khối nhạy cảm trước checkbox và trong 3 bản chính sách
- ▶️ Tiếp theo: chạy đủ bộ kiểm chứng, PR; điền họ tên/địa chỉ/email + lưu ảnh
  chụp vendor rồi nộp DPIA/CTIA; restart bot VPS

## 2026-11-12 (4) — Retention thật cho dữ liệu vận hành + ticket

- ✅ Xong: `botRunRetention` xoá thật phiên dashboard >30d, góp ý >365d, lượt join
  > 90d, hình phạt/antinuke >365d, mẫu raid >180d, ticket đóng >180d (xoá file
  > transcript trong storage TRƯỚC hàng DB); thêm index `by_createdAt` cho
  > `sessions`/`modActions`, `by_joinedAt`, `by_closedAt` (chỉ thêm, không đổi field)
- 📄 Chính sách VI/EN/DE + DPIA/CTIA/vendor/runbook khớp số liệu mới: nêu ticket &
  transcript, threat relay, mẫu raid ẩn danh, thanh toán ZaloPay, góp ý; §4.1
  runbook có checklist xoá guild theo thứ tự con → cha
- 🧪 Kiểm chứng: `bun run test` 90/90 · `bun run test:ts` 34/34 (verify-flow
  116/116) · typecheck/lint/format sạch · 9 cổng hợp đồng OK
- ▶️ Tiếp theo: commit + push PR #111; điền họ tên/địa chỉ/email rồi nộp DPIA/CTIA;
  restart bot VPS để nhận link ephemeral

## 2026-11-12 (3) — Hồ sơ pháp lý theo Luật 91/2025 + NĐ 356/2025

- ✅ Xong: rà văn bản gốc (Luật 91/2025/QH15, NĐ 356/2025/NĐ-CP, NĐ 330/2026/NĐ-CP); bỏ 2 dẫn chiếu NĐ 13/2023 đã hết hiệu lực; chính sách VI/EN/DE đổi thời hạn quyền thành phản hồi 02 ngày làm việc + thực hiện 10/15/20 ngày, thông báo vi phạm 72 giờ, nêu tên luật
- 📁 Mới: `docs/legal/{README,dpia-protogon,ctia-protogon,vendor-register,runbook-du-lieu-ca-nhan}.md` — bản nháp hồ sơ, còn trường `[…]` phải điền trước khi nộp
- ⚠️ Phát hiện: Điều 4(l) NĐ 356 xếp "dữ liệu theo dõi hành vi… mạng xã hội" vào nhạy cảm → mất miễn trừ Điều 41, DPIA/CTIA/đầu mối là bắt buộc; NĐ 392/2026 chỉ sửa thủ tục an ninh trật tự, KHÔNG phải nghị định dữ liệu cá nhân
- 🧪 Kiểm chứng: typecheck/lint/format/i18n sạch; `bun run test` 71/90 nhưng đúng 19 suite đó đỏ cả trước khi sửa (`ModalBuilder` không resolve) — không do thay đổi này
- ▶️ Tiếp theo: điền họ tên/địa chỉ/email, nộp DPIA + CTIA, tải DPA Convex/Groq/OpenAI/GitHub, restart bot VPS

## 2026-11-12 (2) — Bật xác minh web production cho RFTV

- ✅ Xong: đặt `IP_HASH_SECRET` + `IPINTEL_API_KEY` trên Convex prod `accomplished-chipmunk-74`; bật `verifyMethod=web` + `verifyWebEnabled=true` cho RFTV `1524054368524173454`; self-test `ok:true`, roles/kênh/bot đều xanh
- 🔍 XFF: `probe_missing` advisory nhưng `ip.source=xff`, chainLength 1, spoofRisk false; `/geo_lang` với XFF 8.8.8.8 và 9.9.9.9 đều trả VN → edge không để client điều khiển mục cuối
- 🔐 Secret hash đang ở `~/.secrets/protogon-ip-hash-secret` (0600) — chờ chuyển vào password manager rồi xoá; đổi secret sẽ làm hash/ban cũ không còn khớp
- ▶️ Tiếp theo: bot VPS `git pull` + restart để nhận code link ephemeral; test tài khoản thật; DPA/SCC ipapi.is; rà EN/DE

## 2026-11-12 — Verify web: link tạm thời + chính sách pháp lý đầy đủ

- ✅ Xong: bấm nút → ephemeral reply kèm link `/verify` ngay trong kênh, DM gửi nền (đóng DM không còn ngõ cụt); bỏ `globalIpHash`, cache ipapi.is theo hash guild; chính sách riêng tư 15 mục VI/EN/DE, điều khoản nghĩa vụ chủ server, trang xoá dữ liệu; panel admin nhắc trước khi bật
- 📁 File đụng: `bot/src/{verifyWeb.js,handlers/interactionVerify.js,handlers/hidden.js}`, `convex/{verify,verifyActions,verifyCrypto,schema}.ts`, `src/{lib/legalContent.ts,pages/VerifyPage.tsx,components/dashboard/VerifyPanel.tsx,lib/i18n.en.ts,lib/i18n.de.ts}`, `docs/{verify-ip-architecture,decision-log}.md`, 4 suite verify
- 🧪 Kiểm chứng: 90/90 CJS · 34/34 TS · typecheck/lint/format sạch · i18n/repo-map/contract/settings-signal/bot-payload/ai-status OK (dùng `/home/wio/.local/node/bin` vì PATH không có node)
- ▶️ Tiếp theo: đặt `IP_HASH_SECRET` + `IPINTEL_API_KEY`, chạy curl self-test XFF trên edge, DPA ipapi.is; rồi mới bật `verifyWebEnabled`

## 2026-11-11 (3) — Tách rate-limit verify khỏi `/geo_lang`

- ✅ Xong: `allowVerifyRequest` có Map + trần riêng (10/phút/IP, 300/phút toàn cục); `/verify/complete` không còn tiêu lượt của `/geo_lang`
- 🔍 Vì sao: flood geo công khai 300 lượt/phút (~15 IP) từng làm mọi người thật nhận 429 khi xác minh; test khoá cả hai chiều độc lập
- 🔎 Ghi nhận: `ctx.meta.getRequestMetadata().ip` trên backend local cũng lấy từ XFF client gửi → đổi API không vá giả mạo; edge production phải kiểm bằng request thật
- 🧪 Kiểm chứng: 90/90 CJS · 34/34 TS · tsc/lint/format/repo-map sạch (dùng PATH node chuẩn, không để Bun shim chạy suite)
- ▶️ Tiếp theo: xác nhận edge `*.convex.site` ghi đè XFF; đặt `IP_HASH_SECRET` + `IPINTEL_API_KEY` rồi mới bật `verifyWebEnabled`

## 2026-11-11 (2) — Vá luồng cấp role verify web

- ✅ Xong: trang chỉ báo "đã cấp quyền" khi bot ghi `grantAppliedAt` thật (`grantState` pending/applied/failed); `botFinishGrant` retry 5 lượt rồi `grantFailedAt`; lỗi Discord không bị nuốt
- ✅ Deny không còn mặc định kick (human_check_failed/CGNAT/IP-ban deny-only); thành viên đóng DM được mention + nút `verify_web_start` trong kênh verify, không lộ token
- 📁 File đụng: `convex/verify.ts`, `convex/schema.ts`, `bot/src/verifyWeb.js`, `bot/src/handlers/joinGate.js`, `src/pages/VerifyPage.tsx`
- 🧪 Kiểm chứng: 90/90 CJS · 34/34 TS · tsc/lint/format sạch · coverage 95,72% · joinGate 95,56% · PR #104 merge (`21e69d1`)
- ▶️ Tiếp theo: đặt `IP_HASH_SECRET` + `IPINTEL_API_KEY` (Convex) và `DASHBOARD_URL` (bot VPS) rồi mới bật `verifyWebEnabled`

## 2026-11-10 (14) — Vault thành bộ não thứ hai: bản đồ trí nhớ + onboarding agent

- 🧠 **Vault mở rộng** (`second-brain/`, gitignore): `so-do-tri-nho.md` + `.canvas`
  (22 node/26 edge) làm hub thấy toàn mạng note; `cho-agent/00-bat-dau.md` +
  `playbook-ghi-nho.md` cho agent lạ; `kiem-tra-vault.md` là bài kiểm định kỳ.
- 🧪 **Kiểm chứng**: 21 note · 0 link chết · 0 note mồ côi (BFS từ `00-index`);
  canvas `JSON.parse` OK; MCP Obsidian chạy thật `vault_list`/`vault_read`/
  `search_query`/`vault_get_document_map`/`vault_write`→`vault_read`→`vault_delete`.
- 🔧 **Sửa theo audit**: nối 6 note mới vào `00-index` + `so-do-he-thong` §3;
  xoá rác `.mcp-smoke-test.md`; playbook hết chép 35,9% template; 3 note cũ hết
  trạng thái lệch (phiên `đang làm`, `phạm-vi` còn `protogon/`, hash `main` cũ).
- 🧩 **Skill** `.opencode/skills/second-brain`: thêm bước đọc `so-do-tri-nho` +
  đường onboarding cho Claude Code/Cursor/Codex.
- ▶️ Tiếp theo: cài thử 1 client MCP ngoài OpenCode; dùng vault 2–3 phiên rồi
  cắt nếu không ai đọc; bảng "3 tầng ghi nhớ" còn 3 bản.

## 2026-11-10 (13) — Ẩn bán Premium + tắt giới hạn theo gói

- ✅ Xong: 2 công tắc `SALES_ENABLED`/`PLAN_LIMITS_ENABLED` trong `convex/plans.ts` (đều `false`); server chặn đơn Premium MỚI ở `createTransferIntent` + `startPayment`, mọi server dùng trần cao nhất; web xoá `PremiumPage`/`PlanCard`, `/premium` redirect 301 về `/`, bỏ khỏi nav/sitemap/llms, sửa Điều khoản 3 ngôn ngữ
- 📁 File đụng: `convex/{plans,payments,paymentsAction}.ts`, `src/{App.tsx,pages/DonatePage.tsx,lib/*}`, `public/*`, `vercel.json`, `Dockerfile.web`, `scripts/test-{plans-gating,payments,backup-convex}.ts`, `scripts/test-web-{contracts,ux-upgrades}.*`, docs
- 🧪 Kiểm chứng: test-plans-gating 22/22 · test-payments 120/120 · test-backup-convex 134/134 · (đang chạy bộ đầy đủ + lint/typecheck)
- ▶️ Tiếp theo: PR + merge khi CI xanh; bật lại bán = đổi 2 cờ thành `true`

## 2026-11-10 (12) — Skill vault + MCP Obsidian cho 5 agent

- ✅ **Vault**: dời `second-brain/` vào working tree (Obsidian mở repo làm vault); `.obsidian/` + `second-brain/` bị gitignore — anchor `/second-brain/` ở root để không chặn nhầm `.opencode/skills/second-brain/`.
- 🔌 **MCP**: dùng MCP dựng sẵn của plugin `obsidian-local-rest-api` 5.5.2 — HTTP loopback `127.0.0.1:27123/mcp/`, HTTPS 27124, key ở `~/.secrets/obsidian-api-key`. OpenCode global dùng `{file:...}` → `obsidian connected`; đã gọi thật `vault_list` + `vault_read`.
- 🧩 **Agent khác**: thêm `.mcp.json` (Claude Code), `.cursor/mcp.json`, `.vscode/mcp.json`, `docs/obsidian-mcp.md` (kèm Codex + bảo mật + sự cố). Claude/Cursor/VS Code/Codex chưa cài trên máy → **chưa chạy thật**.
- 🧪 **Kiểm chứng**: `opencode mcp list` connected; MCP `vault_list`/`vault_read` trả dữ liệu thật; prettier + JSON parse OK.
- ▶️ Tiếp theo: PR #97 chờ CI; cài thử 1 client ngoài OpenCode; bulk-archive thread cũ nếu người dùng muốn.

## 2026-11-10 (11) — Vá fallback tick: ticket không còn đứng im khi batch lỗi

- 🐛 **Lỗi**: nhánh fallback của `runTickOnceInner` (`bot/src/tick.js`) chỉ chạy hidden/verify/backup/báo cáo — **bỏ sót `jobs.ticketPanels` và `jobs.tickets`**. Khi `bot_tick:getPendingJobs` lỗi (deploy lệch, quá tải), bot tạm bỏ batch 10 phút mỗi lần ⇒ panel mở ticket không được dán, ticket không auto-close/closeChannel/purge, và **không có log nào** báo ticket đang đứng.
- ✅ **Sửa**: tách logic chọn job ticket trong `convex/bot_tick.ts` thành `buildTicketJobs(ctx, guilds, nowMs)` dùng CHUNG cho batch và query mới `bot_tick:getTicketJobs`; thêm `guilds:getTicketSendPanelGuilds` (cùng khuôn `getVerifySendPanelGuilds`, cả hai đều `requireBotKeyStrict`). Bot fallback gọi 2 query này qua `processOpenPanelItems`/`processTicketJobs`.
- 🧪 **Test**: `test-tick.cjs` mock 2 handler + assert CẢ batch lẫn fallback chạm ticket (53 PASS); `test-tickets-convex.ts` seed 6 ticket phủ đủ 4 nhánh autoClose(idle/budget)/closeChannel/purge + guild tắt ticket + thiếu botKey (179 PASS).
- 🧪 **Kiểm chứng**: 89/89 CJS · 31/31 TS · typecheck · lint · format:check · 9 cổng tĩnh (convex-contract **104 call / 501 export**) — xanh.
- ▶️ Tiếp theo: `revenueStats` `take(1000)`; `eslint` cho `scripts/**/*.ts`.

## 2026-11-10 (10) — Dọn code rác đợt 5/5: scripts + test + config + docs

- ✅ **10 agent audit `scripts/`, test harness, config, docs** → xoá `scripts/build-host-zip.py` (0 caller, superseded bởi `bot/scripts/pack-host.js`, mà bản cũ còn nhúng `.env` + `node_modules` vào zip); `pack-host.js` thêm loại trừ `.bot-key` + `data/` (trước đó zip mang theo botKey thật); xoá `src/shaders/threeui.css` (1.775 dòng / 40KB, 0 importer); bỏ `@radix-ui/react-switch`, `test:bot`, `start:gc`, `deploy:commands`, `allowImportingTsExtensions`, `postcss.config.js` khỏi tsconfig, 4 rule CSS chết.
- 🛡️ **Cổng bảo vệ yếu đã vá**: guardrails coi `process.env` là đọc file secret (chặn cả `grep` hợp lệ — tái hiện ngay trong phiên này) → chỉ khớp đường dẫn `.env`; cổng deploy còn nhận `bun tsc -b --noemit` (bỏ sót `convex/`) → chỉ nhận `bun run typecheck`; `isFullVerifyRun` không nhận dạng được đúng lệnh gộp trong `verification-loop` (`tail`/`echo`/`2>&1`) → bỏ qua segment lọc output; `run-all-tests` thêm deadline cứng 5s sau kill (chống treo CI), hợp đồng suite fail-closed khi regex không khớp, validate `EXCLUSIVE`/`SLOW_FIRST`; `check-convex-contract` bỏ comment trước khi quét export (**509 → 498 export thật** — 11 `export` nằm trong comment từng được tính); `check-ext-app` thiếu `CONVEX_URL` → exit 1 thay vì xanh im lặng; `smoke:vps` assert AI thật + thêm `KIRA_API_KEY`.
- 🐛 **Test xanh giả đã sửa**: `test-backup-pipeline` mock trả sai shape (`lastChecksum` thay vì `{backupSnapshotChecksum}`) nên nhánh "server không đổi → bỏ qua" **chưa từng chạy** — nay 169 PASS thật; `test-payments` mock `order("desc")` là no-op nên assert "mới nhất lên đầu" luôn đúng; `test-resource-guard` so `fired === firedBefore` trên boolean + `check(..., true)`; `test-antinuke-state` không seed guild chết cho `appMsgSamples`; `test-property` cộng PASS vô điều kiện sau vòng lặp; `test-resilience` tautology; `test-sweeper` chỉ kiểm `typeof unref` → `hasRef() === false`; `test-guild-sync` chỉ kiểm version là string; `test-rate-guard` chỉ kiểm "có bị chặn" → đúng mốc 31; `test-guild-config-portability`/`test-team-admins` tautology; self-test `check-cron-boundary`/`check-timer-allowlist` dùng `>=` nên case "nguồn sạch" không bao giờ đỏ.
- 📄 **Docs hết mâu thuẫn**: `AGENTS.md` nói "Convex không deploy tay" trong khi bảng 🟢 cho agent deploy → gộp thành một câu; 2 bullet `check-i18n`/`check-settings-signal` bị dính dòng trước → tách; `repo-map` bỏ `backupJobs.js`, sửa `botKinds`→`listKinds`, sweeper 5→4 module, `audit.ts` thành stub; README sửa `bot-writes:*`→`bot_writes:*` (auth là botKey, không phải deploy key) + `npm install`→`bun install`; `cron-migration` 3→2 vòng, bỏ dòng `voiceIpMap`; 2 tài liệu VPS sửa "pm2 restart thuộc 🟡" → restart CHỈ qua `/deploy`; `bot/README` hết claim "zip gồm cả .env / ~20 KB".
- 🧪 Kiểm chứng: **89/89 CJS** (137,5s) · **31/31 TS** (4,1s) · typecheck · lint · format:check · 10 cổng tĩnh (kèm `--self-test`) sạch. Diff ~**+180 / −2.500** (gồm 1.775 dòng CSS + 89 dòng Python bị xoá).
- ▶️ Tiếp theo: PR `refactor/dead-code-scripts`; đóng chiến dịch 50 subagent (5 đợt, PR #91–#95).

## 2026-11-10 (9) — Dọn code rác đợt 4/5: web

- ✅ **10 agent audit `src/`** → bỏ **prop/export chết** đã grep 0 consumer: `PanelErrorBoundary.resetKey` (+`componentDidUpdate`), `SectionBoundary.fallback`, `CommandPalette.open` (+effect reset + `listRef`), `CountUp.durationMs`, `UpdateWindow.showRefresh`, `Button.loading` (+`Loader2`, `aria-busy`), variant `destructive`, size `icon-lg`, `CardFooter`, `DialogTrigger`/`DialogClose`, `SelectGroup`/`SelectLabel`, `PERM_MANAGE_GUILD`/`hasPermission`, `RISK_PREFIX_RE`, `HEAT_DEFAULTS.max`, `SERVER_THEMES.swatch2`, `dateLocale`, `BackendPing.lastOkAt`, `MonitorIncident`, `DUR`, `dismissOverlayElement`, `HaimiyaChat` re-export `HaimiyaAvatar` + param `withImages`.
- 🐛 **Bug thật**: `GuildIncidents` khai `invert?: boolean` cho 4 dòng so sánh nhưng không dòng nào set/đọc → xoá; `PremiumPage` render `payError` **hai lần** (banner đầu trang + banner trong form) và hằng `TRANSFER_PHONE = ""` luôn rỗng; `VerifyPanel` cho gõ 2000 ký tự trong khi server cắt 1000; `Monitor` chart ép `min = Math.min(...samples, 0)` nên trục luôn bắt đầu 0 kể cả khi mọi mẫu cao; `Admin` mount `announcements.publicFeed` cho cả khách không phải admin (dữ liệu không bao giờ render); `StatsPage` giữ subscription `plans.guildPlan` + bảng heat khi tab ẩn.
- 📁 Gom/nhỏ: `SettingsPanel` một mảng `WEBHOOK_EVENT_TYPES` thay literal lặp; `HaimiyaChat` dùng `MAX_IMAGES` thay 4 literal `3`; `CommandPalette` bỏ `useRef`/`useEffect` không còn dùng.
- ⏭️ **Bỏ qua có chủ đích** (rủi ro trung bình, ghi nợ): `BackupPanel` gom `useJobWatch` (~180 dòng), `AdminCard` 16 shell, tách `PagesPanel` khỏi `SiteNav`, i18n key trùng, `plans.catalog()` trả giá/rank, `useGuildPlan`/`useSessionMe`, `formatDateTime` 6 bản.
- 🧪 Kiểm chứng: **89/89 CJS** (151,2s) · **31/31 TS** (5,7s) · typecheck · lint · format:check · 10 cổng tĩnh sạch. Diff **+54 / −172** (31 file).
- ▶️ Tiếp theo: PR `refactor/dead-code-web`; đợt 5/5 — `scripts/` + test + config/docs.

## 2026-11-10 (8) — Dọn code rác đợt 3/5: convex

- ✅ **10 agent audit `convex/`** → xoá **24 export không caller**: cả `audit.ts` (record/getLog/getGuildAnalytics/getBackupAnalytics — 180 dòng, 0 ref), 3 action AI trùng (`classifyViolation`/`analyzeRaid`/`analyzeExternalApp` — bot dùng `bot/src/ai.js`), `botUnclaimTicket`, `guilds:botHeartbeat`, `backup:botGetDueAuto`, `threatIntel:sampleStats`, `relaySignatures`, `payments:{getPaymentForReturn,history}`, `sessionHardening:newSessionInternal`, `requireBotKey` (cửa hậu back-compat), `channelLocks:listChannelLocks`, `ticketKinds:botKinds`, `KEY_PREFIX`.
- 🐛 **Bug thật**: `exportGuildCsv` ghi **cap+1 dòng** (lấy thêm 1 dòng chỉ để biết còn nữa nhưng không cắt trước khi ghép CSV) và cột "Ghi chú" luôn rỗng; `analytics.stats` đọc `take(5000)` trong khi trần thật ~450; `getResearchHistory` có nhánh `isOwner` không bao giờ sai; `botBootstrapAction` so `computeBotKey(botKey) !== seed` sau khi gán `seed = computeBotKey(botKey)`.
- 📁 Gom trùng: `cleanKeywords`/`cleanChannels` (autoreplies), `findDefaultWebhook` (3 bản), `jobOf()` cho 4 literal job ticket trong `bot_tick`, `clipField` trong `ticketKinds`, `ensureBotStatus` chưa gom (nợ); `guildStats.StatEvent.punish` + `incidents.reason` là field ghi-không-đọc → xoá.
- 🧪 Kiểm chứng: **89/89 CJS** (143,1s) · **31/31 TS** (5,2s) · typecheck · lint · format:check · 10 cổng tĩnh sạch (convex-contract **509 export**, −24). Test cập nhật: bỏ case `botKinds`/`listChannelLocks`/classifyViolation, nới check `relaySignatures`; CSV chưa có suite riêng → ghi nợ test.
- ▶️ Tiếp theo: PR `refactor/dead-code-convex`; đợt 4/5 — `src/` web (bundle + hook trùng + panel chết).

## 2026-11-11 — Xác minh web kiểu Double Counter (IP/VPN/alt/ban)

- ✅ Xong: phương thức verify thứ ba `web` — trang `/verify/:token` thu fingerprint canvas/WebGL + cookie first-party, kiểm tra người thật vô hình (honeypot, dwell ≥1,5s, `navigator.webdriver`); `POST /verify/complete` đọc IP từ `x-forwarded-for` (KHÔNG bao giờ từ body), CORS allowlist, rate-limit dùng chung `geoGuard`; `verifyPolicy.ts` quyết định IP ban → ban evasion → VPN → link mềm → allow; HMAC tách miền guild/global (không lưu IP thô); ban IP 1..90 ngày (mặc định 7); bot thi hành grant có fencing + đồng bộ `guildBans`; dashboard `VerifyWebCard`; mục 10 chính sách riêng tư VI/EN/DE.
- 🐛 Bug thật khi tự review: `guilds.getGuild`/`getBotConfig` thiếu field mới → bot không thấy `verifyWebEnabled`; `runDailyMaintenance` gọi `client.guilds.cache.values()` làm sập tick trên harness không có `.values()`; bot gọi `verify:botSyncGuildBan` trong khi function nằm ở `verifyBans:*` (hợp đồng bot⇄Convex bắt được); i18n trùng key `Lỗi` (tsc TS1117); `VerifyPage` thiếu `<main tabIndex={-1}>` (skip link).
- 📁 File đụng: `convex/{verify,verifyPolicy,verifyCrypto,verifyActions,verifyBans,http,schema,bot_tick,guilds,altDetection}.ts` + `guilds/updateSettings.ts`, `bot/src/{verifyWeb,tick}.js` + 4 handler, `src/pages/VerifyPage.tsx`, `src/components/dashboard/{VerifyWebCard,VerifyPanel,AltDetectionPanel}.tsx`, `src/lib/{types,routes,seo,legalContent,i18n.en,i18n.de}`, `docs/{verify-ip-architecture,repo-map}.md`, `AGENTS.md`, `Dockerfile.web`, `vercel.json`, `public/robots.txt`, 4 suite mới.
- 🧪 Kiểm chứng: CJS **90/90** (142,6s) · TS **34/34** (5,2s) · coverage 95,73% dòng / 98,75% hàm / 81,02% nhánh + `coverage:floor` đạt · tsc/lint/format sạch · 10 cổng tĩnh xanh · PR #102 merge rebase (`b90f6c7`).
- ▶️ Tiếp theo: đặt `IP_HASH_SECRET` + `IPINTEL_API_KEY` trong Convex env, `DASHBOARD_URL` trong env bot VPS, rồi mới bật `verifyWebEnabled` trên server thật.

## 2026-11-10 (7) — Dọn code rác đợt 2/5: handlers + commands

- ✅ **10 agent audit `handlers/**` + `commands/**`** → xoá nhánh `ticket_unclaim` (không builder nào phát customId; legacy button rơi về "ticket không còn"), 12 key `TICKET_TEXT` không đọc ×3 ngôn ngữ + `TICKET_KINDS`/`ticketKind`, `errHierarchy` khỏi `renderError`; gom **`enforceAltGate()`** vào `altDetection.js` thay 3 bản chép ở join/verify/captcha (~120→35 dòng); gom `buildHeatEmbed()` (prefix từng bỏ clamp), `closedEmbed()`, `parsePairs()`, `collectGuildMeta()`, `resolveDmGuild()`.
- 🐛 **Bug thật**: `describeGuildError` nhận mã `30003` (giới hạn **pin**) thành trần kênh → chạm 500 kênh báo "đã đạt giới hạn" sai; đổi sang `30013` + test chặn. Locale DE của `/language` hiện "Tiếng Việt" cho tiếng Đức → "German". Bỏ subcommand `status` bắt buộc của `/heat` (không có nhánh riêng, chỉ làm tốn 1 bước).
- 📁 Sửa thêm: `antinuke/audit.js` bỏ 3 return key chết + gộp fetch executor, `index.js` re-export `IMMEDIATE_BOT_NUKE` (test A4 từng luôn xanh giả), `interactionCmdMod` bỏ wrapper `lockCommand`, `interactionCmdBackup` hoist guard quyền, `prefix.js` bỏ require trùng/ternary vô nghĩa/`user` trùng `author`.
- 🧪 Kiểm chứng: **89/89 CJS** (137,0s) · **31/31 TS** (4,2s) · typecheck · lint · format:check · 10 cổng tĩnh sạch (convex-contract 102 function). Diff **+391 / −645** (35 file). Test cập nhật: mock `enforceAltGate` (3 suite), `30013`, bỏ case unclaim/errHierarchy.
- ▶️ Tiếp theo: PR `refactor/dead-code-handlers`; đợt 3/5 — `convex/` (function không client gọi, field/index chết, `botUnclaimTicket` orphan).

---

## 2026-11-10 (6) — Dọn code rác đợt 1/5: bot core + utils

- ✅ **10 agent audit `bot/src` core/utils** → xoá hẳn 2 module không có caller production: `logId.js` (130 dòng, chỉ test đọc) và `backupJobs.js` (`cloneToServer` không lệnh nào gọi); xoá voice-presence map (ghi mà không đọc) + toàn bộ voice-IP/VPN subsystem trong `altDetection.js` (~200 dòng, kể cả `scanGuildForAlts` sync chặn event loop); gom `withTimeout`/`isTimeoutError`/`sleepBackoff` khỏi `resilience.js`; bỏ ~30 export chết ở heat/caseLog/channelLock/ticketCore/backup*/aiPricing/externalAppGuard/util.
- 📁 Sửa thêm: `joinGate` đọc config MỘT lần (bỏ query thứ hai mỗi join), `hidden` dùng payload batch thay vì query lại mỗi tick, `version.js` mới gom `"v60"` (heartbeat từng ghi `"3.0.0"` khiến dashboard chặn import oan), `convex.js` bỏ `_startedAt`/`_lastHeartbeat`/`action()` chết, `guildSync` chỉ lưu hash, filters bỏ literal trùng.
- 🧪 Kiểm chứng: **89/89 CJS** (137,4s) · **31/31 TS** (4,2s) · typecheck · lint · format:check · repo-map (43 module bot) · timer-allowlist sạch. Diff: **+103 / −1154 dòng**.
- ▶️ Tiếp theo: PR `refactor/dead-code-bot-core`; đợt 2/5 — `handlers/` + `commands/` (antinuke, prefix/slash trùng).

---

## 2026-11-10 (5) — Đợt 5/5 audit 50 subagent: cổng kiểm chứng + bảo trì bot/scripts

- ✅ **10 agent audit `bot/` + `scripts/`** (đợt 5/5, đủ 50/50) → vá lỗi "cổng xanh giả": `test-db-io-balance` `block()` ném lỗi khi thiếu mốc (2 check âm tính từng PASS RỖNG); `test-bot-contracts` cắt theo ranh giới hàm/listener thay comment; `test-backup-pipeline` assert lời gọi `pushBackupToGithub` thật thay comment "Gửi bản ĐÃ NÉN"; 2 suite `check-sync-trust`/`check-research-chain` đổi tên `test-*` để runner thật sự chạy (**87→89 CJS**); gate typecheck đổi `bun tsc -b --noEmit` → `bun run typecheck` (bao cả `convex/`) ở AGENTS/README/commands/docs; `bun tsc` chỉ build 2 project con của root nên lỗi `convex/` từng lọt cổng local.
- 📁 Gom trùng lặp: `scripts/lib/commentScan.cjs` (máy trạng thái `blankComments`) dùng chung 4 cổng tĩnh — `stripComments` regex từng nuốt code sau URL; `filters.js` dùng `MODULE_LABELS` của antinuke; `antinuke/ai.js` gom 3 khối `Promise.race` 6s thành `withAiTimeout()` có `clearTimeout`; `package.json` convex `^1.48.0` → `^1.49.0` khớp `bot/package.json`; README coverage cập nhật 95,6% dòng / 97,7% hàm / 81,1% nhánh (79 file, 76 ≥90%, 17 file 100%).
- 🧪 Kiểm chứng: **89/89 CJS** (147,4s) · **31/31 TS** (6,2s) · `bun run typecheck` sạch · lint · format:check · repo-map · i18n · settings-signal · cron-boundary · timer-allowlist · bot-payload · convex-contract · ai-status · retention-clamp · log-lang · `test:coverage` + `coverage:floor` xanh.
- ▶️ Tiếp theo: PR `refactor/bot-scripts-maintainability`; nợ còn lại ghi ở "Đang dở" (fallback `bot_tick` thiếu ticket jobs, `analytics.stats` subscription, `revenueStats` take 1000, `getJobBacklog` full scan, payload backup lớn).

## 2026-11-10 (4) — Đợt 4/5 audit 50 subagent: độ dễ đọc/bảo trì web

- ✅ **10 agent audit `src/`** (đợt 4/5) → gộp `ModuleNumber` về MỘT bản có kiểm trần (4 bản copy từng trôi, 3 bản cho gõ 999); `Switch` bỏ 7 prop chế độ-trình-diễn không call site nào dùng + 25 dòng CSS chết; `AutoModPanel` hết trùng tên `ModerationPanel`; `prepareInitialLanguage` mặc định 4s→250ms; `clearLegacyDiscordAccess` không ném SecurityError lúc bootstrap; `PremiumPage` khoá `guildPlan` theo server tự chọn (khách 1 server thấy banner gói); `toastConvexError`/`friendlyConvexError` thay 14 chỗ `String(e)`/`.catch(() => {})` từng để envelope Convex production lọt ra UI.
- 📁 File đụng: `src/components/dashboard/{ModuleCard,AntiNukePanel,AutoModPanel,JoinGatePanel,WebhookPanel,AltDetectionPanel,VerifyPanel}.tsx`, `src/components/ui/{switch.tsx,switch.css}`, `src/lib/{toastError.ts,i18n.tsx,discord.ts,i18n.en.ts,i18n.de.ts}`, `src/pages/{Admin,PremiumPage}.tsx`, `scripts/test-web-{contracts.cjs,ux-upgrades.ts}`, docs.
- 🧪 Kiểm chứng: **87/87 CJS** (153,7s) · **31/31 TS** (4,0s) · tsc · lint · format:check · repo-map · i18n (+self-test) · settings-signal · timer-allowlist · convex-contract sạch. Web contracts **474 PASS** (+12 check đợt 4); UX upgrades 246 PASS (sửa 4 check `planAvatarResize` từng luôn xanh vì truyền hàm vào tham số boolean).
- ▶️ Tiếp theo: PR `refactor/web-readability`; đợt 5/5 — độ dễ đọc/bảo trì `bot/` + `scripts/`.

## 2026-11-10 (3) — Đợt 3/5 audit 50 subagent: bundle web

- ✅ **10 agent audit `src/`** (đợt 3/5) → cắt khỏi critical path: bỏ `MotionConfig` khỏi `App.tsx` (chuyển `MotionRoot` xuống 8 trang dùng motion); `HaimiyaChat` nạp lười ở 4 trang + tách `HaimiyaAvatar` khỏi widget; `GuildPage` nạp lười `UnlockPanel`/`CommandPalette`; `switch.tsx` import THẲNG `ModernToggle` → chunk `vendor-three` (115 KB) + `NeuformBatchEffects` (68 KB) biến mất khỏi dist; i18n cap 4s→250ms; router có `errorElement` (lỗi chunk hết bị nuốt); Admin skip query admin-only khi chưa phải admin; StatsPage huỷ subscription heat/today khi tab ẩn; WebP cho cá voi + QR (88→50 KB, 102→35 KB).
- 📁 File đụng: `src/{App,main}.tsx`, `src/components/{MotionRoot,RootErrorBoundary,HaimiyaAvatar,CommandPalette,HaimiyaChat}.tsx`, `src/components/{landing/shared,dashboard/BrandingPanel,dashboard/UnlockPanel}.tsx`, `src/lib/{commandPalette,hiddenUnlock,usePageVisible,useBotStatus,useBotMonitor}.ts`, `src/pages/{Landing,AuthPage,Dashboard,GuildPage,DonatePage,FeaturesPage,FeedbackPage,PremiumPage,Admin,StatsPage}.tsx`, `public/{brand-whale,payment}.webp`, `scripts/{test-web-contracts,_resolve-shaders}.cjs`, `vite.config.ts`.
- 🧪 Kiểm chứng: **87/87 CJS** · **31/31 TS** · typecheck · lint · format:check · build 14,9s: critical path ~176 KB gzip (index 35,5 + vendor-react 102,2 + vendor-icons 15,7 + vendor-convex 22,6), `dist` 2,7 MB, KHÔNG còn chunk three/Neuform; `_resolve-shaders` 30 module/18 HTML/three OK; 10 cổng tĩnh sạch. 11 check hợp đồng mới trong `test-web-contracts.cjs` chặn tái phát.
- ▶️ Tiếp theo: PR `perf/web-bundle`; đợt 4–5/5 — độ dễ đọc/bảo trì web + bot/scripts.

## 2026-11-10 (2) — Đợt 2/5 audit 50 subagent: hiệu năng bot

- ✅ **10 agent audit `bot/src`** (đợt 2/5) → sửa đường nóng: tick chống CHỒNG (restore dài không mở lượt 2); `getConfig` gộp 5 listener/message thành 1 query in-flight (force không join, invalidate cắt in-flight); metrics bỏ label `getConfig:<guildId>` (hết phình series/log); badWords regex cache theo identity mảng; autoReply thoát sớm khi rỗng + cache keyword lowercase; `logDedupe` cap cứng; `flaggedMessages` bỏ `shift()` O(n); altDetection cache ban list 10' + invalidate khi ban; welcomeCard cache ảnh nền có trần 32 MB; backup bỏ stringify/băm lần 2 + giải phóng chuỗi JSON sau parse; antinuke dọn `staleUnlockSwept`.
- 📁 File đụng: `bot/src/{tick,convex,logDedupe,flaggedMessages,backupUtils,backupCapture,backupRestore,altDetection}.js`, `bot/src/handlers/{filters,messageCreate,welcomeCard}.js`, `bot/src/handlers/antinuke/{index,state}.js`, `scripts/test-{tick,convex-client,metrics,util,backup-utils,alt-detection,antinuke-state,welcome-card,web-ux-upgrades}.*`.
- 🧪 Kiểm chứng: **87/87 CJS** (141,6s) · **31/31 TS** (4,1s) · typecheck · lint · format:check · 10 cổng tĩnh sạch. Test mới: tick chồng, getConfig song song, ban cache, cache ảnh nền, logDedupe cap, backup checksum, antinuke sweep.
- ▶️ Tiếp theo: PR đợt 2; đợt 3/5 — bundle web; nợ: `/lock` defer, ticket retention, `analytics.stats` subscription.

## 2026-11-10 — Đợt 1/5 audit 50 subagent: cắt đọc toàn bảng Convex

- ✅ **10 agent audit Convex** (đợt 1/5, tổng 50) → sửa đường nóng: `sessions.me`/`guilds.listMine` tra `manageableGuildIds` qua `by_discordId` (bỏ quét cả bảng); `getGuild` chỉ đọc panels/giveaways/autoReplies khi là chủ bot, giveaway qua index + `take(30)`; `hiddenPasswordIsSet` dùng index `by_hiddenPasswordHash`; `buildHiddenJobs` nhận guild đã đọc sẵn; `botTicketState` lấy ticket mới nhất qua index `(guildId, openerId, createdAt)`; `incidents` tra marks theo `(guildId, key)`; `reports` đưa `from`/`to` vào range index; `payments` dọn pending qua `(userId, status, createdAt)` + entitlement một lượt collect; `raidSamples` trim xác suất + lô.
- 📁 File đụng: `convex/{auth,sessions,guilds,hidden,bot_tick,botAuth,incidents,reports,tickets,payments,plans,schema}.ts`, `convex/bot_writes/{tickets,antinuke}.ts`, `scripts/test-{tickets-convex,plans-gating,bot-config-projections,db-io-balance}.ts`.
- 🧪 Kiểm chứng: **87/87 CJS** (155,4s) · **31/31 TS** (4,3s) · typecheck · lint · format:check · 10 cổng tĩnh sạch. Cổng tĩnh mới trong `test-db-io-balance.ts` khoá đúng hình dạng query (không collect toàn bảng) chống tái phát.
- ▶️ Tiếp theo: PR `perf/convex-read-cost`; đợt 2/5 — 10 agent audit hiệu năng `bot/src`; còn nợ `bot_tick` ticket retention và `analytics.stats` subscription.

## 2026-11-09 (3) — Chặn xoay botKeySeed ngoài luồng khi bot còn sống

- ✅ **Guard**: `botBootstrapAction:requestBotKey` từ chối xoay seed khi `status.seeded && lastHeartbeat < 3 phút` (bot thật còn heartbeat ~60s/lần). Đặt guard **trước** `markBootstrapAttempt` → lượt bị chặn không đốt cooldown 10 phút của lần self-heal hợp lệ kế tiếp. `getBotKeyStatusInternal` trả thêm `lastHeartbeat` (không lộ seed).
- 🧪 **Test**: `scripts/test-bot-bootstrap.ts` (9 case: heartbeat mới/cũ/null, chưa seed, token không phải bot, seed ghi = SHA-256(botKey)). Đã chứng minh **RED → GREEN**: bỏ guard thì 7 PASS/2 FAIL, có guard 9/9.
- 📁 File đụng: `convex/botAuth.ts`, `convex/botBootstrapAction.ts`, `scripts/test-bot-bootstrap.ts`, `AGENTS.md` + `README.md` (29→30 suite TS), `docs/agent-journal.md`.
- 🧪 Kiểm chứng: **30/30 TS** · **87/87 CJS** (158,6s) · tsc · lint · format:check toàn repo · repo-map · convex-contract sạch.
- ▶️ Còn lại: chốt danh tính tác nhân xoay 06/10 bằng log VPS (xem "Đang dở"); bot production cần `bun install` trong `bot/` + restart do Dependabot đổi dependency.

## 2026-11-09 (2) — Dọn Dependabot + chốt quy trình PR + thu hẹp vụ botKeySeed

- ✅ **Dependabot**: merge 12 PR (#53, #1, #9, #67, #8, #68, #70, #71, #72, #73, #75, #76); đóng #2 (nhánh không chung gốc), #14 (@types/node 26 lệch runtime 22), #4/#74 (plugin-react 6 cần Vite 7). Sửa kèm: three `outputColorSpace`, lucide 1.x bỏ brand icon → `BrandIcons` SVG nội bộ, React 19 + react-dom 19, lockfile `v1` khớp Bun 1.3.3 của CI, `ignore` major `@types/node`.
- 🧭 **Quy trình**: chốt **nhánh → PR → merge rebase** (AGENTS.md Pha 5 + điều khoản 2 + guardrail reminder + opencode-vps-guide); cấm push thẳng `main`; rebase nhánh của chính mình thì được.
- 🔎 **botKeySeed 06/10**: xác nhận xoay qua `botBootstrapAction:requestBotKey` (chỉ đường này ghi `lastBootstrapAt`; `setBotSecrets` không ghi) ⇒ caller có DISCORD_TOKEN + Application ID khớp. Bot thật không gọi (out.log không có bootstrap, cache vẫn 05/10). Máy dev này không phải VPS, không SSH/log tháng 10 → chưa chốt danh tính; xem mục "Đang dở" để biết log cần lấy.
- 🛡 **Đề xuất chặn tái diễn**: `requestBotKey` từ chối xoay khi `lastHeartbeat` < 3 phút (bot thật còn sống); self-heal hợp lệ xảy ra khi heartbeat đã cũ vì bị từ chối. Chờ duyệt trước khi sửa Convex production.
- 📁 File đụng: `AGENTS.md`, `.opencode/plugins/guardrails.js`, `docs/opencode-vps-guide.md`, `docs/vps-security-hardening.md`, `docs/agent-journal.md`.
- 🧪 Kiểm chứng: docs-only — `format:check` + lint + CI.
- ▶️ Tiếp theo: chờ duyệt guard heartbeat; lấy log VPS để chốt attribution; VPS cần `bun install` trong `bot/` + `pm2 restart protogon-bot`.

## 2026-11-09 — Vá 4 lỗ hổng sau review: quyền metrics, lockdown mất state, docs lệch, panel lỗi trùng

- ✅ Xong: `status:getMetrics`/`getMetricsHistory` nay đòi `isBotAdminUser` (trước đó user đăng nhập bất kỳ đọc được RAM/chi phí AI) + 10 test quyền; `lockdown.js` ghi `lockPrev` xuống `bot/data/lockdown-state.json` (tmp+rename) → restart giữa lúc khoá vẫn trả đúng quyền, mất state thì GIỮ NGUYÊN overwrite thay vì set null; runner test cô lập state qua `PROTOGON_LOCKDOWN_STATE`; `test-kiira-proxy` lấy cổng động (hết đỏ giả do proxy cũ giữ 8791); bỏ câu lỗi trùng trong PanelErrorBoundary + gate X5; docs 28→29 TS suites, 6→10 CI gates, ~1→~3 phút.
- 📁 File đụng: `convex/status.ts`, `scripts/test-team-admins.ts`, `bot/src/lockdown.js`, `scripts/test-lockdown.cjs`, `scripts/test-audit-layers.cjs`, `scripts/run-all-tests.cjs`, `scripts/test-kiira-proxy.cjs`, `src/components/PanelErrorBoundary.tsx`, `scripts/test-web-contracts.cjs`, `opencode.json`, `README.md`, `AGENTS.md`, `bot/README.md`, `docs/repo-map.md`, `docs/decision-log.md`.
- 🧪 Kiểm chứng: CJS **87/87** (149,1s) · TS **29/29** · coverage 95,64% dòng / 97,79% hàm / 80,97% nhánh, `lockdown.js` 96,76% (sàn 95) · mutation **20/20** · tsc/lint/format sạch · 10 gate tĩnh exit 0.
- ▶️ Tiếp theo: không còn việc dở trong đợt này — chờ push + CI xanh.

## 2026-10-16 — Deploy VPS: pull `1f8afc1` + deploy Convex thủ công

- ✅ Xong: pull `6e065c1`→`1f8afc1` (16 file, **không đụng `bot/`**), lockfile không đổi; cổng 4 lớp xanh 2 lần; `npx convex deploy` thủ công lên prod `accomplished-chipmunk-74` (EXIT=0, thêm 3 index `analyticsRate.by_kind`, `pageViews.by_day`, `pageViews.by_day_path`); `pm2 restart` → bot online pid mới, log `✅ Protogon đã online — 11 server` + 20 slash commands + prewarm 11/11, không lỗi mới.
- 🛠 Sự cố chặn: key Convex không bao giờ tồn tại vì dòng export trong `/root/.bashrc` thiếu nháy quanh `|` (bash hiểu thành pipe → subshell mất biến + "command not found" mỗi lần mở shell). User sửa lại bằng `printf "export CONVEX_DEPLOY_KEY='%s'\n"` → probe `DEPLOY_KEY_OK`.
- 📁 File đụng: `docs/agent-journal.md` (ngoài repo: `/root/.bashrc` — user tự sửa).
- 🧪 Kiểm chứng: `87/87` · `29/29 TS` · tsc/lint/format sạch (2 lần) · deploy EXIT=0 · pm2 online ↺1 không tăng · error.log không có dòng mới sau restart.
- ▶️ Tiếp theo: CI đỏ từ 12/10 — run #409 (đúng `1f8afc1`): test ✗ (exit 1, 2m55s), deploy 0s; xanh cuối #404 (11/10). Nghi cổng chỉ có trên CI (`test:coverage` / `coverage:floor` / `test:mutation`); web prod cần build Dokploy mới thấy analytics/feedback.

## 2026-10-11 — Làm chắc rollback anti-nuke từ snapshot VPS

- ✅ Xong: ghim snapshot tại lúc phát hiện; bỏ qua overwrite không an toàn; log rõ partial/skipped.
- ✅ Không tự full-restore qua Convex hoặc retry blind có nguy cơ tạo trùng.
- 📁 File đụng: `bot/src/handlers/antinuke/nukeRollback.js`, test, decision log.
- 🧪 Kiểm chứng: CJS **87/87** · TS **28/28** · tsc/lint/format + focused **66/66**, budget **40/40**.
- 🔎 Scan độ trễ anti-nuke (mô phỏng code thật, REST 250ms): raid chậm ~2.5–3.5s bị ban, bot thù địch ~0.6s; burst 30ms/action gây hỏng trước khi ban — S4: audit-lookup trễ > fetch thì attribution hỏng vĩnh viễn (không retry) → đề xuất retry 1 lần như path kick.
- ▶️ Tiếp theo: giữ pending điều tra botKeySeed bên dưới; chờ yêu cầu (có thể làm tiếp retry attribution).

> Agent ghi vào đây qua skill **progress-journal**. Entry mới nhất trên cùng,
> tối đa ~30 entry. Mục "Đang dở" là danh sách việc chưa xong — đọc đầu tiên
> mỗi phiên.

## 14/10/2026 — Analytics tự host + siết chống bot + cửa DevTools

- 🎯 **Yêu cầu**: "làm như bạn đề xuất" (audit gap lộ 2 mục thiếu thật: không có analytics, chống bot mới ở mức honeypot) + "tăng bảo mật cho web khi hacker bật DevTools soi code".
- 🧭 **`convex/analytics.ts` (mới)**: `pageView` là endpoint CÔNG KHAI (không token) nên mọi thứ nguy hiểm bị chặn Ở SERVER: whitelist ký tự ASCII, chặn thẳng `/dashboard` + `/admin` (đường dẫn chứa ID server không bao giờ được đếm), trần đốt 120 lượt/phút qua MỘT dòng khoá `analyticsRate` (Convex serialize theo document — không mất lượt), trần lưu trữ 90 ngày + dọn theo xác suất 1/20 lô 50 (cùng khuôn trimFeedback). `stats` chỉ `requireBotAdmin`. Ghi theo NGÀY (ngày, path, count) — ~1.350 dòng tối đa, không bao giờ phình; KHÔNG IP/cookie/user-agent. Vì sao không GA/Plausible: giữ CSP `script-src 'self'` kín, không dữ liệu khách ra bên thứ ba, không cần consent banner.
- 🧭 **`src/lib/trackPageView.ts` (mới) + `App.tsx`**: whitelist lấy từ `routes.ts` (nguồn duy nhất của bảng tuyến đường — thêm trang công khai mới là tự được đếm), dedupe 30 phút/trang theo phiên (F5 không bơm số), `navigator.webdriver` bỏ qua (CI/e2e không tự bơm số liệu mình), lỗi nuốt im lặng trong promise (cùng lý do chốt ở UpdateNotice 10/10 — backend chưa deploy function không được làm trắng trang). Mount `<PageViewTracker/>` NGOÀI Suspense, tách khỏi RouteMetadataSync.
- 🧭 **Admin**: thẻ **Lưu lượng truy cập** (tổng 7/30 ngày + top 10 đường dẫn kèm thanh bar) — query SKIP khi không phải Admin, câu chữ nói rõ "không cookie, không dữ liệu cá nhân".
- 🧭 **Siết chống bot feedback**: honeypot ĐÃ có từ trước; thêm **time-trap** (`MIN_FILL_MS=1500`, client gửi `elapsedMs` từ lúc form hiện) — im lặng như honeypot, thiếu `elapsedMs` (client cũ/curl) thì bỏ qua. Ghi chú TRUNG THỰC trong code: đây là lưới bắt bot vụng, KHÔNG phải CAPTCHA thật — CAPTCHA thật (Turnstile, miễn phí, không cookie) cần keys của chủ dự án + CSP mở `challenges.cloudflare.com` (đã research đủ endpoint/CSP, chờ quyết định).
- 🧭 **Cửa DevTools**: không obfuscate/không chặn F12 (rào giả) — thay bằng cổng KIỂM ĐƯỢC: quét literal giống secret trên toàn `src/` + `index.html` + `public/` (sk-…, ghp_…, AKIA…, xox…, gán BOT_TOKEN/…), chốt `vite.config` không bật sourcemap production, và các gate tracker/analytics. Bằng chứng là cổng test, không phải lời hứa.
- 🧪 **Kiểm chứng**: `bun tsc -b --noEmit` · lint · `format:check` · repo-map (50 convex khớp) · i18n 0 FAIL (2338 EN = 2338 DE) + self-test · settings-signal self-test · codegen `bunx convex codegen --typecheck try` exit 0 idempotent · **87/87 CJS** (sandbox 2 lõi quá 180s → chia 28+29+28 symlink batch + kiira-proxy 1 + browser 1) · **29/29 TS** (gồm `test-analytics` mới — 29 assertion) · browser suite **22/22, console errors []** (chạy lại vì App.tsx đổi) · web-contracts **425 → 439 PASS** (+14 gate: 2 secret-scan, sourcemap, 4 tracker, 4 analytics, 1 feedback, 2 chống false-positive).
- 🌍 **i18n**: +7 key EN/DE (thẻ lưu lượng). Số suite TS 28→29 trong `AGENTS.md` + repo-map (25→29 — bản cũ đã lệch sẵn).
- 📁 **File đụng**: `convex/analytics.ts` (mới) · `convex/schema.ts` · `convex/_generated/api.d.ts` (codegen) · `convex/feedback.ts` · `src/lib/trackPageView.ts` (mới) · `src/App.tsx` · `src/pages/Admin.tsx` · `src/pages/FeedbackPage.tsx` · `src/lib/i18n.{en,de}.ts` · `scripts/test-analytics.ts` (mới) · `scripts/test-feedback.ts` · `scripts/test-web-contracts.cjs` · `docs/repo-map.md` · `AGENTS.md`.
- ▶️ **Tiếp theo**: push → CI deploy Convex (`pageViews`/`analyticsRate` + 2 function lên production); kiểm tay sau deploy: mở vài trang công khai → thẻ Lưu lượng trong Admin có số, gửi thử /feedback. Lưu ý: sau deploy, mỗi lượt chạy browser suite/CI có thể đếm vài lượt thật vào production (navigator.webdriver có thể false trong CDP) — nhỏ, chấp nhận; muốn sạch tuyệt đối thì chặn thêm theo hostname.

## 11/10/2026 (3) — Sửa "plugin failed": port 2 plugin OpenCode sang API V2

- 🎯 **Yêu cầu**: "fix plugin failed" + "update opencode".
- 🔍 **Gốc rễ**: log OpenCode — cả 2 plugin báo `PluginModule.LoadError: Plugin must export a default definition with an id and an effect or setup function (Missing key ["default"])` → bản V2 không còn nạp plugin kiểu V1 (export hàm trả object hook) → guardrail chặn đọc secret/restart bot + hộp lịch sử `/history` chết IM LẶNG từ lúc upgrade.
- 🧭 **Sửa**: port sang `export default { id, setup(ctx) }` — guardrails dùng `ctx.tool.hook("execute.before"/"execute.after")` + `ctx.session.hook("compaction")` (bản V2 của `experimental.session.compacting`); session-history dùng `ctx.event.subscribe()` với `session.created`/`session.idle`/`session.execution.failed` (V2 bỏ `session.error`). KHÔNG import `@opencode/plugin` — plugin local không resolve được gói đó (đã thử thật). Guardrail khớp CẢ `shell` lẫn `bash` vì V2 đổi tên tool; `execute.after` chỉ mở cổng deploy khi `status=completed` (bản V1 fail-open: lệnh thoát mã khác 0 vẫn mở cổng).
- 🧪 **Kiểm chứng**: `opencode plugin list` hiện 2 ID thật (trước là `-`) + hộp lịch sử tự ghi dòng mới trở lại; `test-deploy-gate` 28/0 · `test-agent-history` 24/0 (nạp plugin THẬT với ctx giả + HOME tạm, đối chiếu hộp JSONL thật) · `bun run test` **87/87** · tsc · lint · format:check · `check-repo-map` OK. OpenCode nâng 2.0.24 → 2.0.26.
- 📁 **File đụng**: `.opencode/plugins/guardrails.js` · `.opencode/plugins/session-history.js` · `scripts/test-deploy-gate.cjs` · `scripts/test-agent-history.cjs` · `docs/decision-log.md`
- ▶️ **Tiếp theo**: không có — 2 plugin đã sống lại trong server đang chạy.

## 11/10/2026 (2) — Audit Admin panel: 2 bug thật (i18n nội dung admin + nút xác nhận đơn)

- 🎯 **Yêu cầu**: "kiểm tra lại toàn bộ tính năng, chức năng trong vùng admin panel xem có bug, lỗi nào không rồi fix và verify đầy đủ + commit + push".
- 🔍 **Audit**: đọc hết 2.219 dòng `Admin.tsx` (10 thẻ + 3 form) + `UpdateWindow`/`UserTags`/`announcements.ts`, đối chiếu backend: `setTeamAdmins` validate snowflake/dedup/max + lọc owner, `grantPlan`/`confirmTransfer`/`announcements.*` đều `requireBotAdmin` + clamp server-side, `save` trim + chặn trống — phần lớn nghi vấn client đều đã có server làm chốt cuối → **2 bug thật**.
- 🧭 **Bug 1 — nội dung admin bị tra từ điển i18n**: `{translate(n.title)}` (danh sách bài trong Admin) + `{translate(notice.title)}` (thanh UpdateNotice) — tiêu đề bài do admin VIẾT là nội dung người dùng; `translate()` tra key→bản dịch nên tiêu đề tình cờ trùng một khoá UI ("Lưu", "Đang bật") là khách EN/DE thấy "Save"/"On" thay chữ admin muốn nói. Body chưa từng qua translate = chứng cứ vô tình, không phải chủ đích. Sửa: hiển thị **nguyên văn** cả hai chỗ; ghi chú `i18n-ok` phải nằm TRONG biểu thức `{n.title /* i18n-ok: … */}` vì rule 3d của `check-i18n` kiểm theo DÒNG còn prettier luôn tách JSX-comment sang dòng riêng.
- 🧭 **Bug 2 — nút xác nhận đơn khoá cả bảng**: `TransferOrdersCard` chú thích cam kết "mỗi dòng có nút bận riêng, không khoá cả bảng" nhưng code `disabled={confirming !== null}` tắt mọi nút khi một đơn đang xác nhận → sửa per-row `confirming !== null && confirming !== o.appTransId` (server xử lý từng `appTransId` độc lập; nút dòng đang xác nhận vẫn khoá chống bấm nhây).
- 🧪 **Gate chặn tái diễn**: section X4 mới trong `test-web-contracts` — 2 check tĩnh: tiêu đề không được qua `translate()` ở cả 2 file, và nút xác nhận phải per-row → **425 PASS/0** (423+2).
- 🧪 **Kiểm chứng**: `tsc` · lint · `format:check` · web-contracts 425/0 · bot-contracts 17/0 · i18n 48/0 + `check-i18n` 0 thiếu · security-hardening 68/0 · web-ux-upgrades 242/0 · browser suite **22/22 console errors []** (UpdateNotice đổi code → chạy lại Chromium thật).
- ⚠️ **Ghi chú công cụ**: Vly `str_replace`/`read_files` báo sai "file does not exist" (read được, ghi không) → chuyển sang python patch từng chuỗi với assert đúng 1 occurrence — không một thay đổi nào lọt ngoài dự kiến.
- 📁 **File đụng**: `src/pages/Admin.tsx` · `src/components/UpdateNotice.tsx` · `scripts/test-web-contracts.cjs`
- ▶️ **Tiếp theo**: không có — chờ yêu cầu mới.

## 11/10/2026 — Cân bằng bố cục Cửa sổ Admin (hết "chỗ trống chỗ dày")

- 🎯 **Yêu cầu**: "cấu trúc lại bố cục admin panel — nhìn bố cục không sắp xếp hợp lý, chỗ trống chỗ dày" (kèm ảnh: cột trái trống cả nghìn px, cột phải xếp dày đặc thẻ).
- 🔍 **Gốc rễ**: `Admin.tsx` dùng `lg:grid-cols-[1fr_20rem]` — cột trái (1fr) chỉ có MỘT thẻ "Nhật ký sự cố" (~150px), cột phải (20rem) là `space-y-4` xếp xấp xỉ 14 thẻ (cập nhật khung giờ, self-diagnose, host health, job backlog, AI health, metrics, threat intel, team, chuyển khoản, doanh thu, cấp gói, thông báo, seed, riêng tư) → trái trống, phải dày đúng như ảnh.
- 🧭 **Bố cục mới**: (1) nhật ký sự cố full-width (log cần bề ngang) + `max-h-72 overflow-y-auto` để bùng sự cố không đẩy lệch trang; (2) toàn bộ ~14 thẻ còn lại vào masonry `columns-1 lg:columns-2 xl:columns-3` — CSS columns tự CÂN chiều cao theo nội dung thật, `[&>*]:break-inside-avoid` chặn thẻ bị cắt giữa cột, `[&>*]:mb-4` thay `space-y` (space-y không áp cho column children); giữ `min-w-0` chống tràn ngang do ID mono/log dài. Thuần layout — không đổi component/API/chuỗi i18n.
- 🧪 **Kiểm chứng**: `tsc -b --noEmit` · lint · `format:check` · web-contracts **423 PASS/0** · bot-contracts 17/0 · i18n suite 48/0 + `check-i18n` 0 thiếu · security-hardening 68/0 · web-ux-upgrades 242/0 (đủ 5 suite đọc Admin.tsx đều xanh).
- 📁 **File đụng**: `src/pages/Admin.tsx` (+206/−201, phần lớn reindent do bỏ một cấp nesting).
- ▶️ **Tiếp theo**: F5 /admin trên preview thật để xem mắt thường — masonry tự cân, số cột đổi theo bề ngang màn hình (1 → 2 → 3).

## 10/10/2026 (5) — Thanh thông báo toàn site + nhãn bản cập nhật hiện tại

- 🎯 **Yêu cầu**: admin cần kênh nói với người dùng NGAY trên web (bản cập nhật, bảo trì, sự cố) mà không phải sửa code rồi deploy; web cũng phải hiển thị "bản cập nhật hiện tại" đang chạy.
- 🧭 **Backend `convex/announcements.ts` (mới)**: 5 function — `save`/`remove`/`setSiteInfo`/`adminList` gated `requireBotAdmin` (cùng cổng mọi tính năng Admin: chủ bot + quản trị viên nhóm), `publicFeed` KHÔNG đăng nhập (bài `active` MỚI NHẤT + `currentVersion` từ `siteInfo`, cùng pattern `plans.catalog`). Trần clamp SERVER-SIDE: title 120 / body 4000 / version 32 / list 50 bài — client chỉ là form. `schema.ts` +2 bảng: `announcements` (index `by_createdAt`, `by_active_createdAt`) + `siteInfo` đúng 1 dòng (`kind` literal — để trống = ẩn nhãn, không hứa sai bản). `active=false` ẩn khỏi web nhưng GIỮ dữ liệu (hết hạn sự kiện thì tắt, không xoá lịch sử thông báo).
- 🧭 **Frontend `src/components/UpdateNotice.tsx` (mới)**: mount trong `App.tsx` NGOÀI Suspense (cùng chỗ header, trước `<Routes>`) → hiện trên MỌI trang kể cả landing, không phụ thuộc chunk; tắt trên màn transient (/auth, /callback). **`ConvexHttpClient` thay `useQuery`** — chốt sự cố CI + production: `useQuery` khi backend CHƯA có function (CI test chạy TRƯỚC job deploy, hoặc frontend live trước Convex ~2 phút) ghi `console.error` + ném lỗi render → RootErrorBoundary thay CẢ trang bằng màn lỗi (test trình duyệt G bắt đúng, người dùng thật thấy trắng trang); `ConvexHttpClient` ném lỗi trong promise → bắt bằng try/catch, im lặng tuyệt đối (HTTP 200 + `status:error`, không network log; CORS `/api/query` cho origin lạ đã probe, CSP đã mở `*.convex.cloud`). Đổi lấy: không reactive (khách thấy sau F5) — chấp nhận vì thông báo không phải dữ liệu realtime. Dismiss ghi `id:updatedAt` vào localStorage theo TỪNG BÀI → admin sửa bài là hiện lại, đóng bài không nuốt mất nhãn version; `feed === null` → render rỗng (không flash loading, không chiếm chỗ).
- 🧭 **Admin**: thẻ **Thông báo** (`AnnounceCard`) — form title/body/version/active, danh sách `adminList` (kèm tên tác giả), Admin sửa bài qua CÙNG `publicFeed` web đang hiện + thẻ đặt bản cập nhật hiện tại (`setSiteInfo`).
- 🧪 **Test**: `scripts/test-announcements.ts` (mới — **28 assertion** hermetic: validate clamp, cổng quyền từng mutation, feed lọc `active` + mới nhất, `siteInfo` 1 dòng); `test-web-contracts` 418 → **423 PASS** (+5 gate X3: mount trước Suspense, Admin nối đủ 4 mutation, dùng đúng `publicFeed`, dismiss theo từng bài, server ≥4 `requireBotAdmin` + `eq("active", true)`); **browser suite 22/22, `console errors: []`** cả trên sandbox lẫn **CI simulation** (build dist với URL production CHƯA có `announcements:publicFeed` → 22/22 xanh, không console error) — lần CI đầu không đỏ khi function chưa deploy.
- 🌍 **i18n**: +20 key EN/DE (form Admin + thanh thông báo), `check-i18n --self-test` 0 thiếu (2332 EN = 2332 DE).
- 🧪 **Kiểm chứng**: 87/87 CJS (sandbox 2 lõi, `bun run test` trọn bị timeout 180s → chia 3 batch `--dir` + 2 suite exclusive, mỗi batch xanh) · 28/28 TS (kể cả `test-announcements`) · `tsc -b --noEmit` · lint · `format:check` · coverage **95,66% dòng / 80,86% nhánh / 97,78% hàm** (gom `NODE_V8_COVERAGE` qua các batch rồi `c8 report` gộp 147 file — cũng vì trần 180s) + sàn theo file OK · 10 guard script self-test OK (repo-map, convex-contract, i18n, settings-signal, cron, timer, bot-payload, retention-clamp, log-lang, ai-status) · codegen `bunx convex codegen --typecheck try` exit 0 idempotent (`api.d.ts` +2 dòng; `bun convex dev --once` vẫn không chạy được — GLIBC sandbox).
- 📁 **File đụng**: `convex/announcements.ts` (mới) · `convex/schema.ts` · `convex/_generated/api.d.ts` (codegen) · `src/components/UpdateNotice.tsx` (mới) · `src/App.tsx` · `src/pages/Admin.tsx` · `src/lib/i18n.{en,de}.ts` · `scripts/test-announcements.ts` (mới) · `scripts/test-web-contracts.cjs` · `docs/repo-map.md` · `AGENTS.md` (số TS suite 27→28) · `README.md`
- ▶️ **Tiếp theo**: push → CI tự lint + test + deploy Convex (bảng `announcements`/`siteInfo` + `publicFeed` lên production); kiểm tay sau deploy: viết bài trong Admin → mở trang khách thấy thanh, sửa bài → hiện lại, đóng → mất.

## 10/10/2026 (4) — Deploy VPS: bot lên `de1735e` (pull không có commit mới)

- 🎯 **Yêu cầu**: `/deploy` — pull code mới nhất → 4 lớp kiểm chứng → deploy Convex nếu cần → restart bot → xác minh sống.
- 🔍 **Pull `de1735e` → `de1735e`** (`Already up to date`): HEAD đã mới nhất, 2 lockfile không đổi → bỏ `bun install`; không có gì để merge. Vẫn đáng làm vì bot đang chạy bản **07/10 `61eefdc`** (uptime 3,16 ngày, ↺11) trong khi `bot/src/convex.js` đã đổi sau đó (TTL 90' + nhận `errorData.code` botKey) → restart thật mới lấy code mới.
- 🧪 **4 lớp XANH**: `bun run test` **87/87** (132,4s, gồm `test-browser-contracts` Chromium thật) · `bun tsc -b --noEmit` 0 · `bun run lint` 0 · `bun run format:check` sạch.
- 🗄️ **Convex BỎ QUA**: `git diff HEAD@{1} HEAD -- convex/` rỗng (pull không mang file `convex/` nào); thay đổi backend từ 07/10 đã được CI `npx convex deploy` đẩy lúc push → không deploy thừa.
- 🚀 **Restart + xác minh**: `pm2 restart protogon-bot` → ↺ 11→**12**, `online`, uptime tăng đều, restart count đứng yên; log boot sạch `✅ Protogon đã online: Protogon#8933 — 11 server` · `20 slash commands` · `prewarm 11/11` · thẻ chào `true` · **0 dòng lỗi** sau mốc 15:08:45 (lỗi `Server Error`/`Unknown interaction` trong log đều từ 07/10, trước restart).

## 10/10/2026 (3) — Team admin toàn quyền Admin + tag cạnh logo + cấp gói premium

- 🎯 **Yêu cầu**: "cho phép ai được owner bot thêm vào team thì sẽ được quyền truy cập toàn tính năng trong admin panel, thêm tag Admin cho thành viên team admin và tag Owner ngay bên cạnh logo người dùng nếu đó là owner bot, kiểm tra admin panel đã có cơ chế cấp gói premium chưa — nếu chưa thì thêm vào, người dùng gói premium sẽ có tag đặc biệt bên cạnh logo user."
- 🧭 **Backend — mở toàn bộ cửa sổ Admin cho team**: 4 điểm còn `requireBotOwner` chuyển sang `requireBotAdmin` (chủ bot + quản trị viên nhóm): `hidden.getTeamAdmins` (đọc — nay trả kèm hồ sơ CHỦ BOT + `plan` từng người), `payments.listReportedOrders`, `payments.confirmTransfer`, `payments.revenueStats`. `setTeamAdmins` (SỬA danh sách) VẪN `requireBotOwner` — chống tự nâng quyền; hidden features/mật khẩu ẩn giữ nguyên owner-only.
- 🧭 **Cấp gói premium (Admin chưa có → thêm)**: `payments.grantPlan` (mới) — cổng `requireBotAdmin`, kiểm snowflake, chỉ người ĐÃ đăng nhập web, `days` kẹp 1..365, gọi `applyEntitlement` với `addMs` tuỳ ý nên giữ nguyên luật thứ bậc (không hạ gói, gia hạn cộng từ hạn cũ, không tính lại từ now), entitlement gắn theo NGƯỜI hoặc theo SERVER (`guildId`). `convex/schema.ts`: `entitlements.lastPaymentId` → optional (cấp thủ công không có đơn để đối soát — bắt buộc là buộc giả tạo đơn).
- 🧭 **Nhãn premium thật sự**: `plans.bestEntitlementForUser` (mới) — chọn đơn ĐANG hiệu lực + CAO NHẤT thay vì `.first()` (dòng hết hạn/rác không thành nhãn); `payments.premiumStatus` dùng nó: còn hạn → `active:true`, từng mua hết hạn → `active:false` (UI nói rõ), chưa mua → `null`.
- 🧭 **UI**: `src/components/UserTags.tsx` (mới) — tag Owner (Crown) / Admin (ShieldCheck) / gói (Sparkles), chủ bot LUÔN thắng nên không trùng 2 tag vai trò. Dashboard gắn tag NGAY cạnh logo header (đọc `status.isOwner/isAdmin` + `payments.premiumStatus`). Admin: dòng chủ bot trong danh sách team gắn tag Owner, thành viên gắn Admin + tag gói; thẻ **Cấp gói premium** (`PremiumGrantCard`) gated `isAdmin`; các query Admin đổi cổng `isOwner` → `isAdmin` (trừ phần sửa danh sách vẫn owner-only).
- 🧪 **Test**: `test-team-admins` 26 → **33 PASS** (team đọc được danh sách + hồ sơ owner + plan; người lạ vẫn chặn); `test-payments` 108 → **125 assertion** (team admin confirmCK được + section `grantPlan`/`premiumStatus` hermetic 17 assertion: input rác, chưa đăng nhập, hạ gói, days clamp, gia hạn từ hạn cũ, chọn đơn còn hạn thay vì đơn đầu index); `test-web-contracts` +6 gate (tag, cổng isAdmin, thẻ Cấp gói) → **418 PASS/0 FAIL**, cập nhật 2 gate cũ theo cú pháp query mới.
- 🌍 **i18n**: +13 key EN/DE cho chuỗi mới, xoá 2 key chết của câu mô tả team cũ → EN/DE 2.306 = 2.306; `check-i18n --self-test` 0 thiếu.
- 🧪 **Kiểm chứng**: 87/87 CJS (138s) · **27/27 TS** · `tsc` app + `tsc -p convex` · lint · `format:check` · coverage **95,66% dòng / 80,86% nhánh / 97,78% hàm** (c8 exit 0) + sàn theo file OK · 9 guard script OK (repo-map, convex-contract, settings-signal, cron, timer, bot-payload, retention-clamp, log-lang, ai-status) · `bun convex codegen` trước typecheck.
- 📁 **File đụng**: `convex/{hidden,payments,plans,schema}.ts` · `src/components/UserTags.tsx` (mới) · `src/pages/{Admin,Dashboard}.tsx` · `src/lib/i18n.{en,de}.ts` · `scripts/{test-team-admins,test-payments}.ts` · `scripts/test-web-contracts.cjs`
- ▶️ **Tiếp theo**: chưa click thử được thẻ Cấp gói trên preview (cần phiên đăng nhập thật — kiểm tay sau); Convex deploy tự chạy CI khi push (grantPlan + getTeamAdmins đổi quyền là thay đổi backend).

## 10/10/2026 (2) — Đặc quyền dữ liệu (P1–P4): xuất CSV + trần đọc theo gói

- 🎯 **Yêu cầu**: "P1–P4 Premium: nhóm ĐẶC QUYỀN DỮ LIỆU" — 4 bước gói trả phí xoay quanh DỮ LIỆU (không phải tính năng bot), chung một nguyên tắc: mọi con số lấy từ MỘT bảng `PLAN_LIMITS` và chặn ở tầng SERVER — ẩn nút trên web không phải là bảo vệ.
- 🧭 **P1 — `convex/plans.ts`**: +4 hạn mức: `exportRows` 100/1.000/2.000 · `exportDays` 90/365/1.095 · `heatTopRows` 10/30/50 · `historyRows` 30/100/200 (tăng dần, Tiên phong chạm trần cứng). Nhúng vào `HARD_CAPS` + `LIMIT_LABELS` nên `assertWithinLimit` tự nói rõ "gói Miễn phí cho tối đa N … — nâng Đồng hành để dùng M" cho nhóm mới. `/premium` (4 bullet) + `PlanCard` đọc từ `catalog()` → marketing không tự đặt số được.
- 🧭 **P2 — `convex/dataExport.ts` (mới)**: `exportGuildCsv` xuất 3 loại (log hành động · sự kiện chống nuke · bảng nhiệt), chặn theo gói TẠI NƠY ĐỌC (`.take(cap + 1)` để biết mình bị cắt — không im lặng trả file thiếu). Chống CSV injection (ô bắt đầu `= + - @` → ghép `'`, ô có dấu phẩy/nháy/xuống dòng được bọc + nhân đôi nháy), cắt ô theo trần ký tự. `ExportCsvButton.tsx` (mới) dùng chung ở 3 chỗ: Bảng hình phạt · Lịch sử chống nuke · /stats — con số in trên nút lấy từ `plans.guildPlan`, CÙNG bảng query dùng để cắt nên nút không thể hứa quá file thật. `src/lib/utils.ts` thêm `downloadTextFile` (BOM UTF-8 để Excel đọc đúng tiếng Việt, `revokeObjectURL` ngay).
- 🧭 **P3** — cửa sổ ngày theo gói (`exportDays`) áp cho cả 3 loại xuất; **P4** — trần dòng ở 2 chỗ đọc nặng nhất: `reports.heatLeaderboard` (`heatTopRows`, gọi thẳng API với `limit=50` vẫn bị cắt) và `guilds.getGuild` (payload `modActions` theo `historyRows` — Miễn phí 30 = mức cũ, không đổi hành vi cũ).
- 🧪 **Test**: `test-plans-gating.ts` **24 → 46 assertion** — ctx giả được nâng cấp (range `gte/lte` + sắp theo field số cuối index) để test ĐƯỢC tầng đọc: cắt đúng trần từng gói, bản ghi ngoài cửa sổ 90 ngày bị loại, bảng nhiệt sort thật (40 → 10/30/40), `getGuild` 30/40 dòng, quyền quản lý vẫn là chốt đầu, CSV injection bị vô hiệu; kèm 6 **cổng tĩnh** đọc source chặn revert lặng lẽ 4 điểm chặn.
- 🌍 **i18n**: +15 key EN/DE (`i18n.{en,de}.ts` cho chuỗi `translate()`, `i18n.{en,de}.labels.ts` cho nhãn thẻ Gói + 3 nút xuất), xoá 1 key chết "Top 10 thành viên…" (đã đổi thành `Top {n}…`) → EN/DE đều 2.295. `check-i18n --self-test` 0 thiếu · `check-repo-map` thêm `dataExport.ts`.
- 🧪 **Kiểm chứng**: 87/87 CJS (`SKIP_BROWSER_TESTS=1` — sandbox không có Chromium) · **27/27 TS** · `tsc` · lint · `format:check` · 10 guard script self-test (repo-map, convex-contract, i18n, settings-signal, cron, timer, bot-payload, retention-clamp, log-lang, ai-status) · preview ready + 9 file frontend đã đổi transform **HTTP 200** qua Vite (không có lỗi transform).
- ⚠️ **Codegen**: `bun convex dev --once` KHÔNG chạy được ở sandbox (binary backend Convex cục bộ cần GLIBC 2.38/2.39 — máy này thiếu) → thay bằng `bunx convex codegen --typecheck try` (biến thể CI, không cần backend cục bộ): `_generated/api.d.ts` chỉ thêm mapping `dataExport`. Chưa click thử được 3 nút xuất vì preview không có phiên đăng nhập thật — cần kiểm tay sau khi đăng nhập.
- 📁 File đụng: `convex/{plans,dataExport (mới),reports,guilds}.ts` · `convex/_generated/api.d.ts` (codegen) · `src/components/dashboard/{ExportCsvButton (mới),ModActionsPanel,PlanCard}.tsx` · `src/pages/{PremiumPage,StatsPage,GuildHistory}.tsx` · `src/lib/utils.ts` · `src/lib/i18n.{en,de}.ts` · `src/lib/i18n.{en,de}.labels.ts` · `scripts/test-plans-gating.ts` · `docs/repo-map.md`
- ▶️ Tiếp theo: không có — chờ yêu cầu mới

## 10/10/2026 (1) — Xoá thông tin sai sự thật trên web + cắt I/O getBotConfig 2/3

- 🎯 **Yêu cầu**: "cập nhật lại thông tin trên web, xóa mấy cái thông tin giả mạo, thông tin sai sự thật" — 4 phạm vi: quảng cáo web, trang pháp lý, số liệu dashboard, tối ưu DB I/O Convex.
- 🐛 **Quảng cáo sai sự thật (đã xoá)**: meta SEO `/premium` (VI/EN/DE) vẫn quảng cáo **bảng gói CŨ** — "nhiều kênh riêng hơn, báo cáo nâng cao, **tên bot riêng**, hỗ trợ ưu tiên" — không dòng nào trong `convex/plans.ts` enforce, tức đúng cái sai mà 09/10 đã sửa ở `/premium` nhưng bỏ sót thẻ meta (thứ Google in ra). Cùng lỗi ở `/donate`: "Mọi tính năng đều miễn phí và sẽ luôn miễn phí", "Báo lỗi… được trả lời trong 24 giờ", "Ưu tiên hỗ trợ khi server gặp sự cố" — trong khi gói Miễn phí có trần thật (5 rule / 20 từ khoá / 3 bản backup / 7 ngày) và Điều khoản §6 phủ nhận nghĩa vụ về thời gian phản hồi.
- 🧭 **Pháp lý**: Điều khoản §6 (VI/EN/DE) từ "Protogon được cung cấp miễn phí, không kèm SLA" → tách bạch: gói Miễn phí không SLA, còn cam kết của gói TRẢ PHÍ (kích hoạt ≤24h, hoàn tiền khi lỗi từ phía dịch vụ) **LÀ** nghĩa vụ của chúng tôi — hết mâu thuẫn với Chính sách mua bán ở /premium. Bỏ "cung cấp miễn phí cho cộng đồng" ở phần mở đầu; thống nhất đơn vị vận hành là **nhóm RFTV** (trước đây /donate + SEO nói "một người làm" còn Điều khoản nói "đội ngũ RFTV"). `LEGAL_UPDATED` + `public/sitemap.xml` lastmod → 10/10/2026.
- 🧹 **Từ điển**: xoá 10 key chỉ quảng cáo quyền lợi không tồn tại ("Số kênh riêng của bot", "Báo cáo nâng cao & xuất dữ liệu", "Hỗ trợ ưu tiên", "Tối đa 10 kênh riêng…", "Tên riêng cho bot…", "Avatar & biểu tượng riêng cho bot"…) khỏi `i18n.en/de.labels.ts`; cập nhật bản EN/DE cho các chuỗi đã sửa.
- 🔍 **Số liệu dashboard — rà xong, KHÔNG có số liệu bịa**: StatsPage/Monitor/Admin đều đọc dữ liệu thật (`guildStats.todaySummary`, ping HTTP thật, heartbeat 3 phút, `botRecordMetrics`, `payments.revenueStats`); các khối "mô phỏng" (thử rule tự trả lời, xem trước thẻ chào) đều ghi rõ là mô phỏng. Không phải sửa gì.
- ⚡ **I/O Convex**: `bot/src/convex.js` `CONFIG_TTL_MS` 30' → **90'** — `guilds.getBotConfig` là nguồn đọc lớn thứ hai (968 MB/tháng trong bảng usage) vì mỗi lần miss cache đọc cả guild row + modules + autoReplies + giveaways + heatStates. Dài được vì đường "dashboard sửa → bot thấy" KHÔNG dựa vào TTL: `bot_tick.getPendingJobs` trả `settingsChanges` → tick 180s gọi `applySettingsChanges` → `store.invalidate` (ép bởi `check-settings-signal.cjs`). ⇒ ~2/3 reads getConfig (~640 MB/tháng). Nhóm `botRecordMetrics` đã xử lý ở `5f0df05`.
- 🧪 **Test chặn tái diễn**: 3 gate mới trong `test-bot-contracts.cjs` (TTL ≥ 90' + tick invalidate theo settingsChanges + `bot_tick` THẬT SỰ trả `settingsChanges`); 6 gate mới trong `test-web-contracts.cjs` (meta/từ điển không còn copy gói cũ, mô tả đúng hạn mức thật, không còn "mọi tính năng miễn phí"/hứa 24h, Điều khoản §6 tách gói trả phí). `test-convex-client.cjs` thôi viết cứng TTL (đọc từ source) — chính nó đỏ oan khi nâng TTL.
- 🧪 **Kiểm chứng**: 87/87 CJS · 27/27 TS · `tsc` · lint · `format:check` · 10 guard script self-test · i18n 0 thiếu · repo-map/contract/settings-signal OK · preview ready + kiểm trực tiếp module Vite phục vụ (`/src/lib/seo.ts`, `/src/pages/DonatePage.tsx`: 0 chuỗi cũ, có chuỗi mới).
- 🧹 **PR #63 (nhánh `chore/don-copy-chet-zalopay-premium`)**: dọn nốt 8 key chết còn lại của bề mặt CŨ — "Mua bằng ZaloPay" + "Thanh toán một lần qua ZaloPay — không tự động gia hạn" (luồng ZaloPay đã thay bằng chuyển khoản QR) và danh sách tính năng bảng gói cũ. `check-i18n` trước đó còn 8 mục ℹ️, nay 0; EN/DE còn 2281 = 2281.
- 📁 File đụng: `src/lib/{seo,legalContent,i18n.en,i18n.de,i18n.en.labels,i18n.de.labels,i18n.en.panels,i18n.de.panels}.ts` · `src/pages/DonatePage.tsx` · `src/components/landing/sections.tsx` · `bot/src/convex.js` · `scripts/{test-bot-contracts,test-web-contracts,test-convex-client,test-boost-modules,test-usage-optimization}.cjs` · `public/sitemap.xml`
- ▶️ Tiếp theo: không có — chờ yêu cầu mới

## 09/10/2026 (1) — Gói Premium theo từng server + đồng ý minh bạch trước thanh toán (P1–P4)

- 🎯 **Yêu cầu**: làm 4 việc nhẹ trước, phạm vi gói **theo server**, mức đồng ý **1 checkbox bắt buộc**, xong hết P1–P4 mới commit. Gốc vấn đề: mua gói áp cho MỌI server bot đang ở trong dashboard, mua xong không thấy gói ở đâu; Admin duyệt tay không có hạn mức.
- 🧭 **P1**: `convex/plans.ts` mới (`planOverrides` theo guild, `planForGuild()` = nguồn sự thật duy nhất) + `payments.ts` ghi `guildIds` khi mua, consent timestamp/khoản tiền; **4 điểm chặn** (backup / autoreply / automod / updateSettings) tôn trọng plan từng server thay vì plan user toàn cục.
- 🧭 **P2–P4**: `PremiumPage` — bắt buộc chọn server + 1 checkbox đồng ý trước khi mở link thanh toán, cảnh báo chờ duyệt ≤24h kèm mốc đếm ngược; `Admin` — đơn chờ >12h nổi bật + sort cũ lên đầu (giữ cam kết duyệt ≤24h); `PlanCard` mới trong Overview (quyền lợi theo server, i18n EN/DE).
- 🧪 **Test mới**: `scripts/test-plans-gating.ts` (20 case gating) + vá 5 suite cũ (`test-payments`, `test-autoreplies-convex`, `test-backup-convex`) + 3 gate tĩnh hợp đồng vào `test-web-contracts.cjs`. Đồng bộ hợp đồng: `AGENTS.md` `test:ts` 25 → **26**; `CONTRACT_SUITES = 87` giữ nguyên (suite .ts không tính vào `bun run test`).
- 🧪 **Kiểm chứng**: 87/87 CJS (`SKIP_BROWSER_TESTS=1` — sandbox không có Chromium) · **26/26 TS** · `tsc` · lint · `format:check` · coverage floor (Lines 95.65%) · mutation **20/20** · 8 guard scripts self-test · repo-map · i18n. CI run `37897450161` xanh cả 4 job, **Convex deploy success**.
- 🚀 **Push**: `58c570e` → `origin/main` (fast-forward, CI xanh). PR mang phần đồng bộ tài liệu + nhật ký này.
- 📁 File đụng: `convex/{plans.ts (mới),payments,autoreplies,backup,schema,guilds/updateSettings}.ts` · `src/pages/{PremiumPage,Admin}.tsx` · `src/components/dashboard/{PlanCard.tsx (mới),OverviewPanel}.tsx` · `src/lib/i18n.{en,de}.panels.ts` · `scripts/{test-plans-gating.ts (mới),test-payments,test-autoreplies-convex,test-backup-convex,test-web-contracts}` · `docs/repo-map.md` · `AGENTS.md`

## 07/10/2026 (5) — Browser test đi kiểm tra bundle 2 ngày trước (dist không bao giờ rebuild)

- 🎯 **Yêu cầu**: `/deploy` — pull code mới nhất → 4 lớp kiểm chứng → deploy Convex → restart bot. Bước 3 **đỏ**: `test-browser-contracts` 86/87, 4 test cùng treo chờ render (G: "CDP `Runtime.evaluate` không trả lời 30000ms"; J1/J2/J3: "trang /monitor phải render xong").
- 🔍 **Gốc rễ — KHÔNG phải lỗi code**: `setup()` chỉ build khi `dist/index.html` **thiếu**, nên dist còn của 05/10 (2 ngày) trong khi pull này đổi testid `taskbar-dock → pages-menu` + thêm J1/J2/J3. Test A/B/F vẫn xanh vì chỉ đòi `OVERLAY_GONE` (overlay có thật ở bundle cũ) ⇒ 4 test kia đi tìm `pages-menu` trong bundle chưa hề có component đó. Nguy hiểm hơn chiều ngược lại: **suite có thể XANH GIẢ trên code đã bị thay** — đang kiểm tra bản build cũ.
- 🧭 **Sửa gốc**: thêm `distNeedsBuild()` — so mtime `dist/index.html` với đầu vào build mới nhất (`src/`, `public/`, `index.html`, `vite.config.ts`, `scripts/build.mjs`) → rebuild khi **thiếu hoặc cũ**; build xong mà vẫn cũ thì **chặn đứng** kèm lý do, thay vì chạy tiếp rồi đỏ mơ hồ không rõ nguyên do.
- 🧪 **Chứng minh hành vi**: `touch src/App.tsx` → log `[browser-test] …/dist/index.html CŨ hơn nguồn — đang build lại…` → 18/18 ✅. Thêm **2 gate** vào `test-web-contracts.cjs`: (a) cấm quay lại kiểm tra thuần `existsSync`, (b) giữ nhánh chặn đứng → **361 PASS / 0 FAIL** (trước: 359).
- 🧪 **Kiểm chứng**: 87/87 CJS · **25/25 TS** · `tsc` · lint · `format:check` · 10 cổng tĩnh self-test · Convex codegen. Đồng bộ số liệu hợp đồng: `AGENTS.md` `test:ts` 24 → **25** (pull thêm `test-team-admins.ts`); `CONTRACT_SUITES = 87` giữ nguyên.
- 🚀 **Deploy**: pull `b16fbf8 → 61eefdc` (3 commit, fast-forward, lockfile không đổi) · Convex → `accomplished-chipmunk-74` (5 file `convex/`; `schema.ts` chỉ **thêm optional** `teamAdminDiscordIds` — bot không đọc/ghi, không index nào bị xoá) · `pm2 restart` → **online ↺11**, `20 slash commands`, `prewarm 10/10 guild`, **0 lỗi** từ 11:17 (dòng lỗi cuối vẫn `07:19:40`).
- 📁 File đụng: `scripts/test-browser-contracts.cjs` · `scripts/test-web-contracts.cjs` · `AGENTS.md`

## 07/10/2026 (4) — Khôi phục dock chọn trang góc dưới trái (lối tắt thứ hai)

- 🎯 **Yêu cầu**: "kiểm tra cái menu taskbar nhỏ nhỏ góc dưới bên trái còn không, thêm lại nếu mất". Nó đã bị gỡ ở đợt (3) khi nav lên header.
- 🧭 **Cách làm**: KHÔNG dựng lại bản dock cũ (nó có panel riêng = danh sách trang thứ hai dễ lệch). Tách `PagesPanel` ra khỏi `PagesMenu` để **cả header và dock dùng CHUNG một bảng** — mở cái này thì cái kia tự đóng (sự kiện `protogon:pages-menu-open`), nên không bao giờ có 2 bảng cùng nội dung ở 2 góc. Dock đặt SAU nội dung trang trong cây DOM ⇒ thứ tự tab giữ nguyên như bản cũ (nội dung trước, phụ kiện nổi sau).
- 🧠 **Vì sao vẫn cần dock dù đã có nav ở header**: trên điện thoại góc dưới trái nằm trong tầm ngón tay cái, còn nút ở header thì phải với tay; và nó là lối vào quen tay của người dùng.
- 🐛 **Nhớ lại bài học định vị**: dock cũ từng BIẾN MẤT trên desktop vì lớp neo dọc chỉ có nhánh `max-md:*` (fixed mà top/bottom đều auto ⇒ rơi về vị trí tĩnh sau nội dung). Dock mới neo đáy cho mọi bề mặt (`bottom-4` + `md:bottom-6` + safe-area cho mobile + `top-auto`) và có test cổng tĩnh chặn tái diễn.
- 🧪 **Test**: cổng tĩnh +5 luật (mount ở App, nằm sau `</Suspense>`, neo đáy mọi bề mặt, safe-area, dùng chung 1 panel, hai lối loại trừ nhau) · trình duyệt **J3** mới (dock nằm nửa trái/nửa dưới khung nhìn ở cả đỉnh lẫn đáy trang, cách đáy ≤40px, mở ra danh sách trang, và mở bảng header sau đó ⇒ đúng 1 bảng) + J2 kiểm thêm dock trên mobile 390×844.
- 🧪 **Kiểm chứng**: 87/87 CJS suite (Chromium thật 18/18 browser test) · 25/25 TS suite · tsc · lint · format:check · 10 cổng tĩnh · i18n (+`Mở bảng chọn trang`, `Sáng`, `Tối`; dọn 1 key chết)
- 📁 File đụng: `src/components/SiteNav.tsx` · `src/App.tsx` · `src/lib/i18n.{en,de}.ts` · `src/lib/i18n.{en,de}.panels.ts` · `scripts/test-web-contracts.cjs` · `scripts/test-browser-contracts.cjs` · `docs/repo-map.md`

## 07/10/2026 (3) — Bộ chọn trang lên header + quyền Admin cho cả team

- 🎯 **Yêu cầu**: (a) chuyển bộ chọn trang lên header, thiết kế lại cho dễ nhìn; (b) mở cửa sổ Admin cho **quản trị viên nhóm** của team sở hữu bot, không chỉ owner; (c) verify đủ rồi commit + push.
- 🧭 **(a) Nav lên header**: `components/Taskbar.tsx` (dock nổi) → `components/SiteNav.tsx` (dải sticky `h-12`, logo + trạng thái bot + `PagesMenu`). Nút mở nay NÓI RÕ đang ở trang nào ("Bảng điều khiển ▾" thay vì "Menu") — người dùng không phải bấm để biết mình đang ở đâu. Landing không có SiteNav (đã có header riêng to hơn) nên cắm CÙNG `PagesMenu` vào `landing/Nav.tsx` — một nguồn danh sách trang duy nhất. Hai header dính (`Dashboard`, `LegalPage`) đổi `top-0` → `top-12` để không chồng lên thanh chung.
- 🔐 **(b) Quyền**: `botStatus.teamAdminDiscordIds` (optional array) + hai helper tách bạch — `isBotOwnerUser`/`requireBotOwner` (CHỈ chủ bot: mật khẩu ẩn, tính năng ẩn, OWNER_SEED) và `isBotAdminUser`/`requireBotAdmin` (chủ bot HOẶC quản trị viên nhóm: cửa sổ Admin). Nới guard đúng phạm vi: `status.getAiHealth/getHostHealth/getJobBacklog`, `threatIntel.*`, `selfDiagnose.*`; `status.isOwner` vẫn nguyên cho phần chỉ chủ bot. Danh sách do chủ bot quản lý (`hidden.getTeamAdmins`/`setTeamAdmins`, có panel ở /admin): quản trị viên nhóm KHÔNG tự thêm người khác (chặn tự nâng quyền), ID sai bị TỪ CHỐI kèm chính ID đó, trần 20 người. Owner chưa bootstrap ⇒ không ai là admin (cửa vẫn đóng).
- 🐛 **Bẫy a11y phát hiện khi verify**: đưa nav lên App khiến header đứng TRƯỚC skip-link trong thứ tự tab (test trình duyệt E đỏ). Sửa gốc: skip-link chuyển lên `App.tsx` (đứng trước header), **gỡ `<SkipLink/>` khỏi cả 16 trang** (chỉ giữ đích `#main`) — tránh 2 lối tắt trùng trong tab order.
- 🧪 **Test mới**: `test-team-admins.ts` (29 case: chuẩn hoá danh sách, hai mức quyền, chỉ chủ bot sửa được, lỗi rõ ràng, `getTeamAdmins` khác nhau owner/admin) · `test-web-ux-upgrades.ts` +8 case gọi THẬT `visibleNavGroups`/`navLabelFor` · `test-web-contracts` chốt cấu trúc header/skip-link/adminOnly · `test-browser-contracts` J1/J2 mới: nút trong header phải nằm TRỌN trong khung nhìn ở cả đỉnh lẫn đáy trang và bấm ra DANH SÁCH trang (J1 đỏ trước khi có nav ở header).
- 🧪 **Kiểm chứng**: 87/87 CJS suite (gồm Chromium thật, 17/17 browser test) · **25/25 TS suite** · `tsc` · lint · `format:check` · 10 cổng tĩnh self-test · `convex codegen` (schema đổi).
- 📁 File đụng: `convex/{schema,hidden,status,threatIntel,selfDiagnose}.ts` · `src/App.tsx` · `src/components/{SiteNav.tsx (mới),Taskbar.tsx (xoá)}` · `src/components/landing/Nav.tsx` · `src/lib/{navItems,useBotStatus,i18n.en,i18n.de}.ts` · `src/pages/*` (gỡ SkipLink, /admin, top-12) · `scripts/{test-team-admins.ts (mới),test-web-ux-upgrades.ts,test-web-contracts.cjs,test-browser-contracts.cjs,test-i18n.cjs,test-security-hardening.cjs,test-bot-contracts.cjs}` · `docs/repo-map.md`.

## 07/10/2026 (2) — Vá "mất taskbar": dock thiếu neo dọc trên desktop

- 🐛 **Gốc rễ**: dock bộ chọn trang là `position: fixed` nhưng lớp neo dọc chỉ có nhánh `max-md:bottom-…` + `max-md:top-auto` (từ `d27a0b6`, 30/09). Trên desktop (≥768px) cả `top` lẫn `bottom` đều `auto` ⇒ trình duyệt đặt nút tại **vị trí tĩnh** — tức SAU toàn bộ nội dung trang ⇒ nút nằm ngoài khung nhìn: "mất taskbar" dù DOM vẫn còn.
- 📏 **Đo thật bằng Chromium headless** (khung 1280×800, trang chủ): TRƯỚC khi sửa nút ở `top: 5589px` / `bottom: −4843px` (cách đáy màn ~4.800px); SAU khi sửa `bottom: 24px`, hộp (24,722)→(145,776), `elementFromPoint` trả về chính nút. Mobile 390×844 giữ `bottom: 16px` (safe-area).
- 🧪 **Test chặn tái diễn**: J1/J2 trong `test-browser-contracts.cjs` — hộp nút phải nằm TRỌN trong khung nhìn ở cả đỉnh lẫn đáy trang, không bị lớp nào che, và `bottom` đã tính phải khác `auto`. Test G cũ chỉ `querySelector` nên không chạm tới loại lỗi này. J1 **đỏ đúng chỗ** trước khi sửa, xanh sau khi sửa.
- 🧪 **Kiểm chứng**: 87/87 suite CJS — trong đó `test-browser-contracts` chạy **Chromium thật** (83,3s) · 24/24 suite TS · `tsc` · lint · `format:check` · 10 cổng tĩnh self-test.
- 📁 File đụng (3): `src/components/Taskbar.tsx` · `scripts/test-browser-contracts.cjs` · `docs/agent-journal.md`.
- 💡 Ghi chú cho phiên sau: sandbox này **có** Chromium ở `/tmp/pw-browsers/chromium-1148/chrome-linux/chrome` (cache Playwright); đặt `CHROME_BIN=<path>` là `test-browser-contracts` chạy thật — không cần chờ CI mới kiểm chứng được UI.

## 07/10/2026 — Deploy ZaloPay + vá sự cố botKey 22h (bot bị Convex từ chối, không tự xoay key được)

- 🎯 **Yêu cầu**: pull + update bot/convex. Pull `5bfda45 → 53b1bbc` (ZaloPay `/donate` + Premium), **lockfile + `bot/` không đổi** → bỏ qua `bun install`.
- 🔴 **Sự cố thấy lúc xác minh log**: từ **06/10 08:49:33** Convex từ chối **MỌI** call bot-side (`prewarm 0/10`, 85.611 dòng lỗi) — nhưng không phải do lần deploy này (lỗi có từ trước). `botStatus.lastBootstrapAt` = 08:49:33 trong khi `out.log` chỉ có **1 lần bootstrap (05/10 05:43)** và cache `bot/.bot-key` ghi **05/10 08:00** → một lượt bootstrap **ngoài luồng đã xoay seed**, bot đang chạy giữ key cũ. Chữa tức thời: xóa cache + restart → bootstrap lại → **`prewarm 10/10`**.
- 🧠 **Gốc rễ vì sao 22h không tự lành**: `isBotKeyRejection()` so khớp câu tiếng Việt `"Chìa khóa bot không hợp lệ"`, nhưng Convex production **mask** `Error thường` thành `[Request ID: …] Server Error` (chi tiết chỉ ở tab Logs) → nhánh `rotateBotKey() + retry` **chưa bao giờ kích hoạt**. Test mock đúng câu tiếng Việt nên vẫn xanh — khoảng cách mock↔thực tế. (Bài học này từng ghi 15/09 ở mục G của `test-haimiya-action.ts`.)
- 🛠 **Vá 2 phía, TDD RED→GREEN**: `convex/botAuth.ts` ném `ConvexError({ code, message })` — **đã kiểm live**: response có `errorData: {code:"BOT_KEY_INVALID"}` dù `errorMessage` vẫn bị mask. `bot/src/convex.js` nhận diện `err.data.code` (giữ fallback message cho đoạn lệch sóng deploy). Test mới: `test-convex-client.cjs` +1 case (39 pass), `test-haimiya-action.ts` +2 case (36 pass) — cả 3 đều RED trước khi sửa.
- 🧪 **Kiểm chứng**: 87/87 CJS · 23/23 TS · `tsc` · lint · `format:check` · 10 check script (self-test) · codegen Convex · `npx convex deploy` production OK (không index nào bị xoá) · `pm2` online, `prewarm 10/10`, **0 lỗi 16 phút** sau restart.
- 📁 File đụng (5): `convex/botAuth.ts` · `bot/src/convex.js` · `scripts/test-convex-client.cjs` · `scripts/test-haimiya-action.ts` · `docs/agent-journal.md`.

## 03/10/2026 (14) — #4 Nâng cấp UI phần A (nốt): dò thời gian sự cố, nhịp 24 giờ, hàng đợi việc, sheet mobile

- 🎯 **Vì sao**: đợt (13) làm A2. Lượt này làm nốt **A4 → A3 → A6 → A5** theo thứ tự đã chốt (giá trị cao → dễ → khó).
- 🧩 **A4 — `src/lib/incidentStats.ts` (MỚI, hàm thuần)**: `groupIncidentsByDay` (nhóm theo ngày, nhãn "Hôm nay", ngày mới trước), `compareIncidentPeriods` (so 2 kỳ 14 ngày, chốt theo `lastAt`), `summarizeByModule`. `GuildIncidents.tsx` thêm drill-down (Hành động / Khoảng thời gian / Thủ phạm / Đối tượng). Ghi rõ trên UI rằng số liệu là **ƯỚC LƯỢNG** (bot chỉ giữ tối đa 500 sự kiện mỗi nguồn) — không để người dùng tưởng là số đầy đủ.
- 🧩 **A6 — `convex/guildStats.ts`**: `hourlyProfile` (24 ô, bỏ ngoài 24h/trước `dayStart`) + `weeklyProfile` (7 ngày VN, hôm nay là ô cuối); `todaySummary` trả thêm `hourly`/`weekly`. Biểu đồ vẽ bằng **CSS** (`height` %) — **không thêm thư viện**.
- 🧩 **A3 — `status.getJobBacklog` + `JobBacklogCard`**: đo cái mới được sinh ra từ #4 (cron đặt cờ → bot tick xử lý). Hỏng kiểu âm thầm nhất. Ngưỡng `STUCK_AFTER_MS = 15 phút` = 5 nhịp tick; cờ boolean không mang mốc ⇒ fallback `g.updatedAt` (ghi rõ trong mã). Owner-gated như `getAiHealth`.
- 🧩 **A5 — sheet mobile (`MobilePanelSheet` + `mediaQuery.ts`)**: portal ra `document.body` vì `PageReveal` đặt `transform` trên `<main>` — `fixed inset-0` bên trong sẽ bám `<main>` thay vì viewport. Thân panel tách thành `panelNode` tạo MỘT lần rồi chọn chỗ hiển thị, tránh mount hai lần (double `useQuery` Convex). Panel mặc định (`overview`) **không** bọc sheet — vào app phải thấy dashboard ngay.
- 🧪 **Kiểm chứng**: `tsc` 0 · lint 0 · `format:check` 0 (sau `format`) · 6 cổng tĩnh 0 · **86/86 suites** (118,6s) · **21/21 suite TS** (4,3s). `test-web-ux-upgrades.ts` 71 → **125 PASS**; `test-guild-stats.ts` 53 → **67 PASS**.
- 🚧 **Chưa làm được ở sandbox**: xem thẻ mới trong trình duyệt thật (thiếu Chromium) ⇒ kiểm chứng UI là typecheck + test hàm thuần + cổng i18n, **không phải** kiểm tra thị giác.

## 03/10/2026 (13) — Nâng cấp UI phần A: thẻ "Điểm cấu hình" trên panel Tổng quan

- 🎯 **Vì sao**: trong 6 hạng mục UI đã đề xuất, khảo sát lại cho thấy **A1 (gom panel) ĐÃ CÓ** (`GuildPage` đã có `NAV_GROUPS` 3 nhóm, mobile không nhóm) — không làm lại. Đề xuất còn lại: điểm cấu hình, trang trạng thái hệ thống, drill-down sự cố, sheet mobile, heat theo giờ. Lượt này làm **A2 — điểm cấu hình**, giá trị cao nhất và test được tốt nhất.
- 🧩 **`src/lib/configHealth.ts` (MỚI, hàm thuần)**: 6 luật, tổng điểm trừ = 100 ⇒ "tắt hết" ra đúng 0 chứ không âm. `noAntiNuke` 30 (critical) · `noLogChannel` 25 (critical, chấp nhận cả `modLogChannelId`) · `noAutoBackup` 15 · `noAutoMod`/`noJoinGate`/`noVerify` 10 mỗi cái.
- 🚧 **Một luật phải bỏ**: `altDetectionEnabled` không nằm trong `getGuild` mà ở query riêng `altDetection.getAltConfig` — kéo vào sẽ phá ranh giới "hàm thuần chỉ cần 1 query" của panel Tổng quan. Ghi rõ lý do trong mã thay vì im lặng bỏ.
- 🧠 **Edge case quan trọng**: bot CHƯA ở trong server thì **không chấm** (trả 100, không vấn đề) — cấu hình chưa có ý nghĩa, chấm điểm sẽ khiến chủ server thấy "Rủi ro cao" một cách vô lý.
- 🧪 **Test chặn (+14 case, `scripts/test-web-ux-upgrades.ts` 71 → 85)**: bật đủ = 100; từng luật trừ đúng điểm; thứ tự ưu tiên nghiêm trọng trước; `target` luôn có và chỉ trong danh sách khoá hợp lệ; chỉ có kênh log mod vẫn tính là có log; bot chưa ở server không chấm; tắt hết = 0 **không âm**; ngưỡng nhãn 80/50; và case đọc nguồn `GuildPage.tsx` khẳng định **mọi `target` đều có panel thật trong `NAV_ITEMS`** (gõ sai khoá ⇒ bấm mở panel không tồn tại).
- 🌐 **i18n**: 17 chuỗi mới có bản EN + DE. Bỏ template literal `` `${n} lớp bảo vệ…` `` vì key động sẽ không tra được từ điển; tách thành `` `${n} ${translate("lớp bảo vệ chưa bật")}` ``.
- 🔌 **Nối UI**: `ConfigHealthCard` đặt ĐẦU `OverviewPanel`; `OverviewPanel` nhận `onNavigate`, `GuildPage` truyền `goToSection` ⇒ bấm lỗi là mở thẳng panel cần sửa (kèm hỏi "còn thay đổi chưa lưu?" sẵn có của `goToSection`).
- ✅ **Kiểm chứng**: `bun run test` **86/86** (120,5s, `SKIP_BROWSER_TESTS=1`) · `test:ts` **21/21** (`test-web-ux-upgrades` **85 PASS**) · tsc · lint · format:check · repo-map 43 module bot · convex-contract · settings-signal · cron-boundary · timer-allowlist · i18n 2060 key EN/DE.
- ⏳ **Còn lại trong phần A** (chưa làm, đã xếp hạng): trạng thái hệ thống ở Admin, drill-down + so sánh kỳ trước ở Sự cố, sheet mobile, heat theo giờ ở Thống kê.
- 📁 File đụng (8): `src/lib/configHealth.ts` (mới) · `src/components/dashboard/ConfigHealthCard.tsx` (mới) · `src/components/dashboard/OverviewPanel.tsx` · `src/pages/GuildPage.tsx` · `src/lib/{i18n.en.ts,i18n.de.ts}` · `scripts/test-web-ux-upgrades.ts` · `docs/{repo-map.md,decision-log.md,agent-journal.md}`.

## 03/10/2026 (12) — #4 Cổng tĩnh: allowlist `setInterval` toàn `bot/src` (so hai chiều)

- 🎯 **Vì sao**: sau khi gom 5 vòng dọn RAM về `sweeper.js`, quyết định "việc dọn/trạng thái trong RAM không tự dựng timer" chỉ sống trong tài liệu — chỉ cần một module mới gọi `setInterval` là lùi kiến trúc mà không ai thấy.
- 🛡️ **`scripts/check-timer-allowlist.cjs` (MỚI)**: quét `bot/src/**` (86 file), định danh mỗi `setInterval` bằng **TÊN BIẾN được gán** (`presenceInterval`, `timer`, `slowInterval`, `timers.push(…)` → `<push>`, trần → `<anon>`) — không theo số dòng vì số dòng trôi mỗi lần sửa. Hợp đồng **HAI CHIỀU**: (1) timer trong code phải có trong allowlist; (2) mục trong allowlist phải còn trong code ⇒ "xoá 1 rồi thêm 1 trong cùng file" vẫn bị bắt. 21 timer / 12 file, **mỗi mục bắt buộc kèm lý do**; `sweeper.js` là nơi DUY NHẤT được phép thêm timer.
- 🧠 **Máy trạng thái thay regex**: bot có rất nhiều URL trong chuỗi (`https://…`). Regex `//[^\n]*` sẽ nuốt phần còn lại của dòng ⇒ cổng BỎ SÓT một `setInterval` thật nằm sau URL. `blankComments()` đi qua chuỗi `"` `'` `` ` `` và escape, giữ nguyên độ dài + số dòng.
- 🧪 **Self-test 8/8**: nguồn thật sạch; comment giải thích luật không tính; chuỗi `https://` cùng dòng **vẫn bắt được** timer; timer mới trong file đã có allowlist; file mới chưa có allowlist; đổi tên/xoá timer (2 lỗi hai chiều); timer trần lặp lần 2 (đánh số thứ tự); dùng `registerSweep` thì không cần khai.
- 🪤 **Lỗi tự làm rồi bắt được**: bản đầu suy tên sai (cắt `head.split("\n").slice(-1)` luôn ra chuỗi rỗng) khiến **mọi** timer thành `<anon>` → cổng báo 40 lỗi. Đã sửa + siết: khi một tên lặp thì đánh số thứ tự cho **tất cả** bản sao (`<push>#1`, `<push>#2`) thay vì cái đầu không hậu tố.
- 🔌 **Wiring**: CI job `lint` thêm step `node scripts/check-timer-allowlist.cjs --self-test`; `AGENTS.md` mục 4 thêm dòng; `docs/repo-map.md` (6 cổng) + `docs/cron-migration.md` mục riêng; `docs/decision-log.md` thêm quyết định.
- 📁 File đụng (7): `scripts/check-timer-allowlist.cjs` (mới) · `.github/workflows/ci.yml` · `AGENTS.md` · `docs/{cron-migration.md,repo-map.md,decision-log.md,agent-journal.md}`.
- ▶️ Tiếp theo: deploy bot trên VPS qua `/deploy` (pull → 4 lớp → `pm2 restart protogon-bot`) — sandbox không tới VPS.

## 03/10/2026 (11) — #4 Gom 5 vòng dọn RAM về 1 sweep chung + cổng tĩnh chặn cron vượt ranh giới

- 🎯 **Vì sao (3 việc người dùng chỉ định)**: (1) gom 5 `setInterval` dọn RAM về 1; (2) xác minh cron đã lên production; (3) cổng tĩnh chặn cron mutation vượt ranh giới.
- 🧩 **Task A — `bot/src/sweeper.js` (MỚI)**: `registerSweep(tên, fn, chuKỳ)` + MỘT timer `TICK_MS = 20s` (nhịp nhỏ nhất = antinuke) + cổng đếm hạn để **mỗi việc giữ chu kỳ thật** (5p vẫn 5p +≤20s, 1h vẫn 1h). 5 module (`captchaStore`, `handlers/filters`, `handlers/interactionVerify`, `handlers/antinuke/index`, `altDetection`) bỏ `setInterval`, chỉ đăng ký việc dọn; `index.js` gọi `startSweeper()` **một lần** sau khi client sẵn sàng. Lỗi mỗi việc bọc riêng in `[sweeper:<tên>]`. Không gộp về 1 chu kỳ chung vì trễ 5 phút ở nhánh mở khoá/reset heat là trễ hành vi thật.
- 🧪 **`scripts/test-sweeper.cjs` (MỚI, 38 case)**: engine (đếm hạn, lỗi không nuốt/không chặn việc sau, `startSweeper` idempotent và chỉ 1 timer, `unref`), hành vi thật (`sweepExpiredCaptchas`, `sweepVoiceIpMap`), chặn hồi quy kiến trúc (5 file không được còn `setInterval`, chu kỳ 20s/5p/5p/5p/1h, `index.js` gọi `startSweeper`). **Số suite 85 → 86**: sửa CẢ HAI `.opencode/plugins/guardrails.js` (`CONTRACT_SUITES = 86`) + `AGENTS.md`.
- 🧹 **Sửa test cũ**: `test-antinuke-orchestrator.cjs` bắt callback qua `global.setInterval` → nay mock `../../sweeper` và bắn `registerSweep` (43 pass).
- 🛡️ **Task C — `scripts/check-cron-boundary.cjs` (MỚI)**: 7 luật cho MỌI cron trong `crons.ts` — phải `internalMutation`; không `botKey`; không `ctx.runQuery/runMutation/runAfter/scheduler/asyncWork` + không `api.*/internal.*`; không `fetch`/`ctx.storage`/`require`/`process.env`; chỉ ghi `guilds` và **chỉ ghi field trong allowlist kèm lý do** (ghi `undefined` = nhả quyền sở hữu, được); key `[k]:` fail; `crons.ts` rỗng fail. Danh sách field bot tự ghi **suy từ code** (`collectConfigWrites` trên `bot_writes.ts` + `bot_writes/*.ts`) = 52 field.
- 🔍 **Điểm mù thật phát hiện khi viết cổng**: `collectConfigWrites` bỏ qua im lặng mọi handler có tham số destructuring (`export async function X(ctx, { botKey, guildId, at })`) vì brace-matching bắt nhầm `{...}` của tham số làm thân hàm ⇒ `botSetReportAtHandler` (ghi `lastReportAt`) **chưa từng được phân tích**. Sửa bằng cách dùng `findExportedFunction` (đã có sẵn trong file). Hệ quả đo được: cổng tín hiệu cấu hình nhận ra **9** mutation bot-side tự xoá cache thay vì 4 (vẫn xanh) và cổng cron bảo vệ 52 field thay vì 23.
- ✅ **Self-test cổng cron**: **11/11** — dựng lại trên nguồn THẬT: gọi `ctx.runMutation`, nhận `botKey`, gọi `fetch` Discord, ghi field bot tự ghi (`lastReportAt`), ghi field lạ, ghi bảng khác, key động `[k]`, patch theo id mà không có `query("guilds")`, đổi `internalMutation`→`mutation`, xoá sạch `crons.ts`; thêm case chứng minh cổng **không bị COMMENT lừa** (đúng bài học cổng tín hiệu cấu hình).
- 🔌 **Wiring**: CI job `lint` thêm step `node scripts/check-cron-boundary.cjs --self-test`; `AGENTS.md` mục 4 thêm dòng kiểm chứng; `docs/repo-map.md` thêm `sweeper.js` + cổng thứ 5.
- ✅ **Kiểm chứng**: `bun run test` **86/86** (119,9s, `SKIP_BROWSER_TESTS=1` — sandbox không có Chromium) · `test:ts` **21/21** (4,3s) · `bun tsc -b --noEmit` · `bun run lint` · `format:check` · repo-map (15 trang, 41 convex, **43** module bot) · convex-contract (103 call, 410 exports) · settings-signal 129 field + self-test · cron-boundary + self-test · i18n. Suite chạy lể: sweeper **38/0** · settings-signal **33/0** · antinuke-orchestrator **43/0** · backup-pipeline **138/0** · daily-report **22/0** · tick **48/0**.
- ⚠️ **Task B — cron production: đẩy lên được, chưa tự đọc được lịch**: CI deploy của PR #41 ghi `✔ Deployed Convex functions to https://accomplished-chipmunk-74.convex.cloud` (`crons.ts` nằm trong gói push đó) ⇒ cron **đã được đăng ký** trên production. Sandbox **không** đọc được danh sách cron để tự khẳng định: CLI bản này không có `convex cron list`, `crons:list` không được backend expose, workspace không có `CONVEX_DEPLOY_KEY` (đã kiểm `freebuff-env list`). Cách kiểm chắc chắn: dashboard **Schedules → Cron Jobs** trên production — phải thấy `auto-backup-sweep` (1h) + `daily-report-sweep` (30p).
- 📁 File đụng (17): `bot/src/sweeper.js` (mới) · `bot/src/{captchaStore.js,altDetection.js,index.js,handlers/filters.js,handlers/interactionVerify.js,handlers/antinuke/index.js}` · `scripts/test-sweeper.cjs` (mới) · `scripts/check-cron-boundary.cjs` (mới) · `scripts/{check-settings-signal.cjs,test-antinuke-orchestrator.cjs}` · `.github/workflows/ci.yml` · `AGENTS.md` · `.opencode/plugins/guardrails.js` · `docs/{cron-migration.md,repo-map.md,decision-log.md,agent-journal.md}`.
- ▶️ Tiếp theo: deploy bot trên VPS qua `/deploy` (pull → 4 lớp → `pm2 restart protogon-bot`) — sandbox không tới VPS.

## 03/10/2026 (10) — #4 `setInterval` của bot sang Convex cron (chuyển 2/28, giữ 26 có lý do)

- 🎯 **Vì sao**: yêu cầu #4 — thay `setInterval` bằng cron Convex. Khảo sát **28** vòng `setInterval` thật trong `bot/src/` (grep bỏ `node_modules`, bỏ dòng comment).
- 💡 **Kết luận kiến trúc (đã ghi vào docs + comment)**: cron chỉ nhận job **không cần tiến trình bot**. 26/28 vòng đọc/ghi RAM của bot, gọi Discord/gateway, hoặc đọc đĩa VPS ⇒ **chuyển lên cron là chết lặng**, tệ hơn giữ nguyên. Bảng phân loại từng vòng: `docs/cron-migration.md`.
- ⏰ **Chuyển được 2 vòng** → `convex/crons.ts` (MỚI, 2 cron): `auto-backup-sweep` **1h** → `internal.backup.sweepDueAutoBackups` (thay `autoBackupInterval` + `backupJobs.autoBackupSweep`); `daily-report-sweep` **30p** → `internal.reports.sweepDueDailyReports` (thay `reportInterval` 15p).
- 🚩 **Mẫu chuyển đổi**: cron `internalMutation` chỉ **tính + đặt cờ** trên document `guilds`; bot đọc cờ TƯƠI qua batch tick `bot_tick:getPendingJobs` (không qua cache `getBotConfig` 30p) rồi thực thi + xoá cờ bằng mutation có sẵn. **Cờ còn nguyên = bot CHƯA xử lý** (offline / cấu hình vừa tắt) ⇒ lượt sau thử lại, không im lặng bỏ sót.
- 🧩 **Thay đổi cụ thể**: `convex/schema.ts` thêm `guilds.reportRequestedAt`; `convex/bot_writes/settings.ts` `botSetReportAt` xoá cờ; `convex/bot_tick.ts` trả thêm `reports`; `bot/src/handlers/dailyReport.js` tách `runDailyReportForGuild` + thêm `processReportJobs`; `bot/src/tick.js` nhận tham số `heat`, xử lý `jobs.reports` (bọc try/catch, log `[tick:reports]`), fallback gọi `runDailyReports`; `bot/src/index.js` xoá 2 vòng; `bot/src/backupJobs.js` + `handlers/backup.js` xoá hẳn `autoBackupSweep`.
- 🧪 **Test chặn hồi quy kiến trúc** (ràng buộc không được lùi về vòng quét trong bot): `test-backup-pipeline.cjs` +5 case (crons.ts có lịch, index.js không còn `autoBackupInterval`/`autoBackupSweep`, backupJobs.js không còn `autoBackupSweep`, sweep kế thừa `messageCount`, sweep bỏ qua claim) · `test-daily-report.cjs` +4 case (lịch 30p, index.js không `reportInterval`, ngưỡng 20h khớp 2 phía, `botSetReportAt` xoá cờ) · `test-backup-convex.ts` +11 case sweep (7 guild g1..g7) · `test-bot-tick-settings.ts` +3 case `jobs.reports` +7 case luật đặt cờ · `test-tick.cjs` +2 case (batch xử lý cờ; batch null → fallback vẫn chạy vòng báo cáo).
- ✅ **Kiểm chứng**: `bun run test` **85/85** (123,3s, `SKIP_BROWSER_TESTS=1` — sandbox không có Chromium, xem giới hạn) · `test:ts` **21/21** (4,4s) · `bun tsc -b --noEmit` · `bun run lint` (phải sửa 3 lỗi `no-unused-vars` trong mock `test-tick.cjs` → đổi tham số thành `_client,_store,_heat`) · `format:check` sạch (chạy SAU `bun run format`) · repo-map OK (15 trang, **41** convex — thêm dòng `crons.ts`) · convex-contract OK (103 call, 410 exports) · settings-signal 129 field + self-test PASS · i18n OK (1629 key). 5 suite sửa chạy lẻ: backup-pipeline **138/0** · backup-convex **87/87** · bot-tick-settings **40/40** · tick **48/0** · daily-report **22/0**. Codegen `bun convex dev --once` OK. `npx convex run backup:sweepDueAutoBackups '{}'` → `{"requested":0,"skippedInFlight":0}` · `reports:sweepDueDailyReports '{}'` → `{"flagged":0}`.
- ⚠️ **Giới hạn đã ghi trong docs**: `convex run` trên deployment dev chứng minh cron **callable**, KHÔNG chứng minh production đã lên lịch — phải xem `npx convex cron list` trên production (CI chạy `npx convex deploy` sau mỗi push `main`). Sandbox không có Chromium ⇒ `test-browser-contracts` (15 case, phạm vi preloader/SEO/redirect, không liên quan thay đổi này) KHÔNG chạy được ở đây — CI có Chromium sẽ chạy.
- 📁 File đụng (20): `convex/crons.ts` (mới) · `convex/{backup,reports,schema,bot_tick}.ts` · `convex/bot_writes/settings.ts` · `convex/_generated/api.d.ts` (codegen) · `bot/src/{index.js,tick.js,backupJobs.js,handlers/backup.js,handlers/dailyReport.js}` · `scripts/test-{backup-pipeline.cjs,backup-convex.ts,bot-tick-settings.ts,tick.cjs,daily-report.cjs}` · `docs/{cron-migration.md (mới),repo-map.md,decision-log.md,agent-journal.md}`.
- ⏳ **Deploy VPS**: sandbox không tới được VPS — chạy `/deploy` (pull → kiểm chứng đủ 4 lớp → `pm2 restart protogon-bot`). Lịch cron lên production qua CI.
- ▶️ Tiếp theo: xem nhánh dài hạn nào đáng giảm tiếp (ví dụ gom các vòng dọn RAM 5p về 1 `sweep` chung), hoặc đợt #6 tuỳ yêu cầu.

## 03/10/2026 (9) — #5 Tách `convex/bot_writes.ts` (75KB/1955 dòng) thành 10 module, giữ nguyên hợp đồng tên

- 🎯 **Vì sao**: 1955 dòng gánh 41 mutation bot gọi (cấu hình, antinuke/heat,
  backup/restore, ticket, auto-reply, metrics, ngôn ngữ) — sửa một nhánh phải cuộn
  cả nghìn dòng. Nay `bot_writes.ts` còn **336 dòng**.
- 🔒 **Giữ NGUYÊN 41 wrapper + validator trong `bot_writes.ts`** (bot gọi chuỗi
  `bot_writes:<fn>`, dashboard gọi `api.bot_writes.*`, `convex/backup_github.ts`
  gọi `api.bot_writes.botSetBackupGithub`), chỉ chuyển THÂN hàm sang module con
  export `XArgs`/`XHandler` — không dùng re-export.
- 🧩 **10 module mới**: `shared.ts` (TRIM_ODDS/TRIM_BATCH, TTL claim backup 600s +
  helper claim dùng chung cả `convex/altDetection.ts`) · `settings.ts` (6 fn) ·
  `antinuke.ts` (6) · `autoReplies.ts` (2) · `backup.ts` (7) · `restore.ts` (8) ·
  `tickets.ts` (8) · `modActions.ts` (1) · `metrics.ts` (1) · `language.ts` (2).
- ✅ **Chống trôi nội dung**: script tạm so TỪNG DÒNG 41 thân hàm + 10 helper với
  `git show HEAD:convex/bot_writes.ts` — 41/41 + 10 khớp, **0 dòng nội dung
  sai/thiếu**; script đã xoá trước commit.
- 🛡️ **Nâng cổng `check-settings-signal.cjs`**: wrapper `handler: XHandler` được
  giải sang module con (`derivedBotWriteSet`); không giải được handler → báo lỗi
  (cổng không mù); nhóm `bot_writes/*` được miễn LUẬT A vì LUẬT B phủ toàn nhóm;
  +3 self-test (**16 case PASS**). **RED-PROOF trên nguồn thật**: gỡ
  `"bot_writes:botClearHeatReset"` khỏi `CONFIG_WRITE_MUTATIONS` → FAIL đúng
  "thiếu trong CONFIG_WRITE_MUTATIONS của bot: bot_writes:botClearHeatReset" →
  khôi phục → xanh.
- 🧪 **Kiểm chứng**: `bun run test` **85/85** (118,6s) · `test:ts` **21/21** (4,1s)
  · tsc · lint · format:check sạch (chạy SAU format) · repo-map OK (15 trang,
  40 convex, 42 module bot — readdir không đệ quy nên `bot_writes/*` không thành
  mục riêng) · convex-contract OK (104 call, 408 exports) · settings-signal 129
  field khớp `CONFIG_WRITE_MUTATIONS` (+ module con) · 6 test tĩnh trỏ file con
  **33/0 · 14/0 · 28/0 · 68/0 · 9/0 · 289/0**. Codegen `bun convex dev --once` OK.
- 📁 File đụng (23): `convex/bot_writes.ts` · 10 module `convex/bot_writes/*.ts`
  (mới) · `convex/altDetection.ts` · `convex/_generated/api.d.ts` (codegen) ·
  `scripts/check-settings-signal.cjs` ·
  `scripts/test-{settings-signal,bot-contracts,module-defaults,security-hardening,web-contracts}.cjs`
  · `scripts/test-retention-caps.ts` · `scripts/test-bot-record-heat-batch.ts` ·
  `docs/repo-map.md` (thêm dòng `bot_writes/*`).
- ⏳ **Deploy VPS**: sandbox không tới được VPS — chạy `/deploy` (pull → kiểm
  chứng đủ 4 lớp → `pm2 restart protogon-bot`).
- ▶️ Tiếp theo: #4 chuyển `setInterval` sang Convex cron.

## 03/10/2026 (8) — #5 Tách `convex/guilds.ts` (99KB/2210 dòng) thành 4 module, giữ nguyên hợp đồng tên

- 🎯 **Vì sao**: file 99 KB gánh 26 function (cấu hình + sync phía bot + ảnh chào
  - xuất/nhập cấu hình) — sửa một nhánh phải cuộn cả nghìn dòng.
- 🔒 **Giữ NGUYÊN 26 wrapper + validator trong `guilds.ts`** (bot gọi chuỗi
  `guilds:<fn>`, dashboard gọi `api.guilds.*`), chỉ chuyển THÂN hàm sang module
  con export `XArgs`/`XHandler` — không dùng re-export (0 tiền lệ trong `convex/`).
  `guilds.ts` 2210 → **1315 dòng**.
- 🧩 **4 module mới**: `guilds/updateSettings.ts` (573 dòng — thân updateSettings +
  `cleanGreetingField` + vòng dọn ảnh) · `guilds/greetingImages.ts` (184 — trần
  8MB, `storageIdFromUrl`, `GREETING_IMAGE_SLOTS`, 3 handler ảnh chào) ·
  `guilds/botGuilds.ts` (243 — 7 handler phía bot: list/gone/stats/heartbeat +
  sync channels/roles/emojis) · `guilds/configPortability.ts` (86 — export/import
  cấu hình). `botSyncGuilds` CỐ Ý ở lại `guilds.ts` (có allowlist riêng ở cổng
  settings-signal).
- ✅ **Chống trôi nội dung**: script tạm so TỪNG DÒNG module mới với
  `git show HEAD:convex/guilds.ts` — mọi dòng lệch đều là scaffolding
  (import/header/signature/wrapper), **0 dòng nội dung sai/thiếu**; script đã xoá
  trước commit.
- 🛡️ **Nâng cổng `check-settings-signal.cjs`** cho code đã tách: quét ĐỆ QUY
  `convex/**` + nhận dạng helper `export (async) function X(` khi thân hàm THẬT SỰ
  gọi `ctx.db.patch|insert|replace(` (helper dựng object patch thuần không tính),
  +3 self-test (13/13 PASS). Chạy thật: 129 field, 9 mutation bot-side tự xoá cache,
  5 miễn trừ có lý do, `CONFIG_WRITE_MUTATIONS` khớp `bot_writes.ts`;
  `test-settings-signal` 33/0.
- ⚠️ **Sửa 1 cổng tĩnh đọc nguồn** (nói rõ, không nới lỏng):
  `test-convex-arg-contract.cjs` gặp `args: xArgs` thì hết đọc được validator →
  parser nay giải object export ở file con (`convex/guilds/*`); không tra được →
  set RỖNG để FAIL to. **RED-PROOF**: xoá `channels` khỏi `syncChannelsArgs` →
  FAIL đúng "guilds:syncChannels gửi channels nhưng validator không nhận";
  khôi phục xanh.
- 🧪 **Kiểm chứng**: `bun run test` **85/85** (115,1s) · `test:ts` **21/21** ·
  `bun convex dev --once` OK · tsc · lint · format:check sạch · repo-map OK
  (15 trang, 40 convex, 42 module bot) · convex-contract OK (104 call, 313
  exports) · settings-signal + self-test + test **33/0**.
- 📁 File đụng (13): `convex/guilds.ts` · 4 module `convex/guilds/*.ts` (mới) ·
  `convex/guildConfig.ts` · `convex/tickets.ts` (comment trỏ file mới) ·
  `convex/_generated/api.d.ts` (codegen) · `scripts/check-settings-signal.cjs` ·
  `scripts/test-convex-arg-contract.cjs` · `src/components/dashboard/WelcomePanel.tsx`
  (comment) · `docs/repo-map.md` (thêm dòng `guilds/*` + sửa số suite 82→85).
- ⏳ **Deploy VPS**: sandbox không tới được VPS — nếu production chưa pull từ
  #1–#6, chạy `/deploy` (pull → kiểm chứng đủ → `pm2 restart protogon-bot`).
- ▶️ Tiếp theo: #5 `convex/bot_writes.ts` (75KB/1955 dòng) → #4 chuyển
  `setInterval` sang Convex cron.

## 03/10/2026 (7) — #5 Tách `handlers/interactionCreate.js` (2551 dòng) thành 8 module, không đổi hành vi

- 🎯 **Vì sao**: file 103 KB gánh cả định tuyến nút/modal, luồng xác minh, lớp
  dẫn ticket và 20 lệnh slash — sửa một nhánh phải cuộn cả nghìn dòng.
- 🧩 **Tách theo nhóm chức năng**: `interactionVerify.js` (nút captcha DM +
  cổng alt khi verify) · `interactionTicketFlow.js` (nút/modal/`/ticket`) ·
  `interactionCommon.js` (`needPerm`) · `interactionCmdGeneral.js` (11 lệnh:
  report/research/ticket/ping/language/health/help/prefix/autoreply/badword/heat) ·
  `interactionCmdMod.js` (lock+lockCommand/antinuke+MODULES/mod) ·
  `interactionCmdCommunity.js` (giveaway/reactionrole + parsePairs) ·
  `interactionCmdBackup.js` (backup) · `interactionCmdSetup.js` (verify/setup/alt).
  Phụ thuộc một chiều, không vòng.
- 🔒 **`handlers/interactionCreate.js` còn ~135 dòng — GIỮ NGUYÊN export +
  MỌI `case "…"`**: test tĩnh đọc chính file này (`test-slash-command-contract`,
  `test-commands-flow-e2e`) nên routing vẫn nằm ở facade theo đúng cây lệnh.
- ✅ **Chứng minh không đổi hành vi (2 lớp)**: (1) script tạm so dòng gốc ↔
  module mới — 22/2552 dòng không khớp verbatim và ĐỀU được giải thích: 7
  call-site ticket thêm namespace `ticketFlow.`, 15 dòng bị prettier gộp khi
  thụt lề giảm (đối chiếu từng dòng — nội dung y nguyên); (2) 2 suite hành vi
  qua facade: interaction-create **185 PASS/0 FAIL** (182 → 185: +3 assert
  rate-limit DM / confirm no-member / alt fail-open) · ticket-interactions **95/0**.
- 🧪 **Kiểm chứng**: `bun run test` **85/85** (118,4s) · `test:ts` **21/21** ·
  tsc/lint/format sạch · repo-map OK (42 module bot) · convex-contract OK (104
  call) · coverage **95,16%** + sàn OK (facade 99,25 · ticket 97,67 · verify
  94,75) · mutation **20/20** · web-contracts **289 PASS** (file mới vẫn qua
  cổng signal-fetch).
- 🛡️ **RED-PROOF 4/4 cho các đích đổi**: (1) `verifyAttempts.get` → `lookup`
  → bot-contracts FAIL đúng check rate-limit; (2) ngưỡng 3→4 → assert "bấm quá
  3 lần" FAIL; (3) `count`→`counts` + `index`→`idx` trong interactionCmdBackup
  → 2 check hợp đồng option FAIL; (4) thu hẹp mock về đúng interactionCreate.js
  → suite interaction FAIL hàng loạt (mock family là load-bearing). Khôi phục xanh.
- 📁 File đụng: 8 module mới trong `bot/src/handlers/` · facade
  `handlers/interactionCreate.js` · `scripts/test-interaction-create.cjs` ·
  `scripts/test-ticket-interactions.cjs` · `scripts/test-bot-contracts.cjs` ·
  `scripts/check-coverage-floor.cjs` · `docs/repo-map.md` (+ nhật ký).
- ⏳ **Deploy VPS**: sandbox không tới được VPS — nếu production chưa pull từ
  #1–#6, chạy `/deploy` (pull → kiểm chứng đủ → `pm2 restart protogon-bot`).
- ▶️ Tiếp theo: #5 các đích còn lại (`convex/guilds.ts` 99KB · `bot_writes.ts`
  75KB) → #4 chuyển `setInterval` sang Convex cron.

## 02/10/2026 (6) — #5 Tách `handlers/backup.js` (2857 dòng) thành 8 module, không đổi hành vi

- 🎯 **Vì sao**: một file 114 KB gánh cả chụp snapshot, giải mã .msc, dựng lại server,
  import và vòng quét — sửa một nhánh phải đọc cả nghìn dòng, rủi ro lây chéo.
- 🧩 **Tách theo nhóm chức năng, module lá trước**: `backupMedia.js` (tải media +
  SSRF) · `backupCommon.js` (helper/trần dùng chung) · `backupNormalize.js` (chuẩn
  hoá .msc/.json + giải mã) · `backupCapture.js` (snapshot + runBackup) ·
  `backupRebuild.js` (dựng lại role/kênh/tin/emoji/sticker/thread/meta/ban/invite) ·
  `backupRestore.js` (dry-run + restoreCore + runRestore) · `backupImport.js` ·
  `backupJobs.js` (vòng quét/claim/auto/clone). Đồ thị phụ thuộc một chiều, không vòng.
- 🔒 **`handlers/backup.js` giữ nguyên ĐƯỜNG DẪN + HÌNH DẠNG export** (callable +
  đúng 35 khóa) — index.js/tick.js/localSnapshot.js và 2 mock theo chuỗi request
  `./handlers/backup` không phải đổi dòng nào.
- ✅ **Chứng minh không đổi hành vi (2 lớp)**: (1) script so hợp đồng export
  before/after — 35 khóa, kiểu khớp, default vẫn callable; (2) script so TỪNG dòng
  code cũ khớp verbatim trong module mới + không hàm nào bị định nghĩa trùng/thiếu.
- 🧪 **Kiểm chứng**: `bun run test` **85/85** (119,8s) · `test:ts` **21/21** ·
  tsc/lint/format sạch · repo-map OK (42 module bot) · convex-contract OK (104 call) ·
  coverage **95,05%** + sàn OK · mutation **20/20** · web-contracts **289 PASS** ·
  nhóm backup: pipeline **139** · import **102** · boost 43 · tick 46 · local-snapshot
  34 · restore-e2e 36 · security-hardening **67/67**.
- 🛡️ **RED-PROOF 2/2 cho 2 cổng tĩnh đổi đích**: gỡ `botRenewBackupClaim` khỏi
  `backupRestore.js` → FAIL đúng check lease; đổi `skipNotice = false` trong
  `backupCapture.js` → FAIL đúng check signature; khôi phục xanh lại.
- ⚠️ **Nói rõ đã đổi test tĩnh**: 2 chỗ đọc NGUỒN theo đường dẫn cũ được trỏ sang
  module mới (pipeline đọc cả chuỗi 9 file; security đọc `backupRestore.js`) — cùng
  ngữ nghĩa kiểm, không nới lỏng check.
- 📁 File đụng: 8 module mới trong `bot/src/` · `bot/src/handlers/backup.js` (facade)
  · `scripts/test-backup-pipeline.cjs` · `scripts/test-security-hardening.cjs` ·
  `docs/repo-map.md` (+ nhật ký).
- ▶️ Tiếp theo: #5 các đích còn lại (`interactionCreate.js` 103KB · `convex/guilds.ts`
  99KB · `bot_writes.ts` 75KB) → #4 chuyển `setInterval` sang Convex cron.

## 02/10/2026 (5) — #6 Lệnh `backup verify`: biết bản backup có khôi phục được không

- 🎯 **Vì sao**: người dùng chỉ thấy "đã lưu cùng lúc" và số role/kênh trên danh
  sách. Khi cần khôi phục sau nuke mới phát hiện bản đó hỏng (JSON cắt cụt,
  thiếu chunk, checksum lệch) — quá muộn. `audit-backups.cjs` đã tự dọn trên VPS
  nhưng KHÔNG có cách nào để người quản lý kiểm tra tại chỗ.
- ✨ **`backupAudit.verifyBackup(row)` (thuần hàm)**: bung JSON (z:/e:), **kiểm
  chunk đủ** (Convex ghép sẵn; thiếu → báo RÕ "thiếu chunk — bản này gồm N phần"
  thay vì "JSON hỏng" chung chung), **đếm THẬT** role/kênh/emoji/sticker/tin,
  so từng số với metadata đã lưu → `deviations`, và so checksum. `ok` = khôi
  phục được; `deviations` chỉ là CẢNH BÁO (bản vẫn khôi phục được nhưng số hiển
  thị sai). Kèm `formatVerifyReport()` trả các DÒNG chữ — một nguồn duy nhất, cả
  slash lẫn prefix dùng chung nên không lệch nhau.
- 🔒 **KHÔNG đụng guild**: lệnh chỉ `query` (không `mutation`), không tạo role/
  kênh — có test chốt "không gọi mutation nào".
- 🔌 **Đọc nội dung bằng `backup:botAuditBackups`** (đã có, kèm backupJson + checksum)
  chứ KHÔNG dùng `listGuild` (cố tình bỏ backupJson → verify sẽ vô nghĩa). Bổ sung
  `backupChunkCount` vào kết quả query để nói được "thiếu chunk".
- 🧩 **Hai lối vào như các subcommand khác**: `/backup verify index:<1..n>` (slash
  - bản dịch en-US/de) và `!backup verify <số>` (prefix), cập nhật cả dòng cú
    pháp "subcommand không hợp lệ" và `!help`.
- 🐛 **RED-PROOF bắt được guard CỦA CHÍNH MÌNH**: check "thông báo có `verify`"
  lấy cửa sổ 320 ký tự sau chuỗi → vô tình chứa `case "verify"` (xác minh thành
  viên) nằm ngay sau → guard luôn XANH dù thiếu. Đã đổi sang soi ĐÚNG dòng thông
  báo; gỡ `verify` khỏi thông báo → FAIL đúng chỗ.
- 🧪 **Kiểm chứng**: `test-backup-audit` **30/30** (20 → 30) · `test-interaction-create`
  **182 PASS/0 FAIL** (173 → 182: +7 nhánh verify +2 hợp đồng), RED-PROOF 2/2 ·
  `bun run test` **85/85** (119,1s) · `test:ts` **21/21** · tsc/lint/prettier sạch ·
  repo-map · convex-contract (104 call) · i18n/settings-signal self-test ·
  coverage **95,01%** + sàn OK (`interactionCreate.js` 95,53%) · mutation **20/20** ·
  `bun convex dev --once` OK.
- 📁 File đụng (8): `bot/src/backupAudit.js` · `bot/src/commands/{slash,localizations,prefix}.js`
  · `bot/src/handlers/interactionCreate.js` · `convex/backup.ts` ·
  `scripts/test-backup-audit.cjs` · `scripts/test-interaction-create.cjs` (+ nhật ký).
- ▶️ Tiếp theo: #5 tách monolith (`backup.js` 114KB · `interactionCreate.js` 103KB ·
  `convex/guilds.ts` 99KB · `bot_writes.ts` 75KB) → #4 chuyển `setInterval` sang Convex cron.

## 02/10/2026 (4) — CI đỏ lại: suite trình duyệt treo 300s vì lời chờ NGOÀI còn thiếu trần

- 🎯 **Triệu chứng**: run `36993470111` trên `main` (`9ff63f7`) — `test` ĐỎ,
  `84/85 suites pass`. Log: `❌ test-browser-contracts — THẤT BẠI (quá 300s, đã
giết nhóm tiến trình)`; lần xanh trước đó suite này chỉ **101,4s** (PR #34),
  các lần khác 91–107s → nhảy >300s là TREO, không phải chậm.
- 🔍 **Gốc rễ KHÔNG phải chậm — là các lời chờ ngoài CHƯA có trần.** Sự cố 01/10
  đã bọc trần `Cdp.send()` nhưng chỉ MỘT chỗ; vẫn còn 4 lời chờ khác chờ vô hạn:
  `Cdp.connect()` mở WebSocket DevTools, `fetch` tới `/json/new` (openPage) +
  `/json/list` (tìm cổng debug), và `server.listen` cổng tĩnh. Một trong số đó
  không bao giờ trả lời = cả suite đứng im, không test nào báo kết quả; trần
  300s của runner chỉ CHE lỗi (đúng bài học đã ghi ở entry (3)).
- 🧱 **`withCeiling(promise, ms, label)`** trong `test-browser-contracts.cjs`:
  timer THẬT (KHÔNG `AbortSignal.timeout()` — timer của nó bị `unref()`, đúng lúc
  lời chờ là thứ duy nhất giữ event loop thì trần KHÔNG cháy → chết im lặng).
  Áp cho cả 4 chỗ trên; lỗi mang nhãn tiếng người (`"DevTools /json/new không
xong trong 10000ms"`) để biết treo ở đâu.
- ⏱️ **Trần RIÊNG cho từng test** (`browserTest` bọc `{ timeout: 90s }`):
  node:test báo ĐÚNG TÊN test treo (`failureType: testTimeoutFailure`) và các
  test sau VẪN chạy, thay vì giết cả suite mà output dừng ở `ok 13`.
- 🧹 **Hai chỗ treo-nuốt-cuối**: (1) timer 20s trong `goto()` sống sót sau MỌI
  lần mở trang thành công → giữ event loop, suite thoát chậm; nay `unref` +
  `clearTimeout` ở `finally`. (2) `teardown()` chỉ `kill` Chromium rồi
  `server.close()` — WebSocket CDP + kết nối keep-alive còn mở thì node:test
  không thoát; nay `Cdp.dispose()` đóng socket (cả trong `Cdp.close()` finally)
  và `closeAllConnections()`.
- 🛡️ **Cổng chặn tái diễn — mục U** trong `test-web-contracts.cjs` (8 check):
  `withCeiling` dùng timer thật + không `AbortSignal.timeout`; `Cdp.connect`/
  `/json/new`/`/json/list`/`listen` đều có trần; mỗi test có `timeout`;
  `goto` dọn timer; `teardown` đóng socket. **289 PASS / 0 FAIL** (281 → 289).
  **RED-PROOF** 3/3: gỡ bọc `/json/new` + gỡ `timeout` per-test + gỡ
  `clearTimeout` → đúng 3 FAIL, khôi phục lại xanh.
- ⚠️ **Giới hạn phải nói rõ**: sandbox KHÔNG có Chromium nên không chạy được
  `test-browser-contracts` thật (skip bằng `SKIP_BROWSER_TESTS=1`); chỉ CI mới
  chứng minh được trong trình duyệt thật. Ở đây chứng minh bằng cổng tĩnh +
  RED-PROOF, không claim "đã chạy Chromium".
- 🧪 **Kiểm chứng**: tsc OK · lint OK · `format:check` OK · `bun run test`
  (SKIP_BROWSER_TESTS=1) **85/85** (120,4s) · `test:ts` **21/21** · repo-map OK ·
  convex-contract OK · check-i18n --self-test OK · settings-signal --self-test OK
  · web-contracts **289/0**.
- 📁 File đụng (3): `scripts/test-browser-contracts.cjs` ·
  `scripts/test-web-contracts.cjs` · `docs/agent-journal.md`.

## 02/10/2026 (3) — #3 Trần thời gian cho MỌI lời gọi ra ngoài + backoff có jitter

- 🎯 **Vì sao**: sự cố CI 02/10 treo vì `Cdp.send()` chờ browser MÃI. Cùng MẪU
  BỆNH còn nằm ở đường sống còn của bot: `ConvexHttpClient` **mặc định không có
  trần**, nên một lượt gọi Convex treo sẽ treo luôn luồng chống raid đang chờ nó.
  Trần của tầng trên chỉ che lỗi, không sửa được — bài học y hệt đợt sửa CDP.
- 🧱 **`bot/src/resilience.js` (mới)**: `withTimeout` · `fetchWithTimeout` ·
  `wrapFetch` · `backoffDelayMs` (exponential **full jitter**) · `resolveTimeoutMs`.
- 🔌 **Phủ hết đường Convex bằng MỘT dòng**: `ConvexHttpClient` nhận `fetch` tuỳ
  biến → truyền `wrapFetch(...)` là phủ **mọi** query/mutation/action, không phải
  sửa hàng trăm chỗ gọi. Lỗi quá hạn mang `code="ETIMEDOUT"` — **đúng mã mà
  `withRetry()` đã coi là đáng thử lại**, nên treo tự động trở thành "chậm rồi thử
  lại" mà không phải sửa gì thêm.
- 🐛 **Test bắt 2 bug thật, cả hai đều cùng một loại "chết im lặng"**:
  - `timer.unref()` trên chính timer timeout → khi nó là thứ duy nhất giữ event
    loop (đúng cảnh treo), Node **thoát trước khi timer cháy** — biến "treo có báo
    lỗi" thành "chết không dấu vết". ĐÃ BỎ `unref`.
  - `AbortSignal.timeout()` của Node cũng dùng timer **unref** → mắc y hệt. Nay
    tự dựng `AbortController` + timer thật, có `clear()` trong `finally`.
  - Quy ước ngược nhau có chủ đích: vòng lặp NỀN (metrics, tick) thì `unref` (việc
    thừa); trần thời gian thì KHÔNG (việc bắt buộc phải xảy ra). Đã ghi rõ trong code.
- 🐛 **Test cũng bắt lỗi ở chính cái test**: mock `convex/browser` ở
  `Module.prototype.load` KHÔNG BAO GIỜ trúng — tầng đó nhận **đường dẫn đã giải**
  (`…/node_modules/convex/dist/cjs/browser/index-node.js`), phải mock ở
  `Module._load` (nhận specifier thô). Mock im lặng không được dùng = test tưởng
  đang kiểm thứ thật.
- 🩹 **Vá 2 chỗ `fetch` phía Convex thiếu trần**: `convex/tickets.ts:441` (trước
  đây **không có option nào**) và `convex/backup_github.ts` (gist, 20s vì payload lớn).
- 🛡️ **Cổng chặn tái diễn** (mục T trong `test-web-contracts.cjs`): quét MỌI `fetch(`
  trong `bot/src` + `convex/` và đòi có `signal` — **khớp NGOẶC** chứ không đếm
  dòng, vì lời gọi fetch thật trải 20+ dòng (headers/body/signal) nên cửa sổ N
  dòng báo nhầm (đã dính). Kèm check `resilience.js` KHÔNG dùng
  `AbortSignal.timeout` nữa. **RED-PROOF**: gỡ `signal` khỏi `tickets.ts` → FAIL
  đúng dòng; gỡ wrapper khỏi `ConvexStore` → 2 FAIL.
- ⚡ **Suite nhanh hơn 40 lần**: test fallback 15s ban đầu _chờ thật_ hết trần mặc
  định → `test-resilience` mất **15,4s**. Tách quy tắc ra `resolveTimeoutMs()`
  để kiểm quy tắc thuần mà không phải chờ → **0,375s** (39 ca). CI bớt được 15s.
- ⚠️ **Giới hạn phải nói rõ**: mutation Convex KHÔNG idempotent, nên thử lại sau
  khi quá hạn có thể ghi hai lần. Thà vậy còn hơn treo mãi — rủi ro ghi lặp vốn
  đã tồn tại (withRetry đã thử lại khi lỗi mạng) và cửa sổ được đặt rộng (15s)
  để chỉ bắt TREO THẬT. Đặt `CONVEX_FETCH_TIMEOUT_MS` để chỉnh.
- ✅ **Kiểm chứng**: `test:coverage` **85/85** (128,3s) · `test:ts` **21/21** ·
  `test-resilience` **39** (sàn coverage mới `resilience.js: 90%`, đo được **94,5%**)
  · `test-web-contracts` **281** · mutation **20/20** · `tsc` · `eslint` ·
  `prettier` · repo-map · convex-contract · i18n --self-test ·
  settings-signal --self-test · gitleaks no leaks. `CONTRACT_SUITES` 84 → **85**.
- 📁 File đụng (10): `bot/src/resilience.js` (mới) · `bot/src/convex.js` ·
  `convex/{tickets,backup_github}.ts` · `scripts/test-resilience.cjs` (mới) ·
  `scripts/test-web-contracts.cjs` · `scripts/check-coverage-floor.cjs` ·
  `docs/repo-map.md` · `AGENTS.md` · `.opencode/plugins/guardrails.js`.

## 02/10/2026 (2) — #2 Tiền AI: bảng giá + hạn mức ngày + cổng độ chính xác

- 🎯 **Bắt đầu từ đâu**: #1 đã đo được `usage` nhưng chưa ai biết **tiền**. Câu
  hỏi "tháng này OpenAI tốn bao nhiêu" trước đây không có cách trả lời nào ngoài
  việc mở dashboard của nhà cung cấp và đoán xem lượt gọi nào là của bot.
- 💰 **`bot/src/aiPricing.js` — 3 nguyên tắc, đều là bài học từ lỗi im lặng**:
  - **Giá KHÔNG rõ thì KHÔNG phải 0.** Gateway tùy chỉnh trả `known:false` +
    `usd:null`. Vì 0 trông y hệt "miễn phí": nó làm báo cáo sai lệch VÀ làm hạn
    mức **không bao giờ kích hoạt**. Có **RED-PROOF**: điền 0 cho gateway → FAIL đúng.
  - **Free tier CÓ HẠN.** Ghi rõ hạn mức (Kira 30M token/ngày…) để lúc hết hạn
    mức ta biết đang đi qua ranh giới đó, không tưởng vẫn miễn phí.
  - **Vượt hạn mức KHÔNG được làm hỏng chống raid.** Hành động khi vượt là **hạ
    provider trả phí xuống cuối chuỗi** (soft penalty, y hệt cooldown sức khoẻ),
    KHÔNG phải từ chối gọi. Chặn cứng sẽ biến "hết tiền" thành "mất chống raid".
- 🐛 **Test bắt 1 lỗ hổng thật**: `estimateCost(label, usage = {})` — giá trị mặc
  định chỉ áp dụng cho `undefined`, gặp `null` **ném TypeError NGAY TẠI CHỮ KÝ**,
  tức ngoài mọi `try/catch` bên trong. Đếm tiền phải chịu được dữ liệu rác từ
  gateway. Đã tách destructure ra trong thân hàm. (`dayKey()` cũng vậy: `toISOString`
  ném `RangeError` với ts rác, mà nó được gọi TỪ `rollover` trước mọi try/catch.)
- 📊 **Cổng hồi quy prompt (offline, chạy được trong CI)**:
  - **Ngân sách prompt 8.000 ký tự.** Trước #2, dán một đoạn corpus vào prompt là
    hàng trăm nghìn token mỗi lượt — tức tiền tăng gấp vài lần mà CI vẫn xanh.
    **RED-PROOF**: hạ trần xuống 2.000 → FAIL đúng chỗ.
  - Chốt `maxTokens` có trần (≤512) + prompt phải giữ mệnh lệnh chống phạt nhầm.
  - `test-ai-accuracy.cjs`: 40 → **44** ca.
- 🔴 **Phát hiện quan trọng khi làm cổng độ chính xác: đo SAI BẢN CHẤT.**
  `test-ai-raid-eval.mjs` chạy **trên key thật**. Tôi cắm cổng "accuracy ≥
  baseline" rồi chạy thử → **2/6**, có vẻ AI tụt chính xác. Hoá ra **4/6 case rơi
  vào `offline`** (không provider nào trả lời: 429/hết hạn mức khi tôi bấm liên
  tục vài chục lượt). Đó là tín hiệu **HẠ TẦNG**, không phải độ chính xác — và nó
  không phải thứ mã của ta kiểm soát. Sửa:
  - Tách `offlineCount` khỏi `pass`/`fail`; độ chính xác chỉ tính trên **các ca
    thật sự có câu trả lời**; availability báo riêng.
  - Cổng **CẢNH BÁO mặc định**, chỉ chặt khi `AI_EVAL_GATE=1`. Cổng cứng phụ thuộc
    chuỗi provider bên ngoài = đỏ oan.
  - Baseline ghi **6/6** (số case thật của file) + trần trễ 12s. Lần đầu tôi viết
    `8/9` — **đoán mò**, đã sửa theo số đo thật.
  - `ci.yml` thêm bước chạy eval live, **bỏ qua** khi thiếu key secret.
- 🧪 **Test**: `scripts/test-ai-cost.cjs` (mới) — **36 ca**, sàn coverage riêng
  `aiPricing.js: 90%` (đo được **92,2%**). Tiền là thứ sai âm thầm nên có sàn riêng.
  Cập nhật `CONTRACT_SUITES` 83 → **84** ở **CẢ** `guardrails.js` lẫn `AGENTS.md`.
- 📈 **Dashboard**: card "Sức khỏe AI" giờ hiện chi AI hôm nay / hạn mức, chip chi
  tiết từng provider (lượt · token · tiền, ghi rõ **"chưa biết giá"** thay vì
  $0), cảnh báo vượt hạn mức và nhắc ngày rà bảng giá. Đủ bản dịch vi/en/de.
- ✅ **Kiểm chứng**: `test:coverage` **84/84** (128,5s) · `test:ts` **21/21** ·
  `test-ai-cost` 36 · `test-ai-accuracy` 44 · `test-web-contracts` **276** ·
  mutation **20/20** · `tsc` · `eslint` · `prettier` · repo-map · convex-contract ·
  i18n --self-test · settings-signal --self-test · gitleaks no leaks.
- 📁 File đụng (12): `bot/src/aiPricing.js` (mới) · `bot/src/ai.js` ·
  `convex/schema.ts` · `src/pages/Admin.tsx` · `src/lib/i18n.{en,de}.ts` ·
  `scripts/test-ai-cost.cjs` (mới) · `scripts/test-ai-accuracy.cjs` ·
  `scripts/test-ai-raid-eval.mjs` · `scripts/test-web-contracts.cjs` ·
  `scripts/check-coverage-floor.cjs` · `.github/workflows/ci.yml` ·
  `docs/repo-map.md` · `AGENTS.md` · `.opencode/plugins/guardrails.js`.

## 02/10/2026 — #1 Observability: đồng hồ hệ thống + log có mã (nền cho #2/#3)

- 🎯 **Vì sao làm trước**: repo có **không một số đo nào** — `rg "prom-client|metrics|
opentelemetry" bot/src/ convex/` → 0 hit. Mọi lần chẩn đoán phải bắt đầu bằng
  đoán. Đợt sửa CI vừa rồi là ví dụ đắt giá: log dừng im, phải tải log về đọc tay.
  Chọn #1 làm nền vì #2/#3/#6 đều cần telemetry để biết mình có ăn không.
- 📐 **Quyết định kiến trúc (user chọn)**: `prom-client` (dep chuẩn, không tự chế
  registry) · lưu **cả hai**: in `/metrics` ra stdout + đẩy lên Convex cho
  dashboard · log **dual-write**: giữ dòng text cũ (không phá gì đang đọc) và
  thêm dòng JSON có tiền tố lọc được.
- 🧱 **Bốn file mới, tách bạch để test hermetic**:
  - `bot/src/metrics.js` — thư viện thuần (không discord.js/Convex).
  - `bot/src/metricsRuntime.js` — lắp ráp: đo RAM/quy mô server, in stdout, đẩy
    Convex. Tách riêng nên `index.js` chỉ gọi MỘT hàm và test được không cần login.
  - `bot/src/logId.js` — `AsyncLocalStorage` gắn mã việc; `withId()` bọc xử lý
    interaction nên code cũ cũng được gắn miễn phí, không phải sửa từng chỗ log.
  - `scripts/test-metrics.cjs` — 56 ca (suite thứ 83; đã sửa CONTRACT_SUITES 82→83
    ở **CẢ** `guardrails.js` lẫn `AGENTS.md`).
- 🔴 **Bẫy suýt làm hỏng cả hệ thống đo: parse `getMetricsAsJSON()`**. prom-client
  trả histogram **theo từng bucket** (mỗi bucket một dòng JSON, có `value` chứ
  KHÔNG có `count`/`sum`), và counter đặt nhãn ở tầng MetricObject chứ không ở
  từng value. Đọc sai chỗ đó cho ra snapshot **RỗNG mà không báo lỗi** — số đo rỗng
  nhìn y hệt “bot chưa làm gì”, tức im lặng đúng kiểu nguy hiểm nhất. Vì vậy
  `snapshot()` **tự tích luỹ** (Map `agg`), chỉ đẩy `registry.metrics()` cho
  `/metrics`. Có check tĩnh trong `test-web-contracts.cjs` chặn quay lại.
- 🐛 **Test bắt được 2 bug THẬT trong code của chính lần này** (đáng ghi — đều là
  kiểu lỗi im lặng):
  - `cache.reduce(...)` ném vì `client.guilds.cache` là `Map` trong test (chỉ
    `Collection` của discord.js mới có `reduce`) → `members` + `uptime` **biến mất
    im lặng**, và vì chung một `try` nên mất luôn các gauge phía sau. Nay mỗi
    gauge một `try` riêng + duyệt `.values()` (chạy được với cả hai).
  - `stop()` truyền **hàm dừng** vào `clearInterval` — `clearInterval` với một hàm
    là **NO-OP** → vòng đẩy số đuoãng sống mãi sau khi bot đã thoát. Tách `timers`
    và `stoppers`.
  - Sai lầm khi viết test: kỳ vọng `+1` mẫu cuối trong khi `pushesAfterStop` đã đo
    **sau** `stop()` nên đã gồm mẫu đó → tưởng code hỏng trong khi code đúng.
- 🧪 **Đo tập trung, không rải**: `withRetry()` trong `convex.js` là **chỗ duy
  nhất** mọi lời gọi Convex đi qua → một số đo phủ hết (kèm `outcome="retry"` tách
  riêng khỏi ok/error, vì “chậm nhưng không hỏng” không được chôn vào nhóm lỗi).
  `ai.js` bọc `chatOne` thay vì chèn đo vào 4 nhánh return (chèn vào từng nhánh là
  chỗ sót chắc chắn, và sót ở đó là **mất số liệu tiền** — #2 sẽ dùng).
- 🛡️ **Không đo được thứ đáng giao**: ba tầng bảo vệ — `never throw` mọi lời gọi
  đo; trần cardinality (500 cặp nhãn) chống nhãn động phình RAM; mutation
  `botRecordMetrics` có `botKey` + tự dọn lịch sử (trần 576 mẫu). Dashboard chỉ
  chủ bot xem (cùng lý do `getHostHealth`) vì đây là bản đồ hạ tầng của bot.
- ✅ **Kiểm chứng**: `test:coverage` **83/83** (124,0s) · `test:ts` **21/21** ·
  `tsc -b --noEmit` · `eslint` · `prettier --check` · repo-map · convex-contract ·
  i18n --self-test · settings-signal --self-test · `gitleaks git` toàn lịch sử →
  no leaks. Coverage: `metrics.js` 95,2% · `metricsRuntime.js` 92,5% ·
  `logId.js` 93,8% (trước khi test là **0%** — đã viết thêm vì repo này coi
  engine không test là nợ).
- ⚠️ **Còn lại**: dashboard mới hiện độ trễ TB (`sum/count`), **không phải p95** —
  p95 cần giữ toàn bộ bucket (vài chục lần khoá hơn) nên nâng schema sau, đừng
  ước lượng từ trung bình. Số đo chưa có lịch sử kiểu sparkline dù query đã có
  sẵn (`getMetricsHistory`).
- 📁 File đụng (16): `bot/src/{metrics,metricsRuntime,logId}.js` (mới) ·
  `bot/src/{index,convex,ai}.js` · `bot/package.json` + `bot/bun.lock` ·
  `convex/{schema,status,bot_writes}.ts` · `src/pages/Admin.tsx` ·
  `src/lib/i18n.{en,de}.ts` · `scripts/test-metrics.cjs` (mới) ·
  `scripts/test-web-contracts.cjs` · `docs/repo-map.md` · `AGENTS.md` ·
  `.opencode/plugins/guardrails.js`.

## 01/10/2026 (4) — CI đỏ: 9 dương tính gitleaks + suite trình duyệt treo vô hạn

- 🎯 **Cách làm**: user gửi 2 run đỏ. #286 (`security`, 40s) và #285 (`test`, 4m2s).
  Tải log CI, tái hiện từng lỗi bằng `gitleaks 8.24.3` tải về `/tmp` (không tin bản
  cài sẵn — CI chạy bản khác) + đọc source để tìm gốc rẅ thay vì nâng trần.
- 🔴 **Lỗi 1 — gitleaks quét TOÀN BỘ lịch sử, lộ 9 dương tính CŨ.** Run #286 là
  `workflow_dispatch` nên không có diff mới; 9 hit đều từ commit cũ. Đã mở từng
  file gốc trong git kiểm tra: **không có credential thật** — 6× snowflake mẫu
  trong file test, 1× khoá gõ tay trong test, 1× token RUM 32 hex của
  Cloudflare (token beacon thật dài 40 ký tự). Fix đúng là **allowlist hẹp theo
  GIÁ TRỊ + đường dẫn**, không phải tắt rule.
  - 🔴 **Bẫy nguy hiểm — `useDefault = true` trong `.gitleaks.toml`**: bỏ dòng này
    thì gitleaks hiểu config là bộ rule **hoàn chỉnh mới** → **chạy 0 rule** → báo
    `"no leaks found"` dù repo có secret thật. Đã tái hiện bằng RED-PROOF: dán
    một `discord_client_id` 18 chữ số giả vào file test → không có `useDefault`
    thì im lặng, có thì bắt. Nay có check riêng trong `test-web-contracts.cjs`
    canh.
  - 🔴 **Bẫy thứ hai — `gitleaks --config <path>` hành xử KHÁC auto-discover**:
    test allowlist bằng cờ `--config` cho kết quả sai. Phải đặt `.gitleaks.toml`
    cạnh file rồi chạy `gitleaks dir .` / `gitleaks git .` đúng như CI.
- 🔴 **Lỗi 2 — gốc rẻ thật của `test-browser-contracts` treo KHÔNG phải chậm.**
  Lịch sử: 87s → 91s → 98s → 100s (xanh) rồi 2 lần >120s (đỏ), nâng trần 300s
  vẫn đỏ. `class Cdp.send()` tạo `new Promise`, lưu vào `this.pending` và **chờ
  browser trả lời mãi** — không timeout, không dọn entry. Renderer treo (tab
  crash, `awaitPromise` bám promise không settle, request bị chặn) là **cả suite
  đứng im**, không test nào báo kết quả; log CI dừng im ở `ok 5 - E.` đúng triệu
  chứng. Trần của runner chỉ **che** lỗi, không phải lỗi.
  - Fix tận gốc: `Cdp.send(method, params, timeoutMs = CDP_COMMAND_TIMEOUT_MS)`
    có `setTimeout` → reject kèm **tên lệnh** (`CDP "Page.navigate" không trả lời
trong 30000ms`), dọn `this.pending.delete(id)` để map không phình, `timer
.unref()` để không giữ event loop. `Page.close()` dùng trần 5s vì
    `t.after(() => page.close())` treo hook after thì node:test chờ mãi.
    Biến `CDP_COMMAND_TIMEOUT_MS` đọc từ env để CI chỉnh được không cần sửa code.
  - Đồng thời **xoá 1 assert nhân đôi nguyên dòng** (`snaps.role === "status"`) —
    chạy hai lần cho cùng kết quả, chỉ làm chậm và gây hiểu nhầm là còn ca thứ hai.
- 🧪 **Test chặn tái diễn**: 4 check mới trong `test-web-contracts.cjs` (mục Q.3) —
  `Cdp.send()` có trần + dọn `pending`, `Page.close()` có trần ngắn, và không có
  assert lặp nguyên dòng. **253 PASS / 0 FAIL**. **RED-PROOF** cả 4: gỡ trần
  `Page.close` → FAIL đúng chỗ; nhân đôi assert → FAIL đúng chỗ; gỡ trần
  `Cdp.send` → 2 FAIL; rồi hoàn nguyên.
  - Sai lầm trong lúc làm (đã sửa trong chính cái check): regex neo
    `Page\.close",\s*\d+` **FAIL giả** vì sau dấu phẩy là `{}` chứ không phải số;
    check assert-lặp đếm theo dòng nên **báo động giả** với 2 assert khác nhau
    nằm cạnh nhau. Đã đổi sang đếm assert **trọn một dòng** rồi mới so trùng.
  - 😬 **Tự bắn vào chân mình ngay trong commit đó**: mô tả RED-PROOF ở trên, tôi
    viết luôn giá trị giả vào nhật ký → job `security` **đỏ sau 17s**, bắt đúng
    `discord-client-id` ở `docs/agent-journal.md:21`. Bài học: **không dán giá trị
    hình dạng credential vào tài liệu** — ghi "một client id 18 chữ số giả" là đủ,
    và đừng "vá" bằng cách thêm allowlist cho file tài liệu. Nay có check tĩnh
    trong `test-web-contracts.cjs` quét `docs/*.md` cho client id dạng số để bắt
    ngay ở `bun run test`, không phải đợi CI.
- ✅ **Kiểm chứng**: `bun run test` **82/82** (118,3s) · `test:ts` **21/21** ·
  `tsc -b --noEmit` exit 0 · `eslint` exit 0 · `prettier --check` OK · repo-map ·
  convex-contract · check-i18n --self-test · settings-signal --self-test.
  `gitleaks git --exit-code 1` toàn lịch sử (424 commit) → **no leaks, exit 0**.
- ⚠️ **Còn giới hạn**: sandbox **không có Chromium** nên không chạy được
  `test-browser-contracts` thật → bù bằng check tĩnh. Chỉ CI mới chứng minh được
  trần CDP có tác dụng. Trần suite vẫn giữ 300s trong `ci.yml` như biên an toàn.
- 📁 File đụng (3): `.gitleaks.toml` (mới) · `.github/workflows/ci.yml` ·
  `scripts/test-browser-contracts.cjs` · `scripts/test-web-contracts.cjs` ·
  `docs/agent-journal.md`.

## 01/10/2026 (3) — Rà bản dịch: 1 lớp lọt tiếng Việt ra UI + 14 key chết

- 🧭 **Cách làm**: chạy `check-i18n.cjs` (gate chính thức) rồi so **sâu hơn gate** vì gate
  chỉ kiểm "key dùng có bản EN". Audit bổ sung bằng script tạm: parity placeholder
  VI/EN/DE, bản dịch rỗng, EN/DE còn nguyên tiếng Việt, key chết, nhãn dữ liệu dựng
  động (`constants.ts`/`navItems.ts`/`riskExplain.ts`), quét tay `toast`/`confirm`/
  `throw`/thuộc tính JSX. Script tạm đã xoá sau khi dùng.
- ✅ **Kết quả audit: bản dịch KHÔNG thiếu sót.** 2037 key, **0** lệch placeholder,
  **0** bản dịch rỗng, **0** EN/DE còn tiếng Việt, **0** key DE mồ côi, **0** thuộc
  tính JSX chưa bọc `translate()`, nhãn `riskExplain` dựng động đủ cả hai. Nội dung
  tự chứa (`featuresContent`/`legalContent`) cân bằng vi/en/de.
  - Hai cảnh báo ban đầu hoá ra **báo nhầm**: "DE trùng EN" 19 mục đều là từ đồng
    văn Đức (Forum, Online, Text, Status, Name, Dashboard…); "placeholder lạ" là
    placeholder có tên hợp lệ (`{user}`, `{number}`…). `convexUrl.ts` có 2 chuỗi
    tiếng Việt trong `throw` nhưng là guard fail-closed cho **dev**, không lên UI.
- 🔴 **1. Lớp lọt thật: lỗi từ backend hiện THÔ, không qua `translate()`** —
  `convex/hidden.ts` ghi chuỗi fallback `"Lỗi không xác định"` vào DB (`postError` /
  `dmError`), còn `ReactionRolesPanel` / `GiveawayPanel` / `DmPanel` render giá trị
  thô → khi backend rơi về fallback, người dùng EN/DE đọc **tiếng Việt giữa giao
  diện đã dịch**. Nhãn xung quanh thì có dịch, nên lỗi này rất dễ lọt. Nay bọc
  `translate()` ở cả ba; an toàn với **mọi** chuỗi vì `translate()` trả nguyên bản
  khi không có key, nên lỗi tiếng Anh/kỹ thuật từ Discord vẫn hiện như cũ.
- 🧹 **Dọn 14 key dịch chết** (EN + DE, tàn dư của UI đã xoá: trang trạng thái hệ
  thống, bảng đổi ngôn ngữ cũ, định dạng lỗi OAuth cũ). Cảnh báo "bản dịch không còn
  xuất hiện trong code" của gate nay về 0.
  - Bẫy suýt gây hại: key `"Lỗi không xác định"` **đã từng bị xoá nhầm** vì script
    quét `src/` không thấy — nó đến từ `convex/`. Vì đã bọc `translate()` nên phải
    **khôi phục** lại key. Đây cũng là lý do không nên xoá key hàng loạt bằng script
    chỉ nhìn `src/`.
  - Script phát hiện key chết cũng từng **báo nhầm 2 key** (`\n` trong key: code giữ
    dạng escape, từ điển là newline thật) → phải thử cả hai dạng trước khi kết
    luận chết.
- 🧪 **Test chặn tái diễn**: 5 check mới trong `test-web-contracts.cjs` (245 PASS / 0
  FAIL) — 3 panel phải bọc `translate()` cho lỗi backend, và key
  `"Lỗi không xác định"` phải còn trong **cả hai** từ điển. **RED-PROOF**: đảo về hành
  vi cũ → 2 FAIL đúng chỗ, rồi hoàn nguyên.
- ✅ **Kiểm chứng**: `bun run test` **82/82** (118,9s) · `test:ts` **21/21** · `tsc -b
--noEmit` exit 0 · `eslint` exit 0 · `prettier --check` OK · `check-i18n` 0 FAIL
  (2023 key EN · 2023 DE) + `--self-test` PASS · repo-map · convex-contract ·
  settings-signal --self-test. Từ điển rút 2037 → 2023 key.
- 📁 File đụng (10): `src/lib/i18n.{en,de}{,.panels,.labels}.ts` ·
  `src/components/dashboard/{DmPanel,GiveawayPanel,ReactionRolesPanel}.tsx` ·
  `scripts/test-web-contracts.cjs` · `docs/agent-journal.md`.

## 01/10/2026 (2) — Quét web UI `src/`: 3 lỗi thật + dọn 11 mục chết

- 🧭 **Cách làm**: đọc toàn bộ `src/` (142 file, 37.7k dòng), quét theo pattern lỗi React
  (effect phụ thuộc, rò timer, nuốt lỗi, thiếu validate), đo code chết bằng script đếm
  export không ai import. Mỗi lỗi tái hiện bằng source thật trước khi sửa.
- 🔴 **1. Mất sạch thay đổi chưa lưu khi bấm sang panel khác** — `GuildPage.goToSection`
  gọi `confirmLeave()` trước khi đổi panel, nhưng **CHỈ `SettingsPanel`** gọi
  `useUnsavedChanges` → `dirtyPanels` luôn rỗng với mọi panel khác → `confirmLeave()`
  trả `true` ngay. Người dùng soạn tin chào mừng / danh sách trắng rồi bấm sang tab
  khác là **mất trắng, không hề được hỏi** — đúng lớp lỗi mà `lib/useUnsavedChanges.ts`
  sinh ra để chặn nhưng chỉ nối được một nút. Nay nối thêm `WhitelistPanel` +
  3 nhóm nháp trong `WelcomePanel` (embed chào/tạm biệt, DM, autorole).
- 🔴 **2. `AutoModPanel` lưu hỏng thì UI mãi hiện giá trị server chưa nhận** —
  `setTiers`/`setRepeat`/`setStrikes` ghi **trước** khi mutation xong, còn
  `patchHeatSettings` nuốt lỗi trong `try/catch`. Ô nhập không tự đồng bộ lại từ
  `data.guild` nên lưu hỏng là người dùng tin là đã lưu trong khi bot vẫn chạy
  ngưỡng cũ. Nay `patchHeatSettings` trả `boolean` + hoàn nguyên state ở cả 3 nơi.
- 🟠 **3. `NumberInput` bỏ qua trần `max`** — thuộc tính `max` của `<input>` chỉ chặn
  con trỏ/spinner, **gõ tay 999 vẫn qua**; backend clamp về 99 → ô nhập hiện 99 còn
  server lưu 99, hai bên lệch nhau mà không có cách nào biết. Nay kiểm cả hai đầu.
- 🟠 **4. `useCountUp` có thể render chữ "NaN"** — `durationMs <= 0` làm
  `(now - started) / durationMs` ra `NaN` khi hai lần gọi trùng mili-giây →
  `setValue(NaN)` và `from === target` không bao giờ đúng nên vòng đếm không dừng.
- 🧹 **Dọn code chết (không ai import, xác minh bằng script + không test nào tham chiếu)**:
  `newSessionToken` (dead — mà token giờ do server cấp trong `exchangeAndLogin`, để lại
  dễ gây hiểu nhầm là client tự cấp token), `PERM_ADMINISTRATOR`, `BotAvatar`,
  `PRODUCT_EASE`, `FEATURE_ORDER`, `MODULE_ACTION_OPTIONS`, `safetyFromHeat`, type
  `TriggerType`, `subscribeDirty` + toàn bộ cơ chế `listeners`/`notify` chỉ phục vụ nó,
  và bỏ `export` thừa ở `onboardingSteps`. Thêm: comment `/** Xóa token ở cả hai nơi. */`
  trong `discord.ts` nằm SAI chỗ (mô tả `clearSessionToken` nhưng dán trên
  `LEGACY_DISCORD_ACCESS_KEY`).
- 🧪 **Test chặn tái diễn**: bổ sung 6 check vào `scripts/test-web-contracts.cjs` (240 PASS/0
  FAIL). **RED-PROOF**: đảo về hành vi cũ → **3 FAIL đúng chỗ** (WhitelistPanel mất
  hook, NumberInput mất `max`, useCountUp mất chặn 0), rồi hoàn nguyên.
- ✅ **Kiểm chứng**: `bun run test` **82/82** (114,6s) · `test:ts` **21/21** · `tsc -b
--noEmit` exit 0 · `eslint` exit 0 · `prettier --check` OK (sau `bun run format`) ·
  `coverage` 95,09% stmts / 79,89% nhánh / 98,19% hàm, sàn theo file đạt · `mutation`
  **20/20** · repo-map · convex-contract · i18n --self-test · settings-signal --self-test.
- 📁 File đụng (11, toàn bộ trong `src/` + 1 suite): `src/lib/{useUnsavedChanges,motion,
discord,constants,featuresContent}.ts`, `src/components/{HaimiyaChat.tsx,
dashboard/{AutoModPanel,WelcomePanel,WhitelistPanel,OnboardingChecklist}.tsx}`,
  `scripts/test-web-contracts.cjs`.
- ⚠️ **Ghi chú**: số suite giữ nguyên 82 CJS / 21 TS (chỉ mở rộng suite có sẵn) nên không
  phải sửa `AGENTS.md`/`guardrails.js`. `test-browser-contracts` bỏ qua bằng
  `SKIP_BROWSER_TESTS=1` (sandbox không có Chromium, CI có).

## 01/10/2026 (1) — Quét toàn bộ module, sửa 7 bug thật (test ĐỎ trên code cũ)

- 🧭 **Cách làm**: đọc `docs/repo-map.md` + backlog đã kiểm chứng ở entry 30/09 (3), grep từng
  nghi vấn có `file:line`, tái hiện bằng module thật (mô phỏng) trước khi sửa, rồi chứng minh
  test mới ĐỎ trên code cũ. Không thêm suite mới — chỉ mở rộng 5 suite có sẵn nên số suite
  giữ nguyên 82 CJS / 21 TS (không phải sửa `AGENTS.md`/`guardrails.js`).
- 🔴 **Bug nghiêm trọng nhất — `bot/src/lockdown.js` nhánh `Connect` chết**: discord.js v14
  `BaseGuildVoiceChannel` có `this.messages` nên `isTextBased()` trả **true** cho voice
  channel; code kiểm `isTextBased()` TRƯỚC nên voice rơi vào nhánh text, chặn `SendMessages`
  thay vì `Connect` → **raid vẫn vào voice bình thường**. Test mock cũ khai báo
  `isTextBased: () => false` cho voice nên **che mất bug**. Fix: kiểm voice TRƯỚC text.
  Kèm: `lockPrev` (snapshot overwrite @everyone trước khi khoá) để unlock **trả lại giá
  trị cũ** thay vì `null` (xoá trắng mất deny chủ đích); `lockPending` Set giữ chỗ **trước
  mọi await** + `finally` giải phóng (chặn 2 trigger đồng thời).
- 🔴 **`bot/src/webhookHub.js` rò REST client**: mỗi lượt log tạo `WebhookClient` không
  `destroy()` (~30MB / 20k lượt). Fix `try/finally { wh.destroy() }` ở `send()` và nhánh
  `delete` của `reconcileDefaultWebhook`.
- 🔴 **`bot/src/convex.js` race cache**: `getConfig` fetch bay thì `invalidate()` xảy ra →
  kết quả CŨ vẫn ghi đè cache (giữ config cũ tới 30 phút, đúng triệu chứng "đổi cấu
  hình trên dashboard mà bot không nhận"). Fix: `_cacheGen` tăng mỗi `invalidate()`,
  `getConfig` chụp `gen` trước fetch, chỉ `cache.set` nếu `gen` không đổi; `pruneCache`
  xoá luôn `_cacheGen`.
- 🔴 **`convex/status.ts` nhấp nháy offline**: ngưỡng `online`/`stale` đúng bằng 180s trong
  khi vòng sync guild hẹn nhịp kế tiếp SAU lượt trước → tuổi heartbeat vượt ngưỡng ngay
  trước mỗi nhịp. Fix: hằng `BOT_ONLINE_WINDOW_MS = 360_000` (2 nhịp) dùng chung cho
  `botStatus.online` + `getAiHealth.stale`.
- 🟠 **`convex/webhooks.ts` `sendEmbed`**: `fetch` không timeout → action treó vô hạn. Thêm
  `signal: AbortSignal.timeout(10_000)`.
- 🟠 **`convex/guilds.ts` `updateSettings`**: `verifyWelcomeTitle`/`Description` không có
  trần, `verifyWelcomeColor` ghi bừa. Fix: title `slice(0,256)`, description `slice(0,1000)`
  (trùng luật `guildConfig.ts` `STRING_FIELDS`), color `/^#[0-9a-fA-F]{3,8}$/` → lowercase
  else `undefined`. Bẫy TS: `args.verifyWelcomeColor` là `string | null | undefined` → phải
  `?? ""` (bắt qua `bun convex dev --once` báo `TS18047`).
- 🟠 **`src/components/ui/switch.tsx`**: khi `onCheckedChange` (async mutation dashboard)
  reject, effect `[checked]` không chạy vì prop không đổi → núm ModernToggle kẹt sai vị trí
  **vĩnh viễn**. Fix: `checkedRef` + `syncFromProp()` (set `emitted.current` + bump `revision`
  → remount về giá trị thật), `handleChange` bọc try/catch + `Promise.resolve(result).catch(syncFromProp)`.
- 🧪 **Kiểm chứng**: từng suite sau fix `test-lockdown` 41/0 · `test-webhook-hub` 37/0 ·
  `test-convex-client` 38/0 · `test-usage-optimization` 17/0 · `test-tickets-convex` 173/0.
  **RED-PROOF** (đảo hành vi cũ rồi hoàn nguyên): lockdown 4 FAIL, webhook-hub 2 FAIL,
  convex-client 3 FAIL. `bun convex dev --once` OK · `bun tsc -b --noEmit` exit 0 · `bun run lint`
  exit 0 · `bun run format:check` XANH (sau `bun run format` vì 2 file test lệch) ·
  `SKIP_BROWSER_TESTS=1 bun run test` **82/82** (118,4s) · `bun run test:ts` **21/21** ·
  `test:coverage` 95,09% stmts / 79,89% nhánh / 98,19% hàm, sàn theo file đạt ·
  `test:mutation` **20/20** · repo-map · convex-contract · i18n --self-test ·
  settings-signal --self-test.
- 📁 File đụng (12): `bot/src/{convex,lockdown,webhookHub}.js`, `convex/{guilds,status,webhooks}.ts`,
  `src/components/ui/switch.tsx`, 5 suite (`test-{convex-client,lockdown,tickets-convex,usage-optimization,webhook-hub}`).
- ⚠️ **Ghi chú môi trường**: sandbox không có Chromium nên `test-browser-contracts.cjs` đỎ vì
  lỗi môi trường ("Không tìm thấy trình duyệt Chromium"), KHÔNG phải lỗi code → dùng
  `SKIP_BROWSER_TESTS=1` (CI cài sẵn Chromium). Chưa deploy bot lên VPS; `bot/src/*` chỉ chạy
  production sau `/deploy`.

## 30/09/2026 (3) — Rà soát 4 hướng song song + sửa có test ĐỎ trên code cũ → XANH

- 🧭 **Cách làm**: 4 reviewer chỉ-đọc (bot runtime / Convex / dashboard / tooling) chạy song
  song, mỗi phát hiện kèm `file:line`. Mình tự tái hiện bằng module thật (mô phỏng) TRƯỚC khi
  sửa, rồi chứng minh test mới ĐỎ trên code cũ bằng cách trả file về `HEAD` (hoặc đảo helper về
  hành vi cũ). Phát hiện trùng việc upstream vừa merge (#22 sweeper) → dùng bản upstream.
- 🔴 **Đã sửa** (mỗi mục một commit, có decision-log khi là quyết định):
  1. `antinuke/state.js` `sweepMemory`: `const stale` khai báo SAU vòng `exemptBuckets` → TDZ
     `ReferenceError` ngay lần quét đầu có entry exempt → `uncaughtException` → `exit(1)` mỗi khi
     owner/admin/whitelist thao tác (từ f250aae 28/09). + try/catch quanh sweep.
  2. Nhiệt độ bị trừ decay 3 lần: `flushGuild` ghi heat đã decay + `updatedAt` CŨ →
     `loadHeatStates` trừ lần 2 → `HeatBar` trừ lần 3 (người nóng 30 hiện 0, biến khỏi
     `/heat top`). Nay cặp (heat, updatedAt) luôn nhất quán; `heatLeaderboard` trả decay thật.
  3. `strike()` ghi `firstAt: now` mọi lần → cửa sổ warn tích luỹ trượt mãi.
  4. Retention `antinukeEvents`/`modActions`/`memberJoins` cổng theo đồng hồ (~0,8% lượt ghi) và
     chỉ xoá 1 dòng → bảng phình vô hạn (không có cron). Nay 1/40 lượt + lô 100 dòng.
  5. `channelLocks:botDueChannelLocks` `lte("until", now)` khớp cả khoá VÔ HẠN (Convex xếp
     undefined/null trước số) → khoá vô hạn tự mở trong ≤3 phút; fake test từng che bug.
  6. Dry-run khôi phục: batch tick không sinh job `plan`, `runBackupJobs` không có nhánh → nút
     "xem kế hoạch" quay mãi. Nay có đủ hai phía + báo lỗi qua `botReportRestorePlan`.
  7. Dashboard: toast bật/tắt Alt Detection ngược; `safeRedirectPath` lọt `"/\t/evil.com"`;
     thêm tự tải lại ĐÚNG 1 lần khi chunk cũ bị xoá sau deploy (`vite:preloadError`).
- 🟢 **Hiệu năng (đo bằng sourcemap + build thật)**: 6 file từ điển i18n chiếm ~404 KB / 509 KB
  chunk entry → nạp lười theo ngôn ngữ: entry **509,7 → 104,9 KB raw (168,2 → 33,0 KB gzip)**,
  EN 66 KB / DE 71 KB gzip chỉ tải khi dùng (người dùng VI không tải cả hai). 5 test Chromium thật.
- 🧪 **Hạ tầng test**: 45 suite từng dùng chung `bot/test-djs-mock.cjs` (34 nội dung khác nhau) →
  chạy song song là giẫm nhau (đo 7 suite đỏ giả) và `lockdown`/`boost-modules` chỉ xanh nhờ file
  suite trước để lại. Nay mock riêng theo PID (`scripts/support/djs-mock-path.cjs`), runner song
  song (pool ≤4, làn độc quyền cho `kiira-proxy`/Chromium, retry lẻ, giết cả nhóm tiến trình khi
  quá hạn) + test hermetic 24 check; runner tự kiểm số suite khớp AGENTS.md + CONTRACT_SUITES.
  Sai lầm phiên này: codemod làm 31 suite thừa `const path` → lint đỏ; bắt được nhờ chạy `eslint .`
  toàn repo (không chỉ vài file) — **luôn lint toàn repo sau codemod**.
- 🛠️ **CI**: quyền tối thiểu, huỷ lượt cũ của PR, `timeout-minutes`, cache Chromium, bot cài
  `--frozen-lockfile`, audit fail-closed cho cả root + bot, `test:mutation` chạy đủ 20 mutant.
- 📁 File đụng: `bot/src/{heat,tick,handlers/antinuke/{state,index}}.js`,
  `convex/{guilds,reports,bot_writes,bot_tick,altDetection,channelLocks}.ts`,
  `src/lib/{i18n.tsx,i18n.dict.*.ts,staleChunk.ts,discord.ts}`, `src/main.tsx`,
  `scripts/run-all-tests.cjs` + 45 suite, `.github/workflows/ci.yml`, docs/README/AGENTS (số
  suite 82 CJS + 21 TS).
- 🧪 **Kiểm chứng (head cuối)**: `bun run test:coverage` **82/82** (147s trên máy 2 lõi, gồm 15
  test Chromium) · coverage 94,97% stmts / 79,66% nhánh / 98,19% hàm, sàn theo file đạt · 21/21
  TS · mutation 20/20 · tsc · eslint toàn repo · prettier toàn repo · repo-map · convex-contract ·
  i18n --self-test · settings-signal --self-test.
- 🔁 **Kiểm lại sau check đỏ của PR #2** (check duy nhất đỏ là Kilo Code Review — app review AI bên
  thứ ba báo "Assistant request timed out", không có finding nào; fork không có run Actions nào):
  · Tái hiện CI cục bộ bằng binary release (kiểm checksum, để ở /tmp, không vào repo):
  `gitleaks git --log-opts="upstream/main..HEAD"` (bản 8.24.3 như CI ghim) + so tập phát hiện của
  cây cuối với cây `upstream/main` (7 phát hiện cũ, không cái nào do PR) · `actionlint` + `shellcheck` cho mọi
  bước `run:` của ci.yml. Precedent b84af3c: ID giả 18 chữ số làm đỏ job security → test mới dùng ID chữ.
  · `test-browser-contracts.cjs` test **B** (chờ CỐ ĐỊNH 1,6s cho preloader rời DOM) đỏ ở sandbox chậm
  cả trên `upstream/main` chưa sửa: gỡ overlay sau `load` đo 1,1–2,1s (hai đỉnh ~1,1s / ~1,8s, TB
  1665ms nhánh này vs 1639ms upstream, n=18) → KHÔNG do PR, nên đổi sang poll (`waitForPage`) như H/I.
  · Sai lầm: `pkill -f <mẫu>` khớp luôn dòng lệnh của CHÍNH shell đang chạy nó → giết shell (exit 143) và
  bỏ dở thí nghiệm; dùng PID đã lưu hoặc lọc theo `comm`. Và: `t.after(() => page.close())` treo khi
  renderer kẹt thì một test đỏ kéo cả file đỏ — bọc bằng race 5s (`closeQuietly`).
- ⚠️ **Backlog ĐÃ KIỂM CHỨNG NHƯNG CHƯA SỬA** (quyết định chính sách hoặc rủi ro đường raid — cần
  người quyết; chi tiết `file:line` từ đợt rà soát):
  · **Bot/raid**: `antinuke/shared.js:65-72` `isKnownLoggingBot` chỉ khớp TÊN (bot/webhook đặt tên
  "Dyno" lách mọi module; `externalApp.js:450` còn dùng `includes`) — đề xuất yêu cầu
  `VerifiedBot`/ID cố định, cần đổi mock ở ≥5 suite · `antinuke/members.js:449-456` ngân sách
  20 phạt/phút: `punishMember` trả "bỏ qua" nhưng massJoin vẫn `markHandled` và `joiners` đã
  reset → phần còn lại của làn sóng không bao giờ bị xử lý lại · `lockdown.js`: guard và
  `locked.add` cách nhau cả vòng kênh (trigger đồng thời sửa quyền lặp), `isTextBased()` true
  cho voice (nhánh Connect chết), unlock đặt `null` làm mất override gốc (`channelLock.js` đã có
  `prev`), `joinGate.js:237-271` lặp logic · `convex.js:282-310` getConfig không gộp request +
  fetch trước `invalidate()` có thể cache lại dữ liệu cũ 30 phút, `withRetry` thử lại cả lỗi
  không có status → mutation không idempotent ghi đôi · `altDetection.js:443`
  `guild.bans.fetch()` mỗi lượt join · `webhookHub.js:179-184` WebhookClient không `destroy()`
  (rò ~30 MB/20k lượt) · `nukeRollback.js:86` đặt cooldown trước khi khôi phục ·
  `threatEngine.js` OpenPhish không tới filters, `filters.js:280` khớp host chính xác (lách bằng
  `:443`/`user@`) · `raidIntel.js:93-131` ban mọi người vừa ban/kick trong 30 phút ·
  `welcomeCard.js` 25 ms/thẻ trên main thread, `index.js:93-124` thứ tự khởi động.
  · **Convex**: `bot_writes.ts:1579-1803` (+ `tickets.ts:403`, `bot_tick.ts:171`) tìm ticket bằng
  `collect()` cả guild rồi `.find` — thay bằng `db.get` (`botTouchTickets` chạy mỗi tin nhắn
  trong kênh ticket) · `sessions.ts:36` `me` collect mọi guild, `getGuild` →
  `hiddenPasswordIsSet` quét mọi guild · `guilds.ts:804,1022-1026,1142-1153` `updateSettings`
  thiếu trần độ dài nhiều field (doc phình ≤1 MiB, tick đọc hai lần) · `webhooks.ts:217-316`
  `sendEmbed` không giới hạn theo user/không timeout (relay spam), `sessionAuth.ts:180` bucket
  "public" toàn cục khoá đăng nhập · `guilds.ts:1313-1335` `ctx.storage.delete` rồi `throw` bị
  rollback (file mồ côi), `saveGreetingImage` nhận storageId bất kỳ · `auth.ts:38-44`
  `manageableGuildIds` snapshot 30 ngày · `botStatus` (4–10 KB) đọc mỗi call bot và ghi mỗi
  180s làm mọi `getGuild` mở chạy lại, cửa sổ "online" 180s = chu kỳ heartbeat → nhấp nháy
  offline · hàm/index không dùng: `audit:*`, `guilds:listMine`, `threatIntel:sampleStats`, 8
  index.
  · **Dashboard**: lỗi Convex production bị che thành "Server Error" (139 `throw new Error`, 0
  `ConvexError`, ~67 chỗ in `e.message`) → cần `ConvexError` + helper `errorMessage` ·
  `ui/switch.tsx` ModernToggle không hoàn tác khi mutation reject (43 Switch) · `SettingsPanel`
  seed state một lần, không đồng bộ lại sau import-config → "Lưu" ghi đè · `Date.now()` lúc
  render (badge online, `syncState`, đếm ngược lockdown) cần `useNow()` · `ui/dialog.tsx` không
  cuộn ≤768px, Enter bỏ qua IME (Telex), nhiều nút chỉ-icon thiếu `aria-label`, guard "chưa
  lưu" chưa phủ Welcome/Ticket, theme không áp ở `/auth` · first-load: `RequireAuth` chờ
  `sessions.me` mới tải chunk, Google Fonts chặn render, HaimiyaChat 32 KB import tĩnh,
  framer-motion có thể `LazyMotion` (~35 KB).
  · **Tooling**: timing test nhạy tải (`test-chaos.cjs:346-378`, `test-convex-client.cjs:91`,
  `test-local-snapshot.cjs:214`, `test-browser-contracts.cjs` test B chờ cố định 1,6s) — runner đã
  retry lẻ nhưng nên làm tất định;
  `check-sync-trust` / `check-research-chain` là script kiểm tra thật nhưng không nằm trong glob
  `test-*`; không có `.env.example`; ESLint không phủ `scripts/*.mjs` (gồm
  `kiira-retry-proxy.mjs` chạy production); `coverage` loại `commands/**`, `ai.js`, `index.js`
  (4.553 / 27.806 dòng).
- ▶️ **Tiếp theo**: chọn từ backlog trên theo mức rủi ro — đề xuất thứ tự: (1) tìm ticket bằng
  `db.get`, (2) `ConvexError` + `errorMessage`, (3) ngân sách hành động vs massJoin, (4) khoá
  `isKnownLoggingBot` bằng VerifiedBot. Mỗi việc cần test đỏ→xanh như các mục trên.

## 30/09/2026 — Sweeper nhiệt dùng decay thật của guild (bug dọn mất nhiệt còn sống)

- 🐛 **BUG THẬT (đã sửa)**: `HeatTracker.sweepCold()` (memGuard gọi mỗi 10 phút) giả
  định MỌI guild giảm **1 điểm/phút**, trong khi `heatDecayPerMin` cấu hình được
  (`Math.max(0, …)`, kể cả 0 = không bao giờ giảm). Guild đặt decay < 1 vì thế bị coi là
  "đã nguội" → dọn **MẤT nhiệt còn sống** sau ~10 phút im lặng: bot quên leo thang
  (timeout/kick/ban) trong khi hàng `heatStates` trên Convex vẫn còn nhiệt → dashboard
  và bot nói hai chuyện khác nhau (đúng kiểu lệch RAM ⇄ DB).
- ✅ Sửa: `add()` ghi kèm `decayPerMin` của guild lên entry · `markPunished()` giữ
  nguyên · `getHeat()` cập nhật lại theo config mới nhất (mỗi vi phạm, mỗi lượt
  `/heat status`) · `sweepCold()` dùng đúng decay đó (entry cũ thiếu field → giữ nguyên
  hành vi 1 điểm/phút, không đổi dữ liệu cũ).
- 🧪 Thêm 7 check vào `scripts/test-heat.cjs` (81 → **88**): `add` ghi decay · decay 0 →
  sweeper KHÔNG dọn · decay 0.5 → giữ nhiệt còn sống · decay 3 → vẫn dọn khi nguội thật
  (không rò rỉ RAM) · `getHeat` cập nhật decay mới · đổi config sang decay 0 → giữ nhiệt
  · `markPunished` không làm mất decay.
- 🧪 Chứng minh test bắt bug: trả `sweepCold` về hardcode 1 điểm/phút → **3 FAIL**
  (85/88); áp lại fix → 88/88.
- 📁 File đụng: `bot/src/heat.js`, `scripts/test-heat.cjs`, `docs/agent-journal.md`,
  `docs/decision-log.md`
- 🧪 Kiểm chứng: format OK · lint OK · tsc OK · 81/81 suites CJS · 20/20 suites TS ·
  coverage floor OK (`heat.js` 99.09% dòng, hàm 100%) · mutation 20/20 · repo-map /
  convex-contract / i18n / settings-signal OK
- ▶️ Tiếp theo: không có — chờ yêu cầu mới

## 30/09/2026 — Test tầng bot `heat.js` + sửa lỗi mất mốc tái phạm

- 🐛 **BUG THẬT (đã sửa)**: `HeatTracker.getHeat()` xoá entry khi nhiệt nguội về 0
  **bất kể** `lastPunishedAt`. Nhưng `add()` gọi `getHeat()` TRƯỚC khi đọc entry, mà
  entry là chỗ DUY NHẤT nhớ mốc vừa bị phạt → mọi lần tái phạm sau khi nhiệt đã nguội
  về 0 đều **không được nhân `heatRepeatMultiplier`**, dù `flushGuild` (`keepPunished`)
  lẫn `sweepCold` đều cố ý giữ entry cho đúng mục đích này (tức phần giữ đó vô hiệu).
  Đây là ca BÌNH THƯỜNG, không phải hiếm: điểm warn nhỏ + decay mặc định 3/phút → nhiệt
  về 0 sau vài phút, ngắn hơn hẳn cửa sổ tái phạm 30 phút. Sửa: `getHeat` giữ entry khi
  `lastPunishedAt` còn trong `heatRepeatWindowMin`, hết cửa sổ thì dọn ngay tại đó →
  vẫn không rò rỉ RAM.
- ✅ Mở rộng `scripts/test-heat.cjs` (30 → 81 check): ranh giới 10 mốc `tierFor` · cổng
  chặn điểm rác của `add` (0/âm/`heatEnabled=false`) · **hồi quy tái phạm** (nhiệt nguội
  về 0 vẫn nhân x2 rồi x3, ca bị phạt khi chưa có nhiệt, đường flush → add) · ra khỏi
  cửa sổ → dọn RAM + hết nhân · DM cảnh báo `_maybeWarn` (1 lần/chu kỳ, cảnh báo lại khi
  nguội xuống dưới ngưỡng, fetch lỗi/DM đóng/guild lạ không ném) · `heatSnapshot` (sắp
  giảm dần, cap 15, bỏ nhiệt 0, tên trống) · `flushAll` + gộp lịch flush · user chỉ có
  warn strike · `getConfig` lỗi → dùng defaults · config riêng của guild (decay 0) ·
  tăng cấp strike + `warnStrikeLimit=0` · `resetGuild` xoá warn tích luỹ · `heatSummary`.
- 🧪 Chứng minh test bắt bug: đảo nhánh giữ entry về `false` → **5 FAIL đúng các check
  tái phạm** (76/81); áp lại fix → 81/81.
- 📁 File đụng: `bot/src/heat.js`, `scripts/test-heat.cjs`, `docs/agent-journal.md`,
  `docs/decision-log.md`
- 🧪 Kiểm chứng: format OK · lint OK · tsc OK · 81/81 suites CJS · 20/20 suites TS ·
  coverage floor OK (`heat.js` 92.6% → **99.06%** dòng, nhánh 93.5%, hàm 100%) · toàn cục
  95.04% stmts · mutation 20/20 · repo-map / convex-contract / i18n / settings-signal OK
- ▶️ Tiếp theo (đã xử lý trong entry mới nhất phía trên): `sweepCold()` hardcode decay
  1 điểm/phút cho mọi guild → guild đặt decay < 1 bị dọn mất nhiệt còn hiệu lực.

## 30/09/2026 — Test `botRecordHeatBatch` + sửa lỗi bịa nhiệt độ 0

- 🐛 **BUG THẬT (đã sửa)**: `botRecordHeatBatch` và `botRecordHeat` ép nhiệt tối thiểu 1
  (`Math.max(1, Math.min(100, Math.round(x)))`). Nhưng nhiệt là số vi phạm bị trừ dần
  theo thời gian, và bot flush gửi `heat: Math.max(0, heat)` + `warnStrikes` RIÊNG →
  tình huống **nhiệt 0 nhưng còn warn tích luỹ** là thật. Hàng đó bị ghi thành
  `heat: 1` = bịa 1 lần vi phạm cho người không có vi phạm. Lệch với mọi nơi đọc:
  `reports.ts` đã lọc `heat > 0`, `guilds.ts` tính `% an toàn = 100 - heat`, lệnh
  `/heat top` xếp hạng theo nhiệt → người bị đẩy lên top-heat oan. Sửa: tách helper
  `clampHeat()` chặn `[0, 100]` + chặn `NaN/Infinity` → 0, dùng chung cho cả 4 chỗ
  ghi `heatStates` (patch/insert của cả hai mutation).
- ✅ Thêm `scripts/test-bot-record-heat-batch.ts` — 36 check, ctx giả trong bộ nhớ:
  cổng botKey (sai/thiếu → từ chối và 0 dòng ghi) · ghi mới · batch 3 người · upsert
  (patch không tạo trùng, thiếu `username` → giữ tên cũ) · dọn hàng 0/0 · chặn rác
  (âm, >100, phân thập, `warnStrikes` âm) · `userId` lặp trong 1 batch (entry cuối
  thắng) · batch rỗng · tách guild. **Chứng minh bắt bug**: đảo `clampHeat` về
  công thức cũ → 33/36 (3 ❌ đúng chỗ nhiệt 0 bị làm thành 1); áp lại fix → 36/36.
- 📁 File đụng: `convex/bot_writes.ts`, `scripts/test-bot-record-heat-batch.ts`,
  `AGENTS.md` (suite TS 19 → 20), `docs/agent-journal.md`
- 🧪 Kiểm chứng: convex codegen OK · tsc OK · lint OK · format OK · 81/81 suites CJS ·
  **20/20 suites TS** · repo-map OK · convex-contract OK · i18n + settings-signal
  self-test OK · web-contracts 231 PASS · mutation 20/20 · coverage 94.88% stmts
- ▶️ Tiếp theo: không có — chờ yêu cầu mới

## 28/09/2026 — Đợt "cửa trước production + desloppify" (session polish)

- 🔴 **BUG THẢM HOẠ ĐÃ SỬA (đo bằng trình duyệt thật)**: CSP production cả
  `vercel.json` lẫn `Dockerfile.web` đặt `script-src 'self'` NHƯNG preloader
  script viết inline trong `index.html` → bị chặn im lặng → `#boot` không bao
  giờ nhận `is-done` → **lớp phủ preloader phủ kín app ở MỌI trang, kẹt 0%
  vĩnh viễn** (app render bình thường phía dưới, không ai thấy). Sửa: tách
  script sang `public/boot.js` (external, cùng origin — vừa chạy vừa KHÔNG
  nới lỏng CSP). Ảnh chụp trước/sau + contract test chặn inline script.
- 🟠 Sửa bug production routing/SEO: `/features` **404 khi mở trực tiếp** ở cả
  Vercel (thiếu rewrite) lẫn nginx Docker (thiếu location SPA); nginx phát
  `X-Robots-Tag: noindex` lên đúng `/terms /privacy /data-deletion /monitor
/status` — 5 trang đang cần index; `seo.ts` coi `/status` là `not-found`
  (title "404 — …" + noindex trên trang CÔNG KHAI); sitemap đăng ký `/auth`
  (mâu thuẫn robots.txt Disallow + noindex); llms.txt thiếu `/features`.
- 🟡 Perf (đo bằng build): chunk entry **531→459KB raw (171→151KB gzip)** —
  `manualChunks` dạng object chỉ bắt module gốc, subpath `convex/*` rơi vào
  chunk entry; đổi sang function form + gom `three` một chỗ (trước nằm nhân
  bản trong 2 chunk WebGL chết ~830KB). Idle-prefetch chunk `/auth`, hero
  `fetchPriority="high"`, ticker `now` dùng chung cho useBotStatus (trước mỗi
  consumer một interval 15s, chạy cả khi tab ẩn).
- 🟢 A11y/hoàn thiện: SkipLink "Bỏ qua tới nội dung" + `<main id="main">` toàn
  bộ trang; AuthPage gộp 2 H1 (mobile/desktop) về một; Taskbar nhận alias
  `/status`; thang bo góc chuẩn hoá (card 12px, control 8px, panel 16px — ghi
  trong tailwind.config.ts); bỏ container thừa ở dải điểm nổi bật landing.
- 🟢 Thiếu còn thiếu: favicon.ico, icon PWA 192/512, site.webmanifest,
  `.well-known/security.txt`, JSON-LD Organization + WebPage/BreadcrumbList
  theo route, `<lastmod>` sitemap — đều đã thêm kèm contract test
  (test-web-contracts: 134→161 check).
- ✅ Kiểm chứng: 79/79 CJS + 17/17 TS + tsc + lint + format + repo-map +
  convex-contract + i18n + settings-signal + coverage floor + mutation 12/12
  XANH; browser thật (Chromium headless, CSP production) 0 console error mọi
  route, preloader tắt đúng, JSON-LD parse được, Tab-1 focus đúng skip link.

## 28/09/2026 (2) — Đợt "production invariants": fail-open preloader, canonical gộp, bảng tuyến đường, test trình duyệt thật

- 🔴 **Fail-open preloader (bug lớp còn sót của PR #15)**: `/boot.js` chuyển ra file ngoài cho khỏi CSP, nhưng CHỐT AN TOÀN (`window.__bootDone`) vẫn nằm trong file đó — file 404/bị chặn/tải dở/throw → app render phía dưới nhưng lớp phủ `#boot` phủ kín vĩnh viễn. Thêm `finishBootOverlay()` (src/lib/bootOverlay.ts): boot.js sống thì dùng `__bootDone`, hỏng thì tự gỡ DOM. Dùng ở BootSignal (kèm chốt 3s cho trường hợp `fonts.ready` treo), RootErrorBoundary, và catch bootstrap trong `main.tsx` (React chết trước cả khi mount cũng không kẹt).
- 🟠 **Gộp canonical `/status` + `/monitor`**: `/monitor` là canonical; `/status` chỉ là alias — Vercel `redirects` 301 + nginx `location = /status { return 301 }` (nginx đã kiểm bằng `nginx -t` trong container thật). seo.ts suy canonical/og:url/JSON-LD từ bảng tuyến đường: mở `/status` cũng khai canonical `/monitor`. Sitemap bỏ `/status`, Footer trỏ thẳng `/monitor`.
- 🟠 **BẢNG TUYẾN ĐƯỜNG (`src/lib/routes.json`) là nguồn duy nhất** cho public/private/index/sitemap/SPA-fallback/alias. seo.ts đọc bảng thay vì bảng route viết tay; `test-web-contracts` + `test-route-manifest` SUY kỳ vọng cho vercel.json, nginx, sitemap, robots.txt, App.tsx TỪ bảng → thêm route public mà quên sửa hosting = CI đỏ (đúng lớp bug của `/features`).
- 🟢 **Test trình duyệt THẬT** (`scripts/test-browser-contracts.cjs`, 7 test, chạy trong `bun run test`): điều khiển Chromium bằng DevTools Protocol qua WebSocket sẵn có của Node — **không cài dependency mới**. Chặn request `/boot.js` rồi chứng minh app vẫn hiện + lớp phủ biến mất + bấm nút đổi ngôn ngữ được (toạ độ chuột thật); đường boot bình thường vẫn đúng; `/status` redirect + canonical; skip-link bằng Tab/Enter với focus rơi vào `<main>` (đã thêm `tabIndex={-1}`); public/private/404; 0 console error qua 6 route.
- 🟢 Hoàn thiện: manifest bỏ `orientation: portrait-primary` (dashboard dùng được trên tablet xoay ngang); sitemap bỏ `lastmod` bịa — chỉ 3 trang pháp lý có ngày THẬT (LEGAL_UPDATED trong legalContent.ts); skip-link + `main#main` đủ ở MỌI trang (kể cả DiscordCallback); CI cài Chromium cho job test.
- ✅ Kiểm chứng: **80/80 CJS + 18/18 TS** suites · tsc · lint · format · repo-map · convex-contract · i18n · settings-signal · coverage floor · mutation 12/12 · `nginx -t` trong container nginx:1.27 thật · browser suite 7/7. Cập nhật AGENTS.md + guardrails (79→80, 17→18) và repo-map.

## 2026-09-27c — UX web: chưa lưu · ⌘K · bật hàng loạt · badge đồng bộ

1. **Cảnh báo chưa lưu** (`src/lib/useUnsavedChanges.ts`): kho dùng chung ở tầng
   module + `beforeunload` + `confirmLeave()` do `GuildPage` gọi khi đổi panel.
   Vì sao kho chứ không phải state trong panel: điều hướng nằm ở `GuildPage`,
   panel không biết trang cha sắp đổi tab. `beforeunload` một mình là KHÔNG
   đủ — bấm nhầm tab mới là hành vi hằng ngày, đóng tab thì hiếm.
2. **Command palette ⌘K** (`src/components/CommandPalette.tsx`): dùng
   `@radix-ui/react-dialog` ĐÃ CÓ sẵn, **không** thêm `@radix-ui/react-command`
   (AGENTS.md cấm cài dependency khi chưa hỏi). Lọc bằng chấm điểm + bỏ dấu
   tiếng Việt để gõ "gac hieu" vẫn ra "Gác hiệu".
3. **Bật chống nuke hàng loạt**: `guilds.setAntinukeGlobalBatch` + ô chọn trên
   Dashboard. Quyền kiểm cho TỪNG guild trong cùng lượt — không tin danh sách
   client gửi lên (client luôn tự bịa được `guildId`). Có trần 50 server.
4. **Badge trạng thái đồng bộ** (`src/lib/syncState.ts`): web đã lưu ≠ bot
   đang chạy. Chỉ nói điều CHỨNG MINH ĐƯỢC.

### Quyết định đáng ghi: KHÔNG báo "bot đã áp dụng"

Phía bot **không** ghi mốc "đã áp dụng" — nó chỉ xoá cache. Nên ta KHÔNG có
tín hiệu đó, và **không được bịa**. Badge chỉ nói: vừa lưu (< 3 phút) → "đang
gửi"; quá 3 phút → "đã gửi"; bot offline → "chưa áp dụng". Nói "đã áp dụng" khi
không có bằng chứng chính là tự tạo lại ảo giác mà tính năng này sinh ra để
xoá. Nếu sau này muốn nói "đã áp dụng" thật thì phải cho bot ghi mốc ngược
(`settingsAppliedAt`) — việc riêng, chưa làm.

### Sai lầm trong phiên này (đều là test sai, code đúng)

1. Regex bỏ dấu lúc đầu tôi gõ **ký tự tổ hợp thô** (U+0300–U+036F) — rất dễ
   bị trình soạn thảo/Prettier nuốt mà không báo lỗi. Sửa bằng `\p{Diacritic}`
   - cờ `u`. Cùng kiểu này đã xảy ra với `⚠️` (2 codepoint) ở phiên trước.
2. Test tôi kỳ vọng `foldDiacritics` trả về chữ thường, nhưng hàm cố ý KHÔNG đổi
   hoa/thường (việc của người gọi). Test sai, code đúng.
3. Test biên heartbeat đặt `now` bằng `settingsChangedAt` → nhánh "just-saved"
   chạy trước nên không tới được nhánh stale. Sửa test, không sửa code.
4. `confirmLeave()` dùng `window.confirm` → crash khi test chạy ngoài trình duyệt.
   Sửa thành `globalThis.confirm` (cũng an toàn hơn khi render phía server).

### Kiểm chứng

`bun run test` **62/62** · `bun run test:ts` **14/14** (thêm
`test-web-ux-upgrades.ts`, 32 assertion) · `tsc -b` sạch · `lint` sạch ·
`format:check` sạch · `check-repo-map` OK · `check-i18n` 0 FAIL ·
`check-convex-contract` OK · `check-settings-signal` OK.

**Số suite TS đổi 13 → 14** → đã sửa `AGENTS.md`. `CONTRACT_SUITES` (chỉ đếm
suite CJS) **không** đổi.

---

## 2026-09-27b — #1 Hồ sơ thành viên · #3 Tình hình server

- **#1 Hồ sơ thành viên**: bot lưu `riskFactors` dạng MÃ THÔ (`❌ account_age_1day`)
  và dashboard in thẳng mã đó cho chủ server — họ không hiểu nên không biết vì
  sao người bị kick, chỉ còn cách tắt cả module. `src/lib/riskExplain.ts` (mới)
  dịch mã + tách mức mạnh/yếu/tốt + `explainPunishment()` sinh câu "Vì sao bị
  phạt" 1 dòng. Chỉ đọc, KHÔNG đụng schema.
- **#3 Tình hình server**: `convex/guildStats.ts` (mới) gom `antinukeEvents` +
  `memberJoins` thành 4 chỉ số chủ server THẬT SỰ quan tâm: đe doạ đã chặn,
  người mới vào, tài khoản bị xử lý, **nghi phạm phạt nhầm** (bị xử lý mà điểm
  rủi ro dưới ngưỡng). Chỉ số cuối là thứ quyết định giữ hay bỏ bot.
  Ngưỡng lấy theo `guild.altMaxRiskScore` của từng server, không cứng 70.

### Bug thật bắt được nhờ test (đáng ghi)

`⚠️` gồm **HAI codepoint** (U+26A0 + U+FE0F). Regex `[❌⚠️✅]` chỉ bóc 1
codepoint → còn lại U+FE0F dính vào mã → tra bảng dịch **trượt**, MỌI tín
hiệu yếu rơi vào nhánh "mã lạ" và hiện nguyên mã không dịch. `❌`/`✅` là 1
codepoint nên không lộ — chỉ `⚠️` hỏng. Sửa bằng `\ufe0f?` + so sánh theo
`codePointAt(0)`, và có test khoá lại (kiểm mã không còn ký tự vô hình).
Đây đúng loại lỗi "chạy không lỗi gì nhưng người dùng đọc không hiểu".

### Quyết định thiết kế đáng nhớ

Template động (`account_age_under_5d`) dùng placeholder `{p0}` kiểu gettext +
`formatLabel()`, **không** nội suy số thẳng vào chuỗi. Nội suy trực tiếp thì
mỗi giá trị là một key từ điển riêng → không dịch được và từ điển phình vô hạn.

### Sai lầm lặp lại trong phiên này

- Lần vá đầu tôi tạo biến trùng (`actionName`, `score` khai 2 lần) — bun báo
  lỗi ngay, đã gộp lại. Nên chạy test sớm sau mỗi vá thay vì gộp nhiều
  thay đổi rồi mới chạy.
- `formatLabel` import ở 2 file UI nhưng không dùng (UI gọi `translate(label, vars)`
  đã tự thay biến) → `tsc` bắt bằng TS6133.

### Kiểm chứng

`bun run test` **62/62** · `bun run test:ts` **13/13** (thêm `test-guild-stats.ts`,
52 assertion) · `tsc -b` sạch · `lint` sạch · `format:check` sạch ·
`check-repo-map` OK (13 trang, 34 convex) · `check-i18n` 0 FAIL ·
`check-convex-contract` OK · `check-settings-signal` OK.
Convex codegen chạy trước typecheck.

**Số suite TS đổi 12 → 13** → đã sửa dòng kiểm chứng trong `AGENTS.md`.
(`CONTRACT_SUITES` trong `guardrails.js` chỉ đếm suite CJS nên **không** đổi.)

---

## 2026-09-27 — A: canh sức khoẻ máy chủ · B: trang Sự cố (gom cụm)

**Bối cảnh:** VPS Ấn Độ mới (NexoraCloud, India 1, 14 vCPU / 128 GB / 100 GB,
Ubuntu 24.04) đang chờ gán public IP; trong lúc chờ, user chọn làm 2 nâng cấp
thay vì đứng yên. Cả hai đều chạy được trên node hiện tại.

### A — Cảnh báo sức khoẻ máy chủ (chống tái diễn sự cố 25/09)

- **Gốc rễ sự cố 25/09**: host storage đầu → đĩa rơi `ext4 emergency_ro` → bot
  chết cả buổi, và **không có tín hiệu nào trước đó** — mọi cảnh báo cũ (RAM)
  chỉ in ra console rồi tan vào `pm2 logs`, lúc 3h sáng không ai đọc.
- `bot/src/handlers/healthWatch.js` (mới): đo đĩa bằng `fs.statfsSync` (có sẵn
  từ Node 18.15, **không thêm dependency**) + RSS + uptime; ngưỡng 85%/92% và
  700/1000 MB. Không đo được → KHÔNG báo (thiếu số liệu ≠ máy chết).
- DM chủ bot **chỉ khi mức NẶNG HƠN lần trước**, tối đa 1 lần/6h cho cùng mức
  — đĩa đầy kéo cả ngày không được spam 288 tin.
- `checkOnce()` tách khỏi `setInterval` để test gọi thẳng nhiều lượt liên tiếp;
  `startHealthWatch()` chỉ lo việc lặp thời gian.
- Convex: `status:reportHealth` (yêu cầu botKey) ghi `botStatus.hostHealth`;
  `status:getHostHealth` chỉ owner xem được số liệu thật. Query công khai
  `botStatus` chỉ trả **MỨC** (ok/warn/critical) — không lộ % đĩa/GB trống ra
  trang chủ. Quá 30 phút không báo lại → `null` (cảnh báo cũ treo là cảnh báo sai).
- Web: `Monitor.tsx` hiện banner đỏ/amber khi mức ≠ ok; `Admin.tsx` thêm card
  chi tiết (đĩa %, GB trống, RAM, uptime) — chỉ chủ bot.

### B — Sự cố gom cụm (thay lịch sử thô)

- `convex/incidents.ts` (mới): `groupIntoIncidents()` là **hàm thuần** (không
  Convex/DB/mạng) gom `antinukeEvents` + `modActions` thành cụm 15 phút.
- Cửa sổ tính từ sự kiện **trước**, không chia đều theo giờ → một đợt raid kéo
  40 phút vẫn là MỘT sự cố (chia đều theo giờ sẽ tách nó thành 3 sự cố vô nghĩa).
- Sự kiện không có `executorId` **không gom** — gom mọi thứ vô danh tạo ra "sự
  cố" mà không ai chịu trách nhiệm. 3 người khác nhau trong cùng 1 phút vẫn là 3
  sự cố (gom rộng = quy trách oan cho người không liên quan).
- Khoá tất định `kind:module:firstAt` → bấm "Đã xử lý" hai lần vẫn một dòng;
  2 sự cố khác nhau KHÔNG được trùng khoá (test khoá lại chính xác điều này).
- Bảng mới `incidentMarks` chỉ lưu dấu "đã xử lý" — nguồn sự thật vẫn là 2 bảng
  sự kiện, không nhân bản dữ liệu.
- Web: trang `/dashboard/:guildId/incidents` + link 2 chiều từ `GuildHistory`.

### Sai lầm đã mắc phải trong phiên này

1. **Test viết sai, không phải code sai**: ban đầu test khoảng cách sự kiện từ
   `firstAt` của cụm, trong khi thiết kế cố ý đo từ sự kiện trước. Đọc lại
   thiết kế thấy code đúng → sửa test, không sửa code. Ghi lại vì dễ ngược lại.
2. **`read_files` tool hỏng với object `{path, offset, limit}`** — chỉ nhận
   chuỗi. Chuyển sang `sed -n` qua terminal cho phần đọc file.
3. Key `"Sự cố"` đã tồn tại ở cuối `i18n.en.ts` → khai trùng làm `tsc` đỏ
   (TS1117). Cổng i18n KHÔNG bắt được (thiếu EN = đỏ, trùng key = im lặng).

### Kiểm chứng

`bun run test` **62/62** (49.3s) · `bun run test:ts` **12/12** · `tsc -b` sạch ·
`lint` sạch · `format:check` sạch · `check-repo-map` OK (13 trang, 33 convex,
27 module bot) · `check-i18n` 0 FAIL · `check-convex-contract` OK (82 call) ·
`check-settings-signal` OK. Convex codegen chạy trước typecheck (bảng mới
`incidentMarks` + field `hostHealth`).

⚠️ **Số suite đã đổi: 61 → 62 CJS, 11 → 12 TS.** Đã sửa **CẢ HAI** chỗ theo
đúng luật AGENTS.md: `CONTRACT_SUITES` trong `.opencode/plugins/guardrails.js` và
dòng kiểm chứng trong `AGENTS.md`.

### Việc chưa làm

- `docs/t3-devbox.md` mục 8 (B1 chụp compose) + B0.5 vẫn treo, chờ user chạy
  trên VPS. **KHÔNG** dán nội dung compose vào chat để agent gõ lại (bài học
  26/09: làm hỏng 11/33 mục).
- VPS Ấn Độ chưa có public IP → chưa SSH được, chưa quyết vai trò (devbox
  dự phòng / bot failover). Số đo ping/disk chờ chạy.

---

## 2026-09-26 — Runbook tiếp tục setup T3 (phiên trước bị dừng giữa chừng)

- Bối cảnh: phiên 25/09 dừng đột ngột ở giữa checklist mục 4b (`docs/t3-devbox.md`)
  sau khi sự cố đĩa emergency_ro tái diễn lần 2. Không rõ đã làm tới bước nào →
  viết lại thành **mục 8 `docs/t3-devbox.md`**: B0 sàng lọc trạng thái (bảng điền
  loại trừ, chỉ làm phần còn thiếu), B1 chụp compose `t3-code` vào repo, B2
  redeploy + symlink SSH, B3 agent CLI trong devbox, B4 xoay 2 key đã lộ.
- 🔍 Xác minh từ ngoài VPS: dashboard 200 · `t3.protogon` 200 · `code.protogon` 302
  → tunnel + 4 hostname còn nguyên, việc dở dang **chỉ là phía trong devbox**.
- 🧠 Quyết định: "kiểm tra trạng thái trước, chỉ làm phần còn thiếu" — lệnh
  idempotent chạy lại vô hại, lệnh phá dữ liệu tuyệt đối không chạy lại mù; mỗi
  bước có dòng "Kỳ vọng" để dừng đúng chỗ.
- ✅ **B0 chạy xong (user tự chạy trên VPS)**: `mount /` = `rw,relatime,stripe=16`
  **không** `emergency_ro` · `df /` 24G/79G = 32% · `pm2 protogon-bot` online ↺4
  uptime 9h · `dokploy.1` healthy · `devbox` Up 26h · `ssh vps` từ devbox ra host
  **thông** (thấy pm2 online) · `t3 connect status` provisioned + relay. Còn 2
  lệch: `hostname` in ra container ID (đã deploy từ compose bản cũ chưa có
  `hostname: t3-devbox`) và `/workspace/repos/` mới chỉ tới `wiothemilo-lang`.
- 🐛 **Bài học 26/09: KHÔNG gõ lại base64 qua khung chat.** B1 ban đầu bảo user
  dán compose `t3-code` vào đây để agent gõ vào repo → tôi gõ lại và **11/33 mục
  FAIL**: 8 khối base64 decode ra byte rác (U+FFFD), 3 khối script sai cú pháp
  (`bash -n` fail). Nguy hiểm vì YAML vẫn hợp lệ, compose vẫn build được — chỉ
  chết lúc script bootstrap chạy, giữa production. Sửa: xoá file hỏng, thêm cổng
  `scripts/check-t3-compose.cjs` (decode + `bash -n`/`node --check` từng khối),
  và B1 giờ bắt **copy thẳng trên VPS** qua đường byte, không qua trung gian.
- 📌 Ưu tiên khi chỉ làm được 1 việc: **B1 chụp compose vào repo** (tài sản hiện
  chỉ nằm ở tab Files của Dokploy, mất là dựng lại từ đầu) → B4 xoay key lộ →
  B2/B3.
- 📁 File đụng: `docs/t3-devbox.md` (mục 8), `docs/agent-journal.md`,
  `scripts/check-t3-compose.cjs` (mới)
- 🧪 Kiểm chứng: `check-t3-compose.cjs` OK (skip khi chưa có file) · lint OK ·
  `format:check` OK · `bun run test` **61/61 suites** (chạy lại sau khi lint sửa
  1 biến không dùng)
- ▶️ Tiếp theo: user chạy B1 (cp compose gốc từ `/etc/dokploy/compose/protogon/`
  vào repo + `node scripts/check-t3-compose.cjs`) và B0.5 (repo + agent trong
  devbox), rồi B2 redeploy để lấy `hostname: t3-devbox`.

---

## 2026-09-25 — Deploy production: pull `b1f70ba` → `3b3697b` + merge journal

- Xong: pull vấp conflict `docs/agent-journal.md` (2 bên cùng chèn mục sau
  dòng 34) → commit mục journal cũ của phiên trước (`0d78846`) rồi merge, gộp
  theo quy tắc "mới nhất trên cùng" (2 mục 25/09 lên trước, mục 24/09 xuống
  sau) → `3616376`.
- Dependency: `bun.lock` + `bot/bun.lock` đều đổi → `bun install
--frozen-lockfile` ở cả root lẫn `bot/` (34 + 3 package).
- Kiểm chứng: `61/61` suites CJS · tsc · lint · format:check **đều XANH**.
- Convex: pull mang 20 file `convex/` → `npx convex deploy` OK (production
  `accomplished-chipmunk-74`, không có index bị xoá).
- Bot: `pm2 restart protogon-bot` → `online`, `↺ 1`, uptime 2m+; log
  `✅ Protogon đã online: Protogon#8933 — 9 server` + `16 slash commands`,
  `[convex] prewarm config: 9/9 guild`, không Error mới (error.log cũ nhất
  vẫn là 24/09).
- Tiếp theo: push các commit lokal lên `main` (CI sẽ deploy Convex lại —
  idempotent).

---

## 2026-09-25 — Sự cố #2: đĩa RO tái diễn → staff xác nhận host storage đầy

- 🚨 **Diễn biến (~14:30)**: sau deploy compose (thêm `hostname: t3-devbox`,
  build nặng) đĩa rơi `emergency_ro` LẦN 2 trong ngày → panel 502, dokploy
  container unhealthy, docker exec báo "read-only file system", swarm manager
  mất, sshd chết, Stop/Start từ panel → **boot-loop**.
- 🔍 **Chẩn đoán then chốt**: `journalctl -k` trong VM SẠCH — không một dòng
  EXT4/jbd2/I/O error nào, dù đĩa chuyển emergency_ro 2 lần. Nếu filesystem
  trong VM hỏng thật thì kernel VM phải kêu; nó im lặng → bệnh nằm ở tầng
  dưới (host storage / thin pool). Chốt bằng lời staff `Bhadoria420` (15:55,
  ticket #363): _"our main node disk is full — wait till we buy a new node"_.
- ✅ **Việc làm được khi VPS chết** (chỉ đụng repo): bổ sung runbook
  `docs/t3-devbox.md` mục 4b (bảng chẩn đoán + checklist khôi phục 6 bước khi
  VM sống lại, gồm fs check → swarm → pm2 → redeploy t3-code → xoay 2 key lộ)
  - decision-log 2 dòng (chờ node mới; checklist khôi phục). KHÔNG làm gì ở
    VM nữa — mọi lệnh sửa đều fail, chỉ tốn công.
- ⏸️ Kế hoạch: chờ staff. Khi VM sống → làm checklist 4b đúng thứ tự, KHÔNG
  deploy gì nặng trước khi fs ổn định qua vài boot.

---

## 2026-09-25 — T3 devbox đổi account + sự cố đĩa VPS emergency read-only

- ✅ Xong: runbook đầy đủ ở `docs/t3-devbox.md` (bản đồ compose `t3-code`,
  đường truy cập, quy tắc vàng tài khoản, runbook đổi account, sự cố đĩa).
  Tóm tắt trạng thái cuối phiên:
  - Devbox authorized `wiothemilo@gmail.com` qua GitHub — đúng GitHub chủ
    repo Protogon (`wiothemilo-lang/Autoreply-and-anti-nuke-raid`). Login
    đầu tiên nhầm identity (2 Gmail + 2 GitHub) → app điện thoại không thấy
    environment dù relay provisioned. Bài học: **app và devbox phải cùng
    tài khoản T3, cùng provider**; mở login URL bằng cửa sổ Ẩn danh.
  - Di vật T3 host cũ (pre-Dokploy, v0.0.42 ở `/root/.local/bin/t3`): đã
    `t3 connect logout` xoá credential; không chạy server trên host nữa
    (bind 3773 thất bại âm thầm vì docker-proxy giữ port — từng gây nghi
    sai rằng `t3.protogon…` là host cũ trả lời).
- 🚨 **Sự cố hạ tầng: đĩa gốc VPS bị kernel chuyển emergency read-only**
  (phát hiện khi `t3` trên host báo EROFS; `mount` thấy
  `ext4 (rw,…,emergency_ro)`; `touch /tmp/x` xác nhận). Chẩn đoán sai ban
  đầu: tưởng T3 host cũ chiếm port / tưởng lỗi T3 — thực ra là filesystem.
  Chữa đúng: **không cài/vá gì thêm, `sudo reboot`** → fsck tự quét sửa lúc
  boot (ext4 flag lỗi) → FS sạch, toàn hệ hồi sinh (pm2 bot online, 8
  container Up, tunnel/dashboard 200, không mất dữ liệu). Bài học ghi trong
  runbook mục 4: gặp EROFS rải rác → `mount | grep " / "` TRƯỚC khi chẩn
  đoán sâu app.
- 🧠 Ghi chú kỹ thuật: `ps aux` trên host thấy `t3 serve --host 0.0.0.0
--port 3773` (node wrapper + native binary) là **process của devbox
  container** — bình thường, đừng nhầm với T3 host cũ.

---

## 2026-09-24 — Deploy production bot lên commit b1f70ba

- Xong: pull fast-forward `cac6e0c` → `b1f70ba`; `bun.lock` không đổi; Convex production đã deploy; `protogon-bot` restart và ổn định.
- File đụng: không có file mã nguồn cục bộ; chỉ cập nhật `docs/agent-journal.md`.
- Kiểm chứng: `61/61` CJS · `11/11` TS · tsc/lint/format OK · Convex deploy OK · PM2 `online`, `↺ 15`, uptime 70s.
- Tiếp theo: không có, chờ yêu cầu mới.

---

## 2026-09-24 — Production live: dashboard tự host trên VPS qua Cloudflare Tunnel

- ✅ Xong: dashboard Protogon LIVE tại `https://protogon.dpdns.org` (HTTP 200,
  SSL Cloudflare biên, code mới nhất) + Dokploy panel tại `https://panel.protogon.dpdns.org`.
  Người dùng đã thêm OAuth redirect URI + đăng nhập Discord thành công.
  Toàn bộ MIỄN PHÍ — không cần Meowlix (provider) mở cổng inbound nào.
- 🧩 Chuỗi hạ tầng được dựng hôm nay (đã verify từng mắt xích):
  1. Domain miễn phí `protogon.dpdns.org` từ DigitalPlat (nằm trong Public
     Suffix List → dùng được với Cloudflare; `us.kg` đang PAUSED đăng ký —
     mất 1 lượt, đổi sang `dpdns.org`). NS trỏ `pat`+`quincy.ns.cloudflare.com`.
  2. Cloudflare zone Active → **không dùng Zero Trust UI** (đòi credit card) —
     tạo tunnel bằng CLI: `cloudflared tunnel login` → `tunnel create meowlix`
     → route dns → config.yml → `service install`. Tunnel UUID
     `30583a3c-4f9b-4e37-a6ee-fd6695352e04` (kèm trong config trên VPS).
  3. Tunnel nối 2 hostname: `panel` → localhost:3000 (Dokploy),
     `protogon.dpdns.org` → localhost:8080 (app). CNAME `@` và `panel` →
     `<UUID>.cfargotunnel.com`, Proxied 🟠.
- 🐛 Chẩn đoán dài hôm nay (bài học để đời): Meowlix chặn TOÀN BỘ inbound TCP
  ở tầng provider (ping thông, ufw inactive, kể cả SSH public — chỉ tunnel
  outbound mới qua). Trong VPS lại dính 502 giữa Traefik (container thường)
  và swarm service: DNS overlay phân giải được (10.0.1.8) nhưng connection
  refused — bệnh VIP overlay vs container thường trên môi trường LXC/Proxmox,
  KHÔNG đáng đánh nhau → đường vòng sạch: phát port Host-mode 8080→80 trong
  Dokploy (Advanced → Ports) + trỏ cloudflared thẳng `localhost:8080`, bypass
  Traefik/Traefik-label hoàn toàn. Traefik vẫn chạy song song cho panel.
- 📁 Tài liệu: `docs/deploy-dokploy.md` đã bổ sung DuckDNS PSL, Cloudflare
  Tunnel (quick + named), hàng lỗi provider-chặn-inbound.
- ⚠️ Việc còn treo nhẹ (không gấp): xoá zone cũ `protogon.us.kg` trong
  Cloudflare; container Traefik không route được qua overlay — nếu sau này
  muốn domain thứ 2 qua Traefik phải đào tiếp (hoặc lặp lại mẹo Host-port).
- ▶️ Tiếp theo: không có — production ổn định, chờ feedback người dùng.

## 2026-09-24 — Audit Convex lần 2: bỏ 2 full-scan trong batch tick 60s

- ✅ Xong: rà lại toàn bộ query convex/ — còn 10 điểm collect() không index;
  xếp hạng theo tần suất × kích thước bảng, vá 3 điểm đắt nhất:
  - `buildHiddenJobs` (chạy MỖI 60s qua bot_tick:getPendingJobs) từng quét
    toàn bảng `reactionRolePanels` + `giveaways` → giờ dùng 2 index mới
    `by_enabled` / `by_status`, chỉ lấy panel CHƯA gửi + giveaway ĐANG chạy.
    Đắt nhất vì panel/giveaway đã kết thúc KHÔNG bao giờ bị xoá (chủ đích lưu
    lịch sử) → bảng phình dần, quét mỗi phút sẽ chậm dần theo thời gian.
  - `getVerifySendPanelGuilds` (fallback tick) quét toàn bảng guilds →
    `by_botInGuild` có sẵn.
- 🟢 Cố tình giữ nguyên (có lý do): `backup:botGetPending` (fallback, bảng
  guilds đang có bot quản lý được) · `sessions.me` / `backup:listMine`
  (per-user, kích thước bounded) · admin stats (admin-only) · `threatIntel`
  (raidSamples giới hạn 500/guild) · per-guild webhook lookup trong
  buildHiddenJobs (đã dùng index by_guildId — đọc nội bộ Convex tính theo doc
  quét, không phải N+1 mạng).
- 📁 File đụng: `convex/schema.ts` (+2 index), `convex/hidden.ts`,
  `convex/guilds.ts` — không đổi hợp đồng bot ⇄ Convex (không đổi tên function
  hay field bot đọc).
- 🧪 Kiểm chứng: convex codegen tạo 2 index mới · tsc · test 61/61 CJS ·
  11/11 TS · lint · format · contract · settings-signal · repo-map · i18n —
  xanh đủ. Bài học: mock db của test-bot-tick-settings đã hỗ trợ withIndex sẵn
  nên đổi query style không vỡ test.
- ▶️ Tiếp theo: không có — khi server lớn hơn (>500 guild) xét thêm index
  boolean `verifySendPanel` nếu fallback trở thành đường chính.

## 2026-09-24 — Vá rò file ảnh greeting + hoàn tất luồng 6-9 greeting e2e

- ✅ Xong: tiếp nối phiên gián đoạn — LUỒNG 6-9 của `test-greeting-flow-e2e.ts`
  (nền CDN, SSRF chặn, upload ảnh nền qua storage giả, goodbye card riêng,
  autorole trễ + welcomeRandom bỏ dòng trống) đã viết đủ nhưng CHƯA commit;
  chạy thử bộc lộ 1 lỗi thật còn sót → vá + thêm 7g chặn tái diễn. 62/62.
- 🐛 Bug thật (rò file storage vĩnh viễn): phép kiểm tra "file còn dùng ở ô
  khác" trong `removeGreetingImage` lẫn vòng dọn của `updateSettings` đều
  BAO GỒM cả ô đang bị xoá — `guild[slot]` lúc đó vẫn còn URL cũ (patch chạy
  sau) nên `every()` luôn false → ảnh cũ không bao giờ được dọn khỏi Convex
  storage. `saveGreetingImage` không sai vì nó lọc `otherSlots` trước. Vá:
  loại ô đang xoá khỏi phép kiểm tra ở CẢ 2 chỗ.
- 📁 File đụng: `convex/guilds.ts`, `scripts/test-greeting-flow-e2e.ts`
  (luồng 6-9 + 7g: xoá qua updateSettings cũng dọn file).
- 🧪 Kiểm chứng: greeting e2e 62/62 · test 61/61 CJS · 11/11 TS · tsc · lint ·
  format · convex codegen · contract (80 call) · settings-signal self-test.
- ▶️ Tiếp theo: cài Dokploy trên VPS theo `docs/deploy-dokploy.md` (đã có sẵn
  `Dockerfile.web` — build dashboard, bot vẫn chạy Bun/pm2 trực tiếp).

## 2026-09-24 — Test sâu backup + welcome + lệnh prefix/slash xuyên 3 tầng

- ✅ Xong: 3 suite e2e xuyên tầng theo cùng một khuôn mẫu "dispatcher thật →
  handler thật → Convex handler thật trên ctx.db Map":
  - `test-backup-flow-e2e.ts` thêm luồng 6-10: restore (tạo lại role/kênh/emoji/
    sticker TẬN TAY), import file .msc bot nuke (phát lại tin nhắn qua webhook
    giữ tên người gửi + thứ tự), file rác → báo lỗi dashboard, backup ma →
    tick không trả job, GitHub chết → backup vẫn lưu. 74/74.
  - `test-greeting-flow-e2e.ts` (mới): dashboard updateSettings thật → tick tín
    hiệu settingsChangedAt → ConvexStore cache TTL tự xoá → member join → thẻ
    PNG canvas thật + DM + autorole + RAID-SAFE lockdown. 33/33.
  - `test-commands-flow-e2e.ts` (mới): lệnh prefix + slash — đổi prefix chạy
    ngay lượt sau, autoreply thêm/trả lời/xóa theo rule thật, quyền Manage
    Guild chặn đủ nhánh, backup now đặt cờ mà tick thật nhặt được, /mod timeout
    ghi case tăng dần + log tới kênh log qua webhookHub thật. 41/41.
- 🐛 Bug mock (không phải production): (1) mock db.patch mutate in-place lệch
  semantics Convex (document bất biến, patch = phiên bản mới) — handler đọc lại
  field vừa xoá và bỏ qua storage.delete; (2) patch test thay store.client bằng
  Proxy riêng làm MẤT logic CONFIG_WRITE_MUTATIONS tự xoá cache của production →
  phải patch ở TẦNG DƯỚI NHẤT (ConvexHttpClient.prototype) dưới proxy của store;
  (3) test flaky rotateLogs theo ngày thật — cố định mốc giờ tất định.
- 📁 File đụng: `scripts/test-backup-flow-e2e.ts`, `scripts/test-greeting-flow-e2e.ts`,
  `scripts/test-commands-flow-e2e.ts`, `scripts/test-boost-modules.cjs`, `AGENTS.md`
  (số suite TS 9→10→11).
- 🧪 Kiểm chứng: 61/61 CJS · 11/11 TS · tsc web+convex · lint · format · repo-map ·
  convex-contract — xanh đủ. Commit `bb8f61c` + `fce5570` đã push main.
- ▶️ Tiếp theo: không có — chờ feedback.

## 2026-09-23 — Dọn sạch từ điển chết + rà pháp lý + tối ưu relay index

- ✅ **Xong nợ cũ "dọn 119 bản dịch chết + 12 DE mồ côi"** (thực đo lúc chạy: 123 EN chết + 12 DE
  mồ côi + 195 bản DE đối xứng theo sau): viết `scripts/_i18n-dead-remove.cjs` — xoá entry theo
  đúng bộ lọc của script chẩn đoán (`_i18n-dead-lines.cjs`), backup `/tmp` + kiểm esbuild sau MỖI
  file. `check-i18n` giờ sạch hoàn toàn: **1275 key ⇄ 1586 EN ⇄ 1586 DE, 0 entry chết, 0 mồ côi**.
  Hai bài học ghi vào journal: (1) `parseEntries` của runner từng nuốt NHẦM dòng key kế làm entry
  rớt value → tsc vỡ TS1005 (backup khôi phục được ngay); (2) dựa vào tsc + backup, đừng tin
  script biến-đổi-chạy-một-lần nếu không có bước kiểm cú pháp.
- ✅ **Rà 3 trang pháp lý** (`/terms`, `/privacy`, `/data-deletion`): route công khai không auth ✓,
  footer link đủ 3 ✓, nội dung **3 ngôn ngữ × 26 mục đối xứng** (cổng 3f kiểm cấu trúc) ✓,
  `test-web-contracts` 36 PASS ✓ — đủ điều kiện verify bot (URL riêng, công khai, không cần đăng nhập).
- 🔧 **Tối ưu cân bằng Convex** — rà hết query không index (`withIndex`): mọi đường nóng đã dùng
  index; phát hiện `relaySignatures` THIẾU index `by_createdAt` khiến **4 đường đọc relay full
  scan toàn bảng** (relayStatus, relaySignatures admin, botGetRelaySignatures mỗi 10 phút/guild,
  botCleanupRelay mỗi tick). Thêm index + sửa cả 4 đường: lọc TTL bằng `q.gt("createdAt", …)`,
  cleanup chỉ đọc phần HẾT hạn (`q.lte`) → 0 đọc khi không có gì hết hạn. Bảng tăng theo số
  server (mỗi nguồn tới 10 signature/phút) nên không phải tối ưu cosmetics.
- 🧪 Kiểm chứng: `61/61` CJS · `9/9` TS · tsc web + convex · lint · format · repo-map ·
  contract (199 exports) · i18n 0 FAIL + 0 ℹ️ · coverage 86.37% · mutation 12/12 ·
  codegen OK (index đã tạo trên deployment) · welcome-goodbye 83 PASS · backup 4 suite 114 PASS.
- 📁 File đụng: `src/lib/i18n.{en,de}{,.panels,.labels}.ts`, `convex/{schema,relay}.ts`,
  `scripts/_i18n-dead-remove.cjs` (mới), docs.
- ▶️ Tiếp theo: không có — chờ yêu cầu mới.

---

## 2026-09-23 — Tín hiệu cấu hình: vá nốt 6 chỗ sót + CỔNG chặn cả lớp

- ✅ **Xong việc "▶️ Tiếp theo" của lượt trước** (các mutation cấu hình chưa gắn tín hiệu).
  Không vá bằng mắt: viết cổng tự-dò trước, cổng trả về worklist, rồi vá — nhờ vậy tìm thêm
  được chỗ mà danh sách ghi tay bỏ sót.
- 🐛 **6 chỗ sót thật của cùng lớp bug 30 phút** (thay đổi từ dashboard không tới bot):
  1. `guilds.ts::resetHeat` — nút **"Xóa nhiệt" đứng im tới 30 phút**: cờ `heatResetRequested`
     được bot đọc qua bundle cache, mà `hasPending` phía bot chỉ rút ngắn TTL khi bản **cache ĐÃ
     có cờ** → lần yêu cầu ĐẦU TIÊN (false → true) không được rút ngắn.
  2. `guilds.ts::requestUnlock` — ca "khóa đã hết hạn mà kênh chưa mở" rơi vào TTL 30 phút.
  3. `guilds.ts::updateLockdown` — bật/tắt "khóa kênh khi raid" trễ 30 phút.
  4. `presets.ts::applyPreset` — "Áp preset" ghi cả cục `def.global` (antinuke/joinGate/
     actionBudget) + bảng `antinukeModules`; preset xong bot vẫn chạy cấu hình cũ.
  5. `webhooks.ts` (toggle/update webhook mặc định) — **lớp riêng**: cache webhook phía bot TTL
     **5 phút** ở `webhookHub`, không phải 30 phút. Nay ghi `settingsChangedAt` → tick xoá luôn
     cache webhook của guild đó → áp dụng trong ~1 tick.
  6. **Phía bot tự ghi cấu hình — 7/35 chỗ gọi quên `store.invalidate()`** (bug nặng hơn cả
     nhóm trên, tìm bằng luật B của cổng): server bị **khóa kênh LÂU HƠN cấu hình** vì
     `tickUnlocks` đọc `lockdownUntil` cũ (auto-lock 5 phút thành tới 30 phút); **mở khóa xong bot
     tưởng còn đang khóa** → lần raid sau bị bỏ qua → server mất bảo vệ; **báo cáo ngày gửi lặp**
     (`lastReportAt` cũ ⇒ vẫn "đến hạn" ⇒ gửi lại mỗi tick); **restore xong vẫn chạy cấu hình cũ**.
- 🛠️ **Cách vá chỗ 6: một điểm chặn thay vì 35 chỗ** — proxy sẵn có trong `convex.js` (đang dùng
  để chèn/ xoay botKey) thêm bước xoá cache khi tên mutation thuộc `CONFIG_WRITE_MUTATIONS`
  (9 tên). "Đã đo được 7/35 chỗ quên" là bằng chứng không nên tin vào kỷ luật ở call site —
  và nó cũng gỡ luôn chặn kỹ thuật "không patch được đuôi `backup.js` 2126 dòng".
- 🛡️ **Cổng mới `scripts/check-settings-signal.cjs`** (2 luật, hợp đồng SUY TỪ CODE):
  · **Luật A**: `BOT_FIELDS` = key trong `return` của `getBotConfig` ∩ field khai báo của bảng
  `guilds` trong schema (**101 field** — thêm field mới là tự vào phạm vi kiểm). Mutation nào
  ghi field đó phải có `settingsChangedAt`, hoặc là mutation bot-side trong danh sách của bot
  (proxy tự xoá), hoặc nằm trong ALLOWLIST kèm lý do.
  · **Luật B**: đối chiếu **2 chiều** `CONFIG_WRITE_MUTATIONS` (bot) ⇄ tập suy từ `bot_writes.ts`
  — thêm mutation cấu hình mới mà quên danh sách là CI đỏ.
  · Bắt được cả **gán động** (`patch.lockdownEnabled = …`) và **key tính toán** (`globalPatch[k] = v`)
  — chính là 2 dạng mà bản nháp đầu của cổng bỏ lọt.
  · **Bỏ comment trước khi phân tích** — cần thiết thật: test hồi quy của tôi gỡ CODE ghi tín hiệu
  nhưng comment "// settingsChangedAt: …" còn lại làm cổng báo SẠCH.
- 🧪 **Kiểm chứng**: **61/61 suite CJS** (+1: `test-settings-signal`) · **9/9 suite TS** · `tsc` web +
  convex · `lint` · `format:check` · `check-repo-map` · `check-convex-contract` (199 exports) ·
  `check-i18n` (0 FAIL) · `check-settings-signal --self-test` (**9 case**, gồm case báo nhầm
  `saveBrandingUpload` — cổng từng báo nhầm vì key tính toán vào `botStatus`, đã siết: chỉ tính
  key tính toán khi thân hàm thật sự đụng bảng `guilds`) · `coverage` 86.26% (sàn 58/65) ·
  `coverage:floor` · `test:mutation` 12/12 · convex codegen OK.
  Suite mới còn chạy hồi quy trên **nguồn THẬT**: tách `updateLockdown`/`resetHeat`/`requestUnlock`/
  `applyPreset` từ file thật, gỡ tín hiệu → cổng phải báo đúng field đó (4 case).
- 📁 File đụng: `convex/{guilds,presets,webhooks}.ts`, `bot/src/{convex.js,tick.js,lockdown.js}`,
  `bot/src/handlers/joinGate.js`, `scripts/{check-settings-signal,test-settings-signal}.cjs`,
  `scripts/{test-convex-client,test-tick}.cjs`, `.github/workflows/ci.yml`,
  `.opencode/plugins/guardrails.js` (60→61), `AGENTS.md`, docs.
- ▶️ Tiếp theo: không có việc bắt buộc. Nợ còn lại (không thuộc lớp này): dọn 119 bản dịch EN chết
  - 12 bản DE mồ côi (mục "Đang dở" ở đầu file).

---

## 2026-09-23 — Welcome/Goodbye B: bot tự vẽ THẺ ẢNH PNG theo từng thành viên

- ✅ **Xong**: `bot/src/handlers/welcomeCard.js` vẽ PNG 900×300 — nền người dùng tải lên +
  avatar tròn + nhãn ngôn ngữ server + tên hiển thị + số thành viên; vạch màu nhấn dùng
  chung `welcome/goodbyeEmbedColor`. Gửi kèm dạng attachment, embed trỏ
  `attachment://protogon-card.png`.
- 🔎 **Hai thứ phải khám phá bằng thực nghiệm mới dùng được** (ghi lại để lần sau không mất thời gian):
  1. Máy chủ này **không có font hệ thống nào** (`GlobalFonts.families === 0`) → `fillText`
     im lặng không vẽ gì, ảnh ra PNG hợp lệ nhưng TRỐNG CHỮ. Font KaTeX có sẵn trong máy
     (CMU/KaTeX SansSerif) **thiếu toàn bộ dấu tiếng Việt** → không dùng được. Giải pháp:
     nhúng `bot/assets/fonts/NotoSans-Regular.ttf` (OFL, 569 KB, kèm `OFL.txt`) và nạp
     tường minh. Skia có sẵn bold tổng hợp (`bold 54px`) nên không cần thêm file Bold.
  2. Phép đoán glyph khuyết bằng BỀ RỘNG là sai: trong Noto Sans, chữ **"V" rộng đúng
     bằng glyph khuyết (14.4px)** → bị xoá oan khỏi ảnh (phát hiện qua test: câu
     "Nguyễn Văn A" bị mất chữ V). Đổi sang so **chữ ký điểm ảnh** trên canvas 48×48.
- 🛡️ **Không làm vỡ tính năng chào**: thiếu thư viện/font, ảnh nền hỏng (bị chặn SSRF),
  ném lỗi bất kỳ → trả `null` → gửi embed thường. Thiếu thư viện/font thì bot báo lý do qua
  `status:reportCardCapability` (mutation mới) → `getGuild` trả `botCardReady`/`botCardReason`
  → panel hiện cảnh báo thay vì để người dùng tự đoán. `null` = bot chưa báo (bản cũ).
- 📁 File đụng: `bot/src/handlers/welcomeCard.js` (mới), `bot/assets/fonts/*` (mới),
  `bot/src/handlers/{welcome,lang}.js`, `bot/src/index.js`, `bot/package.json` + `bun.lock`,
  `convex/{schema,guilds,status}.ts`, `src/lib/types.ts`, `src/components/dashboard/*`,
  `src/lib/i18n.{en,de}.panels.ts`, `scripts/test-welcome-card.ts` (mới), `scripts/test-welcome-goodbye.cjs`.
- 🧪 Kiểm chứng: **60/60** CJS · **9/9** TS (thêm `test-welcome-card`: PNG hợp lệ, đúng 900×300,
  đếm điểm ảnh chứng minh CHỮ CÓ VẼ, chữ có dấu, emoji bị bỏ, mất thư viện → lùi an toàn) ·
  `tsc` web + convex · `lint` · `format:check` · repo-map · convex-contract (199 exports) ·
  i18n (0 FAIL) · coverage:floor · mutation 12/12.
- ▶️ **Tiếp theo**: không có — B đã xong. Lưu ý triển khai: VPS cần `bun install` trong `bot/`
  để lấy binary native `@napi-rs/canvas` (một lần), sau đó `/deploy` như bình thường.

## 2026-09-23 — Welcome/Goodbye v3: chèn emoji/kênh, xem trước trực tiếp, tải ảnh + test luồng thật

- ✅ **Xong (A — không thêm dependency)**:
  1. **Emoji tuỳ chỉnh của server**: bot đồng bộ `guild.emojis` lên bảng mới `guildEmojis`
     (`syncEmojis`, chỉ ghi khi danh sách đổi) → `getGuild` trả `emojis` → panel có picker,
     bấm là chèn `<:ten:id>` / `<a:ten:id>` tại vị trí con trỏ. Emoji động nhận đúng `a:`.
  2. **Chèn liên kết kênh** `<#id>` bằng nút (danh sách kênh văn bản đã đồng bộ). Bot không
     escape nên Discord tự vẽ link; `allowedMentions {users:[member], parse:[]}` giữ nguyên
     → không ping ai, không ping @everyone từ nội dung người dùng.
  3. **Xem trước trực tiếp** (`GreetingPreview.tsx`): dựng lại khung Discord (thanh màu, tiêu
     đề, ảnh, thumbnail, emoji CDN, `#kênh`, chip mention) thay cho dòng chữ thô "Xem trước:".
     Cảnh báo @everyone/@here bị chặn + cảnh báo emoji đã bị xoá khỏi server.
  4. **Tải ảnh thật**: banner/thumbnail tải thẳng từ dashboard → Convex storage
     (`generateGreetingImageUploadUrl` + `saveGreetingImage` + `removeGreetingImage`), vẫn giữ
     đường dán URL ngoài. Đổi/xoá ảnh dọn file cũ (chỉ khi không dùng ở ô khác).
- 🐛 **Hai lệch hành vi web ⇔ bot tìm được khi viết preview** (đã vá + test chặn):
  1. Template ngẫu nhiên toàn dòng trống khiến bot gửi **câu mặc định** và **BỎ QUA nội dung
     gốc** người dùng đã cấu hình, trong khi panel hiện nội dung gốc. Nay thứ tự fallback khớp
     hẳn nhau: câu ngẫu nhiên → nội dung gốc → mặc định theo ngôn ngữ server.
  2. `fillTemplate` cắt ở 1500 ký tự **giữa mã emoji** → để lại rác kiểu `<:wio:1234`. Nay
     `sliceSafe()` bỏ nguyên mã bị cắt ngang.
  3. Hồi quy do chính lượt này: bỏ guard `focused` khiến effect reset state mỗi lần `data` đổi
     → **chọn kênh là mất chữ đang gõ dở**. Nay chỉ đồng bộ field có giá trị SERVER thay đổi thật.
- 🧪 **Test "giống thật"**:
  - `scripts/test-backup-flow-e2e.ts` (mới) — luồng backup THẬT xuyên 3 tầng: `requestBackup`
    → `bot_tick:getPendingJobs` → claim → **`bot/src/handlers/backup.js:runBackup` thật** →
    `botStoreBackup`/`botClearBackup` → `importStatus`/`listGuild`. 5 luồng: tạo mới, không đổi,
    Convex từ chối document >1 MB, kèm tin nhắn, emoji/sticker. Convex giả là ctx.db trên Map —
    mọi handler và mọi dòng của runBackup đều là code production.
  - `scripts/test-greeting-preview.ts` (mới) — tokenizer emoji/kênh/mention, mã hỏng, ghép lại
    phải bằng chuỗi gốc, cảnh báo emoji chết.
  - `scripts/test-welcome-goodbye.cjs` — 44 → **69 PASS** (thêm luồng đầy đủ emoji + kênh + ảnh +
    embed + DM + autorole, fallback, sliceSafe).
  - `scripts/test-guild-panel-contract.cjs` — thêm tầng **top-level** (`data.emojis`…) + self-test.
- 🧪 Kiểm chứng: **60/60 suite CJS** · **8/8 suite TS** · `tsc` (web) + `tsc -p convex/tsconfig.json`
  · `lint` · `format:check` · `check-repo-map` · `check-convex-contract` (198 exports) · `check-i18n`
  (0 FAIL) · `coverage:floor` · `test:mutation` 12/12 · convex codegen OK.
- ▶️ **Tiếp theo (B, đã được người dùng duyệt "làm A trước, B sau")**: bot tự VẼ thẻ chào PNG
  theo từng thành viên (avatar + tên + nền tuỳ chỉnh kiểu ảnh chào của Sapphire) — cần thêm thư
  viện canvas phía bot (`@napi-rs/canvas`), chưa cài. Ảnh nền đã có đường upload sẵn từ A.

## 2026-09-23 — Welcome/Goodbye "không hoạt động" + "Backup ngay" không ra bản nào

Người dùng báo 2 lỗi thật. Cả hai đều KHÔNG phải bot hỏng — bot làm đúng phần
việc của nó; lỗi nằm ở dữ liệu web nhận được và ở tín hiệu giữa web ⇄ bot.

- 🐛 **Gốc rễ welcome/goodbye: `convex/guilds.ts` `getGuild` thiếu TOÀN BỘ 24 field
  welcome/goodbye/autorole.** Panel đọc `data.guild.welcomeEnabled`, `welcomeChannelId`,
  `welcomeRandom`, `autoroleRoleId`… nhưng query không trả field nào → công tắc luôn
  hiện TẮT (đọc `undefined`), kênh/nội dung đã lưu không hiện, badge "N đang bật" luôn
  0, và **mỗi lượt bấm "Lưu cài đặt" ghi đè bằng chuỗi rỗng** → xoá luôn nội dung thật
  trong DB. `GuildData.guild` trong `src/lib/types.ts` khai báo đủ + GuildPage ép
  `useQuery(...) as GuildData` nên **tsc mù hoàn toàn** với lớp lỗi này.
- 🐛 **Phụ 1 — độ trễ cấu hình tới 30 phút trong khi giao diện hứa ~3 phút**: cache
  `getConfig` trong bot có TTL 30 phút và chỉ rút ngắn với vài cờ (lockdown/heat/DM/
  verify panel). Bật welcome xong join thử là bot vẫn chạy cấu hình CŨ. `store.invalidate()`
  chỉ được gọi sau khi CHÍNH BOT ghi cấu hình — không nhánh nào cho thay đổi từ web.
- 🐛 **Phụ 2 — chọn kênh rồi bật công tắc là mất kênh**: `Select` chỉ set state, phải bấm
  "Lưu cài đặt" mới ghi; công tắc thì lưu NGAY. Kết quả: `welcomeEnabled=true` +
  `welcomeChannelId=""` → bot `return false` im lặng, không có cảnh báo nào trên web.
- 🐛 **Gốc rễ backup — 4 lỗi cộng dồn thành "bấm Backup ngay xong không có gì"**:
  1. Bot **nuốt lỗi `botStoreBackup`**: chỉ `console.error` rồi vẫn xoá cờ + ghi log
     "Đã tạo backup server" → dashboard không bao giờ biết (thủ phạm thường gặp: document
     Convex tối đa 1 MB, backup kèm tin nhắn của server lớn vượt ngưỡng).
  2. **Bỏ qua vì "server không đổi"** chỉ có log trong Discord, web không nhận gì.
  3. **Không có tín hiệu hoàn tất** nào cho web — nhánh thành công của `backupWatch`
     im lặng, người dùng chỉ thấy cờ chờ biến mất.
  4. **Copy sai thời gian**: hứa "trong khoảng 20 giây" + tự refresh danh sách ở 25s,
     trong khi vòng tick của bot là **180s** → web tải lại quá sớm rồi đứng im.
- ✅ **Vá**: thêm đủ 24 field vào `getGuild` (kèm comment chốt hợp đồng) · tín hiệu
  `settingsChangedAt` (schema) được ghi ở 6 đường cấu hình của dashboard (updateSettings,
  setAntinukeGlobal, updateModule, updateAltConfig, autoreplies ×3, setRestoreOptions,
  setAutoBackup) → `bot_tick:getPendingJobs` trả `settingsChanges` → tick của bot xoá cache
  đúng guild (mỗi thay đổi 1 lần, không xoá lặp) · panel welcome lưu kênh ngay khi chọn +
  chặn bật khi chưa có kênh · bot báo `botReportBackupError` (kèm hướng dẫn "tắt Kèm tin
  nhắn") + log đỏ khi lưu thất bại, KHÔNG ghi log thành công · `botClearBackup` ghi
  `backupFinishedAt` + `backupUnchanged` · `importStatus` trả 2 field mới + `requestBackup`
  xoá mốc cũ · panel: banner "Đang tạo backup (~3 phút)", toast kết quả (tạo mới / không
  đổi), cảnh báo sau 4 phút, copy đúng thời gian, 12 key EN/DE mới.
- 🛡️ **Cổng mới chặn đúng lớp lỗi này** (không chỉ vá 1 chỗ):
  `scripts/test-guild-panel-contract.cjs` — phân tích tĩnh 3 chiều (field panel đọc ⊆
  getGuild trả; `GuildData.guild` khai báo ⊆ getGuild trả; khoá 24 field welcome) +
  self-test + case hồi quy chạy trên WelcomePanel THẬT với getGuild cũ → đỏ 25 field
  (đúng bug). Thêm `scripts/test-bot-tick-settings.ts` cho đầu producer của tín hiệu.
- 🧪 Kiểm chứng: **60/60 suite CJS** · **6/6 suite TS** · `tsc` · `lint` · `format:check` ·
  `check-repo-map` · `check-convex-contract` (194 exports) · `check-i18n` (0 FAIL, 0 bản dịch
  chết mới do lượt này) · `coverage:floor` (13 engine đạt sàn) · `test:mutation` 12/12 mutant
  bị giết · `bun convex dev --once` OK · preview ready (index + WelcomePanel + BackupPanel
  transform HTTP 200) · 12/12 khoá dịch mới tra được ở EN + DE.
- 📁 File đụng: `convex/{guilds,schema,bot_tick,bot_writes,backup,antinuke,altDetection,autoreplies}.ts`,
  `bot/src/{tick.js,handlers/backup.js}`, `src/components/dashboard/{WelcomePanel,BackupPanel}.tsx`,
  `src/lib/i18n.{en,de}.panels.ts`, `scripts/test-{silent-error-reporting,tick,backup-convex}.*`,
  `scripts/test-{guild-panel-contract.cjs,bot-tick-settings.ts}`, `.opencode/plugins/guardrails.js`,
  `AGENTS.md`
- ▶️ Tiếp theo: các mutation cấu hình còn lại chưa gắn `settingsChangedAt` (hidden/*, webhooks,
  relay, threatIntel, presets, guilds.updateLockdown) — cùng lớp lỗi trễ 30 phút, nối tiếp khi cần.

---

## 2026-09-22 — Trang pháp lý 3 route + rà soát copy AI-slop + siết cổng nội dung đa ngữ

- ✨ **Ba trang pháp lý công khai, URL riêng**: `/terms` · `/privacy` · `/data-deletion` (Discord chỉ
  xác minh bot khi ToS + Privacy có URL riêng, không cần đăng nhập — dùng luôn tên miền dashboard,
  không phải nuôi site phụ). Nội dung thật 3 thứ tiếng ở `src/lib/legalContent.ts`: **3 văn bản ×
  3 ngôn ngữ × 9 mục**, viết theo đúng dữ liệu bot thật (bảng `users/sessions/guilds/modActions/
guildBackups/antinukeEvents/memberJoins`, backup AES-256-GCM, gist GitHub, phiên dashboard).
- 🎨 `src/pages/LegalPage.tsx`: MỘT component dùng chung cho 3 route (khác tham số `slug`) — layout
  editorial (mục lục sticky, mục đánh số 01/02…, khối tóm tắt, liên kết chéo 3 văn bản, CTA liên hệ,
  nút về đầu trang), đi qua `translate()` như mọi trang khác. Đổi văn bản tự cuộn về đầu trang.
- 🔍 **Cổng i18n mới 3f — không có lỗ miễn trừ**: file đánh dấu `@i18n-content` được miễn luật "nhãn
  dữ liệu phải có bản EN", ĐỔI LẠI phải qua kiểm tra CẤU TRÚC bằng parser: cây `vi` vs `en`/`de` phải
  trùng đường dẫn, không ô rỗng, không đoạn nào giữ nguyên tiếng Việt. 3 test mới trong
  `test-i18n.cjs` (đủ 3 ngôn ngữ → xanh; thiếu nhánh DE → đỏ; BỎ marker → vẫn đỏ vì luật nhãn dữ liệu)
  chứng minh miễn trừ không phải lỗ.
- 🧹 **Rà soát copy AI-slop/sai** (đợt này): bỏ tên model/hãng khỏi câu chào hàng (`AI Mimu v2.5` →
  "hệ thống đọc lại hàng trăm tin nhắn…"), bỏ **4 chỗ gọi tên bot đối thủ** ("kiểu Carl-bot" → "embed
  hình phạt chi tiết" / "(hình phạt, lý do, người xử lý)"), sửa câu nói **sai số module** ("…cùng 12
  module chống nuke khác" sau danh sách 8 module → "Đang hiển thị 20/32 module. 12 module chống nuke
  còn lại bật/tắt trong dashboard."), và Haimiya hết bị quảng cáo là "chỉ tiếng Việt" (nay đúng: trả
  lời theo ngôn ngữ đang chọn) — kèm bản EN/DE cho mọi câu mới.
- 🐛 **Bug tương phản thật ở trang chủ**: khối "Khóa kênh khi raid" hardcode `text-white` + `bg-white/5`
  → ở theme SÁNG là chữ trắng trên nền trắng, không đọc được. Chuyển sang token theme
  (`border-border`/`bg-secondary`/`text-foreground`) + test chặn tái diễn trong `test-web-contracts.cjs`
  (bỏ qua dòng comment).
- 🧪 `test-web-contracts.cjs` +21 case: 3 route pháp lý tồn tại, KHÔNG bọc `RequireAuth`, đứng trước
  catch-all; footer trỏ đủ 3; `legalContent.ts` có marker + đủ 3 bộ ngôn ngữ + mỗi slug đủ 3 bản;
  sitemap có 3 URL; chuỗi `translate("…")` không còn tên bot khác.
- 📄 `docs/repo-map.md` (+2 dòng), `public/sitemap.xml` (+3 URL), `public/llms.txt` (danh sách trang
  công khai + sửa câu "Haimiya tiếng Việt").
- 🐛 Sửa **regression tiềm ẩn từ lượt trước**: `scripts/test-haimiya-web.ts` bắt cứng cụm "riêng tư"
  trong câu trả lời OWNER_ONLY_ANSWER (đã đổi giọng ở đợt siết rò rỉ tính năng ẩn) → 5/5 suite TS
  đang đỏ. Nay khớp theo NGỮ NGHĨA (`/riêng tư|riêng của chủ sở hữu bot|không chia sẻ công khai/`).
- ✅ Kiểm chứng: `59/59 suites` · `test:ts 5/5` · `tsc` · `lint` · `format:check` · `check-repo-map`
  (11 trang) · `check-convex-contract` · `check-i18n` (0 FAIL) · `bun convex dev --once` OK.

---

## 2026-09-22 — Dọn bản dịch chết: xong 12 entry rồi bị CHẶN bởi công cụ patch với chuỗi tiếng Việt

- ✅ Xoá **12 entry chết** trong `src/lib/i18n.en.ts` (bản cũ của các câu đã viết lại: "Tắt nếu không
  muốn cảnh báo…", "Từ ngữ tối đa 40 ký tự", "Xem thêm..."…). Mỗi key đều đối chiếu bằng
  `scripts/_i18n-dead-lines.cjs` (không xuất hiện ở `src/` + `convex/`) trước khi xoá.
- 🚧 **Không dọn hết trong phiên này — chặn ở công cụ, không phải ở code.** `str_replace` trả "old
  string not found" cho MỌI entry chứa tiếng Việt của `i18n.en.ts`, dù đã loại trừ từng giả thuyết:
  - `grep` + script đọc file khẳng định dòng tồn tại và **đúng NFC** (kiểm codepoint: ả = 1EA3,
    ệ = 1EC7);
  - gửi lại ở dạng **NFD** (`a + U+0302 + U+0301`) vẫn "not found" → không phải lệch chuẩn hoá phía
    mình;
  - `oldString` **ASCII** trong CÙNG file (`"Backup server": "Server backup",`) áp bình thường;
  - `write_file` ghi tiếng Việt xuống đĩa **đúng NFC** (kiểm bằng codepoint) → loại trừ "transport
    làm hỏng tiếng Việt".
    ⇒ Chỉ nhánh _so khớp khi thay thế_ lỗi, và chỉ với ký tự có dấu. Đã báo người dùng; **không lách
    bằng shell** vì luật môi trường cấm sửa file bằng sed/script.
- ⚠️ Nợ phát sinh cần dọn cùng lượt sau: 12 bản DE của 12 entry vừa xoá giờ là **DE mồ côi** (guard báo
  MỀM, không làm đỏ CI).
- 🧪 Kiểm chứng (xanh hết): **59/59 suites** · `tsc` · `lint` · `format:check` · `check-i18n` (0 FAIL).
- 📁 File đụng: `src/lib/i18n.en.ts`, `docs/agent-journal.md`

---

## 2026-09-22 — Trang chủ: 2 danh sách module chưa dịch + cổng i18n bắt được đúng kiểu lỗi này

- 🐛 Người dùng báo (ảnh chụp panel "Schutzmodule aktiv"): người dùng DE đọc nguyên tiếng Việt 20
  nhãn module. **Không phải thiếu bản dịch** — cả 20 nhãn đã có EN + DE trong `i18n.en|de.labels.ts`
  và `i18n.en|de.ts`; gốc rễ là `AntiNuke` (`src/components/landing/sections.tsx`) render `{m}`
  thẳng trong `.map()`. Mảng khai báo NGOÀI JSX nên không phải JsxText (cổng 3) cũng không phải
  `{x.label}` (cổng 3d) → **cả hai cổng mù**, chuỗi VI không bao giờ bị đòi bản dịch.
- ✅ Vá: `{translate(m)}` cho cả `nukeModules` lẫn `modModules`, kèm ghi chú `// i18n-ok` nêu rõ
  "nhãn dịch lúc render" để không ai tưởng chuỗi VI còn sót là bug.
- 🛡️ Thêm cổng CỨNG **3e** vào `scripts/check-i18n.cjs`: parser TS tìm `ARR.map((p) => …)` với ARR
  là mảng chuỗi VI khai báo trong CÙNG file rồi bắt `>{p}` chưa bọc `translate()`. Bỏ qua `key={p}`
  (thuộc tính, không phải chữ hiển thị) và mảng nhập từ file khác (không đủ dữ liệu để phán —
  tránh báo nhầm). Miễn trừ: `// i18n-ok` trong 2 dòng trên lời gọi `.map()`.
- 🧪 Đo TRƯỚC khi vá bằng script thăm dò AST tạm (`scripts/_i18n-raw-render-probe.cjs`, đã xoá):
  đúng 2 điểm (dòng 405/421); sau khi vá về **0**, và guard mới bắt lại được khi tạm khôi phục code cũ
  (đã kiểm bằng `git stash` file đó rồi pop lại).
- 🧪 `scripts/test-i18n.cjs` +**2 case**: fixture mảng VI render `{m}` ⇒ cổng phải đổ; bọc
  `translate(m)` ⇒ phải xanh (đối chứng, chứng minh test không xanh vô nghĩa).
- ℹ️ Quét thêm toàn `src/`: không còn chỗ nào dùng mảng VI + `.map()` inline khác.
- 🧪 Kiểm chứng: **59/59 suites** · `tsc` · `lint` · `format:check` · repo-map · convex-contract ·
  `check-i18n` (0 FAIL) — tất cả xanh.
- 📁 File đụng: `src/components/landing/sections.tsx`, `scripts/check-i18n.cjs`,
  `scripts/test-i18n.cjs`, `docs/{agent-journal,decision-log}.md`

---

## 2026-09-22 — Cổng i18n: vá 2 lỗi cổng tự-báo-nhầm, thêm mục "DE mồ côi", dọn 251 entry chết

- 🐛 2 lỗi của `scripts/check-i18n.cjs`, đều kiểu "cổng tự lừa mình":
  1. Đọc key từ điển ở nhánh NHÁY ĐƠN lấy nguyên văn ⇒ key chứa escape (`\n`, dấu `"`) không bao giờ
     khớp key trong code — bản dịch ĐÃ CÓ mà vẫn báo "THIẾU EN" (lộ ra đúng lúc bọc `translate()` cho
     câu xác nhận khôi phục nhiều đoạn).
  2. `codeFiles` chỉ loại base dict (`i18n.en.ts`/`i18n.de.ts`) ⇒ key sống sót nhờ entry của CHÍNH NÓ
     trong `i18n.*.panels.ts`/`.labels.ts` không bao giờ bị báo là chết (từ điển tự quét chính mình),
     che mất 223 bản dịch chết.
- ✅ Thêm mục báo **mềm** "bản DE mồ côi" (key DE không có bản EN): rác không bao giờ hiển thị vì
  tra cứu theo chuỗi VI + thiếu EN thì rơi về VI. Cố ý để mềm — nợ vệ sinh từ điển không nên làm đỏ CI.
- ✅ Dọn **251 entry chết** (bản cũ của các câu đã viết lại: tiền tố trùng, hậu tố khác):
  `i18n.en.panels.ts` 41 · `i18n.de.panels.ts` 41 · `i18n.en.ts` 85 · `i18n.de.ts` 84. Mỗi key đều
  được grep toàn `src/` (trừ từ điển) + `convex/` trước khi xoá.
- 🧪 `scripts/test-i18n.cjs` +1 case (fixture DE mồ côi ⇒ cổng báo nhưng vẫn xanh) và ghim `stdio` cho
  tiến trình con — trước đây case ĐỐI CHỨNG in ❌ của guard ra màn hình, dễ tưởng suite đỏ.
- ⚠️ Còn tồn (đo được, không giấu): 97 bản EN chết + 60/38 bản DE + 5 bản DE mồ côi → xem "Đang dở".
- 🧪 Kiểm chứng: 59/59 suites · tsc · lint · format · repo-map · contract · check-i18n xanh.
- 📁 File đụng: `scripts/check-i18n.cjs`, `scripts/test-i18n.cjs`,
  `src/lib/{i18n.en.ts,i18n.en.panels.ts,i18n.de.ts,i18n.de.panels.ts}`,
  `docs/{agent-journal,decision-log}.md` + script audit tạm `scripts/_i18n-dead-lines.cjs`

---

## 2026-09-20 — Kiểm tra sức khỏe AI bot + huấn luyện nhận diện raid/nuke

- 🔍 Chẩn đoán: chain fallback + offline an toàn vẫn tốt (test xanh); Kira gateway live (44 model) NHƯNG 2 default đã chết — Groq `llama-3.3-70b-versatile` (retire 08/2026) và Kira `mimo-v2.5-free` (không còn trong danh sách live). Bot không có self-heal như `haimiya.ts` → call model chết đốt cả chain.
- ✅ Vá `bot/src/ai.js`: default Groq → `openai/gpt-oss-120b`, Kira → `mimo-v2.5`, tự vá 400/404 thử lại 1 lần cùng provider, `KIRA_USE_PROXY=1` opt-in qua proxy retry local.
- ✅ "Huấn luyện": few-shot raid/benign + checklist dương tính giả + hiệu chuẩn confidence (≥0.8 chỉ khi ≥2 tín hiệu) cho cả 3 prompt; `classifyViolation` nhận `knownThreats` — mẫu scam bot tự học từ raid thật (filters → messages → AI, 0 token).
- 🧪 Test: ai-fallback +2 case (self-heal, prompt markers) · antinuke-ai +1 (knownThreats passthrough) · misfire-guard +2 (getter) · chat-flow-classify sửa mock (chỉ đọc user msg, ví dụ system không tính là tín hiệu) · eval live tay `scripts/test-ai-raid-eval.mjs` (6 case, SKIP khi không key). 55/55 suites · tsc · lint · format · repo-map · contract · i18n xanh.
- 📁 File đụng: `bot/src/{ai.js,handlers/filters.js,handlers/antinuke/{ai,messages}.js}`, `bot/README.md`, `AGENTS.md`, `scripts/{test-ai-fallback,test-antinuke-ai,test-misfire-guard,test-chat-flow-classify}.cjs` + mới `test-ai-raid-eval.mjs`, `docs/{decision-log,agent-journal}.md`
- ▶️ Tiếp theo: chạy `node scripts/test-ai-raid-eval.mjs` trên VPS (có key) để đo chính xác/trễ thực tế sau đợt huấn luyện này.

---

## 2026-09-20 — Nâng cấp nhận diện raid + vá log sai kênh/trùng (massJoin, routing, raidIntel)

- 🐛 3 gốc rễ tìm bằng test RED trên code cũ:
  1. `handleRaidJoin` multi-fire: mỗi join vượt ngưỡng chạy lại toàn pipeline → N-T+1 log "Raid thành viên!" + phạt lặp + recordEvent/sample trùng (test cũ còn ghi nhận hành vi bug).
  2. `deliverViaWebhooks` gửi case ban/kick qua webhook mặc định ở kênh log chung thay vì kênh hình phạt đã cấu hình (sai kênh); `inferEventType` gắn nhãn "raid" cho mọi log antinuke.
  3. Gate cụm ratio≥0.5 với điểm≥2 coi acc mới đơn lẻ là raid → báo raid oan sóng bạn bè acc mới.
- ✅ Vá: wave dedupe 1 sóng=1 xử lý (markHandled + reset joiners) · `raidLikely` yêu cầu ≥1 tín hiệu phối hợp cứng/≥2 mềm + `joinWaveVerdict` 3 mức raid/watch/calm (calm im lặng, watch vàng, raid đỏ) · gate cá nhân 3→4 · AI `aiAnalyzeRaid` phủ quyết trước phạt · `huntRaidSource` audit hủy diệt +5 / lành tính +2 · routing webhook đúng kênh + `inferEventType` export để test.
- 🧪 Test: false-positive +3 case (27), member-layers +4 (22, gồm dedupe/AI veto/gate 4), webhook-hub +10 routing (29), antinuke-ai +1 (40). 55/55 suites · tsc · lint · format · repo-map · convex-contract xanh.
- 📁 File đụng: `bot/src/handlers/antinuke/{shared,members,raidIntel,index}.js`, `bot/src/{util,webhookHub}.js`, 4 suite test, `docs/{decision-log,agent-journal}.md`
- ▶️ Tiếp theo: theo dõi production xem còn báo raid oan/kênh sai không; cân nhắc ngưỡng `raidLikely` nếu raid tool né (đổi tên/avt).

> Lưu ý phiên 20/09/2026: local từng đi sau `origin/main` 3 commit (đợt i18n).
> Nếu thấy cây thiếu `src/lib/i18n.tsx`/`LangSwitch.tsx` → pull trước khi làm.

---

## 2026-09-20 — Vá bot tự xoay botKey khi bị Convex từ chối + deploy production

- 🐛 Sự cố deploy thật: sau `pm2 restart`, Convex từ chối mọi call (`Chìa khóa
bot không hợp lệ (botKey)`) — file cache `/protogon/bot/.bot-key` lệch seed
  phía server, và `ensureBotKey()` chỉ bootstrap khi CHƯA có key → bot kẹt
  vĩnh viễn, phải nhờ người xóa tay cache. Chữa tức thời: xoay key thủ công
  (xóa cache → restart → bot bootstrap, prewarm 0/8 → 8/8).
- ✅ Vá gốc rễ `bot/src/convex.js`: `isBotKeyRejection()` nhận diện lỗi từ chối
  key (so khớp thông điệp đặc thù của botAuth.ts — không nhầm lỗi mạng); proxy
  `query/mutation/action` bắt lỗi này → `rotateBotKey()` (bỏ key + xóa cache
  file + bootstrap lại qua Discord token) → **retry đúng call đó 1 lần**. Lỗi
  mạng/validator khác KHÔNG xoay oan; xoay dồn dập bị chặn (flag `_rotating`).
- 🧪 TDD: thêm 4 case vào `scripts/test-convex-client.cjs` (red trên code cũ:
  call bị từ chối → chết, 0 lượt xoay; xanh sau vá: 1 lượt xoay + retry thành
  công + cache file ghi lại key mới + lỗi mạng không xoay). 28 pass.
- 🧪 Deploy: pull up-to-date · 4 lớp xanh · Convex bỏ qua (không đổi convex/) ·
  pm2 online ổn định, sync nhịp đều, prewarm 8/8, guild mới join được bắt.
- ▶️ Tiếp theo: không có — chờ yêu cầu mới

---

## 2026-09-20 — Review toàn bộ bot/src: vá 4 bug bảo mật/hành vi

- 🐛 4 bug thật khi review ~15k dòng `bot/src/`:
  1. `antinuke/messages.js` gọi `reportSignatureBatch` 2 lần liên tiếp trong
     nhánh raid → Convex dedupe tăng weight mỗi lần → 1 server tự nâng weight
     signature 1→2, vượt `MIN_WEIGHT_AGED=2` → signature "xác nhận bởi 1
     server" được phân phối toàn mạng (vỡ chống đầu độc relay).
  2. `joinGate.js` burst auto-lockdown chỉ gọi `botUpdateLockdown` (cờ tính
     năng) — không gọi `botLockState { until }` → `lockdownUntil` không bao
     giờ được ghi → `tickUnlocks` không mở → server khóa kênh VĨNH VIỄN.
  3. `interactionCreate.js` khai báo Map `verifyAttempts` (rate-limit captcha
     DM) + vòng dọn, nhưng KHÔNG BAO GIỜ check → spam nút "Nhận mã" = bot DM
     vô hạn. Vá: check 3 lần/10 phút trước khi tạo mã.
  4. `captchaStore.verifyCode` không hủy mã khi sai → brute-force 10^6 tổ hợp
     trong cửa sổ 5 phút đoán trúng captcha 6 chữ số. Vá: sai 5 lần hủy mã.
- ✅ Thêm suite `scripts/test-bot-contracts.cjs` (hermetic: regex + require
  captchaStore) chặn cả 4; suite 54 → **55**.
- 📁 File đụng: `bot/src/handlers/antinuke/messages.js`, `bot/src/handlers/joinGate.js`,
  `bot/src/handlers/interactionCreate.js`, `bot/src/captchaStore.js`,
  `scripts/test-bot-contracts.cjs`, `AGENTS.md`, `docs/repo-map.md`,
  `.opencode/plugins/guardrails.js`
- 🧪 Kiểm chứng: 55/55 suites · tsc · lint · format · repo-map · convex-contract xanh

## 2026-09-20 — Lá chắn hợp đồng web (test-web-contracts) + vá 3 bug dashboard/landing

- 🐛 3 bug thật khi scan `src/`:
  1. `OverviewPanel.RecentEvents` đọc `localStorage.getItem("wio_session_token")`
     thô → chế độ "Lưu đăng nhập" gửi blob JSON `{"t","e"}` làm token (backend
     từ chối), chế độ session gửi `""` → khối "hoạt động gần đây" luôn trắng.
     Vá bằng `getSessionToken()`.
  2. `Landing` dispatch event `"haimiya-open"` (hero + `HaimiyaSection`) nhưng
     KHÔNG mount `<HaimiyaChat/>` → bấm "Hỏi Haimiya" chết lặng. Vá: mount chat.
  3. `AnalyticsPanel` + `AuditLogPanel` chết (không ai import) vẫn nằm repo →
     hiểu nhầm còn dùng. Đã xoá (lịch sử thật do `GuildHistory` phục vụ).
- ✅ Thêm suite hermetic `scripts/test-web-contracts.cjs` chặn tái diễn cả 3:
  kỷ luật token (chỉ `lib/discord.ts` chạm storage thô), trang dispatch
  `haimiya-open` phải mount chat, không panel chết. Suite 53 → **54**.
- 📁 File đụng: `src/components/dashboard/OverviewPanel.tsx`,
  `src/pages/Landing.tsx`, `src/components/landing/shared.tsx`,
  `scripts/test-web-contracts.cjs`, `AGENTS.md`, `docs/{repo-map,agent-journal}.md`,
  `.opencode/plugins/guardrails.js`
- 🧪 Kiểm chứng: 54/54 suites · tsc · lint · format · repo-map · convex-contract ·
  i18n đều xanh

## 2026-09-20 — Đa ngôn ngữ VI/EN phủ HẾT (gồm chuỗi nội suy) + thu gọn layout mobile

- 🐛 Gốc rễ "một số nút/nội dung không đổi sang tiếng Anh": lá chắn cũ chỉ rà
  bằng **regex theo dòng** nên bỏ sót 2 nhóm — text node một từ/nhiều dòng và
  chữ Việt nằm trong `{…}` (ví dụ `{cond ? "Trực tuyến" : "Không hoạt động"}`,
  `` ` · lần cuối ${x}` ``). Ngoài ra nhãn dữ liệu cấp module render trực tiếp
  (`{ANTINUKE_MODULE_META[m].label}`, `{HEAT_TIER_LABEL[tier]}`, `{group.label}`)
  chưa qua translate() nên không bao giờ dịch.
- ✅ `scripts/check-i18n.cjs` nay phân tích bằng **parser TypeScript**
  (`ts.isJsxText` + duyệt `JsxExpression`) → phủ text node nhiều dòng, biểu thức
  `{}`, template literal, thuộc tính JSX; **FAIL cứng** thay vì cảnh báo mềm.
  Có cơ chế miễn trừ tường minh `// i18n-ok: <lý do>` cho nhãn được dịch lúc
  render (không dùng để che lỗi).
- ✅ Dịch trọn phần còn lại: **+225 key EN** (`src/lib/i18n.en.panels.ts` — đợt 2,
  gộp trong `i18n.tsx` bằng `DICT = { ...EN, ...EN_PANELS }`), sửa cả key nháy
  đơn (`translate('Chỉnh sửa "{p0}"')`) mà regex cũ bỏ sót. Hiện **1018 key
  translate() ⇄ 1080 bản EN, 0 mục chưa dịch**.
- ✅ Mobile: thu gọn padding/khoảng cách (`p-5` → `p-4 sm:p-5`, `p-6`,
  `space-y-6`, `gap-5`) trên toàn dashboard + landing; nav mục cấu hình thành
  **app tab bar dính trên đầu** (`max-lg:sticky`, `-mx-3` chạm mép, nền mờ) để
  đổi mục không phải cuộn ngược; `#root` thêm `max-width: 100%` và trên
  mobile cho phép ngắt chuỗi trong `code/.font-mono` (`overflow-wrap: anywhere`)
  — nguồn tràn phải phổ biến nhất là ID/URL/token không có khoảng trắng.
- ⚠️ Chưa kiểm chứng được bằng mắt: sandbox không có trình duyệt headless nên
  không đo được `scrollWidth` thật ở 360px. Bằng chứng hiện có: tsc/lint/format
  xanh, 53/53 suite, preview ready — nếu người dùng còn thấy tràn thì cần ảnh
  chụp đúng chỗ.

---

## 2026-09-20 — Fix "khoá kín" tràn ngang + thiết kế lại trang server cho điện thoại

- 🐛 Gốc rễ lỗi "nội dung bị khoá kín" (không xem được mép phải): `#root`
  đặt `overflow-x: clip` — cố ý để không bao giờ có thanh cuộn ngang — nhưng
  con của grid (`grid lg:grid-cols-[230px_1fr]`) thiếu `min-w-0`, nên nội
  dung rộng bên trong panel kéo cả track grid rộng hơn màn hình → phần tràn
  bị cắt vĩnh viễn thay vì cuộn tới được. Kèm theo: nav sidebar dùng `-mx-4`
  vượt quá padding 12px (`max-sm:px-3`) của container mobile.
- ✅ Sửa: thêm `min-w-0` cho con grid ở GuildPage/Admin/Monitor + bỏ `-mx-4`
  ở nav; header trang server tách 2 hàng cho mobile (hàng 1: quay lại + nhận
  diện server + hành động; hàng 2: dải badge cuộn ngang `-mx-3 px-3` khớp
  đúng padding nên chạm mép màn hình mà KHÔNG vượt), nút "Mời thêm" chỉ còn
  icon trên mobile, badge dùng chung 1 khai báo cho 2 hàng; padding header
  khớp padding nội dung (`max-sm:px-3`) để không lệch trục.
- ✅ Kèm: panel Alt Detection trước đây viết tiếng Việt KHÔNG DẤU ("Tat",
  "Canh bao", "Rui ro", "Luot join", "Yeu to"…) — trông như UI lỗi; đã thêm
  dấu + bọc translate + 22 key EN (nhãn rủi ro dùng key "Rủi ro …" vì
  "Trung bình" đã là key chỉ số thống kê khác).
- 📁 File đụng: `src/pages/{GuildPage,Admin,Monitor}.tsx`,
  `src/components/dashboard/AltDetectionPanel.tsx`, `src/lib/i18n.en.ts`,
  `docs/agent-journal.md`
- 🧪 Kiểm chứng: i18n OK · repo-map OK · contract OK · format · lint · tsc ·
  53/53 suites · preview ready (bản mới đã được serve, kiểm bằng cách tải
  module GuildPage/AltDetectionPanel qua Vite)
- ▶️ Tiếp theo: vẫn còn 144 câu nội suy trong panel chưa bọc translate
  (mục "Đang dở" của entry ngay dưới)

## 2026-09-20 — Đa ngôn ngữ VI/EN toàn web + Haimiya chat

- ✅ Xong: lõi i18n kiểu gettext (`src/lib/i18n.tsx` — LangProvider/useT,
  `translate()` toàn cục, `dateLocale()`; key = nguyên chuỗi tiếng Việt, thiếu
  bản EN thì rơi về VI nên không bao giờ vỡ UI) + từ điển `i18n.en.ts`
  (831 key); bọc `translate()` cho 769 literal trên src/ bằng codemod;
  công tắc VI/EN (`components/LangSwitch.tsx`) gắn vào nav landing, taskbar,
  header dashboard/GuildPage/Monitor/Admin/Stats/GuildHistory/auth
- ✅ Xong: phần giới thiệu Haimiya + toàn bộ 46 chuỗi kiến thức cục bộ có
  bản EN; chat dịch lúc render nên đổi ngôn ngữ là cập nhật ngay; action
  `haimiya.ask` nhận thêm arg optional `lang` để AI trả lời đúng ngôn ngữ
  (system prompt dùng placeholder `{LANG}`)
- 🐛 Bug tìm thấy khi rà: nhãn sidebar `NAV_ITEMS` là hằng số cấp module nên
  eval 1 lần lúc import — bọc translate() vẫn không dịch (đã sửa thành dịch
  lúc render) · 20 chỗ hardcode locale ngày/giờ `"vi-VN"` khiến người dùng EN
  vẫn thấy định dạng Việt · `WebhookPanel` dùng locale rác `"vi-VV"`
- 📁 File đụng: `src/lib/{i18n.tsx,i18n.en.ts,i18n.en.new.ts}`, ~45 file
  src/, `src/components/LangSwitch.tsx`, `convex/haimiya.ts`,
  `scripts/{check-i18n.cjs,test-i18n.cjs}`, CI + guardrails (52→53 suites) +
  AGENTS.md + `docs/repo-map.md`
- ⚠️ Chưa xong (đo được, không giấu): còn **144 dòng chữ Việt trong JSX**
  chưa bọc `translate()` — đều là câu bị nội suy nhiều mảnh (`{n}/{m} module
chống nuke bật`, `Đang khóa — tự mở sau ~{n} phút`…) trong 20 panel
  dashboard. Vá theo lối bọc từng mảnh sẽ ra tiếng Anh vụn (thứ tự từ lệch)
  nên cố ý KHÔNG làm: cách đúng là gộp mỗi câu thành 1 key có placeholder
  `{p0}` rồi dịch trọn câu. `node scripts/check-i18n.cjs` in ra danh sách này
  (mục ℹ️) để phiên sau đo tiến độ — bản dịch thiếu vẫn an toàn (rơi về VI,
  không vỡ UI).
- 🧪 Kiểm chứng: check-i18n OK (0 thiếu) · repo-map OK · contract OK ·
  format · lint · tsc · convex codegen · 53/53 suites · preview ready
  (HTTP 200, LangSwitch transform OK)
- ▶️ Tiếp theo: gộp 144 câu nội suy trong panel thành key có placeholder rồi
  dịch — mỗi panel một lượt, giữ check-i18n xanh sau từng lượt

## 2026-09-20 — Audit hợp đồng + 2 skill an toàn kiến trúc

- ✅ Xong: audit số suites lệch 3 nơi (49/41 → 52, CONTRACT_SUITES là nguồn
  duy nhất); thêm skill `convex-contract-guard` + script
  `check-convex-contract.cjs` (78 call bot ⇄ 191 exports, CI job lint) và
  skill `schema-migration-safety` (checklist 2 client lệch pha); AGENTS.md
  Pha 3/4 + ship.md + guardrails compaction + repo-map cập nhật đồng bộ
- 📁 File đụng: `AGENTS.md`, `scripts/check-convex-contract.cjs`,
  `.opencode/skills/{convex-contract-guard,schema-migration-safety}/SKILL.md`,
  `.github/workflows/ci.yml`, `docs/repo-map.md`, `.opencode/{commands,plugins}`
- 🧪 Kiểm chứng: format OK · lint OK · 52/52 suites · repo-map OK ·
  contract OK + self-test script bắt đúng lỗi giả lập
- 🧹 Dọn dẹp cuối phiên: sửa 2 SKILL.md vỡ code fence + dọn thư mục rác
  `.tmp-contract-test/` (dùng nhầm làm TMPDIR, đã mv ra /tmp giữ nguyên dữ liệu)
- ▶️ Tiếp theo: không có — chờ yêu cầu mới

## 2026-09-20 — Thêm 2 skill tiết kiệm token

- ✅ Xong: skill `token-economy` (search-first, đọc cửa sổ) + `verification-loop`
  (gộp bộ kiểm chứng 1 lệnh, re-check tối thiểu theo bảng delta)
- 📁 File đụng: `.opencode/skills/token-economy/SKILL.md`,
  `.opencode/skills/verification-loop/SKILL.md`
- 🧪 Kiểm chứng: format OK · lint OK · 52/52 suites (audit cấu trúc hợp đồng)
- ▶️ Tiếp theo: pull về VPS để OpenCode session mới nhận 2 skill

## 2026-09-20 — Merge redesign + polish Taskbar/nav/loading

- ✅ Xong: merge `redesign/vercel-monochrome` → main (`d81ed45`), nav scroll
  mượt + scroll-margin, RouteFallback thành progress bar thương hiệu, Taskbar
  pill mới có Escape/click-outside
- 📁 File đụng: `src/components/Taskbar.tsx`, `src/App.tsx`,
  `src/components/landing/Nav.tsx`, `tailwind.config.ts`
- 🧪 Kiểm chứng: 51/51 suites · tsc OK · build 8.3s · production active
  (bundle `index-DloJ15Ak.js`)
- ▶️ Tiếp theo: không có — chờ feedback UI từ người dùng
