# Nhật ký kiểm chứng setup từ clone — 29/11/2026

## Phạm vi và cách tái hiện

Nguồn ban đầu: commit `162d5f8`, README gốc, `bot/README.md`, hướng dẫn VPS của
bot và hướng dẫn Dokploy. Dùng bản xuất **chỉ file được Git theo dõi** vào thư
mục tạm, không `node_modules`, `dist`, `.env`, `.bot-key` hay cấu hình Convex
local từ workspace. Không dùng dependency mà setup nền đã cài ở workspace chính.

Đây là **checkout sạch trên Linux**, không phải một VM hệ điều hành mới: Git,
Node.js 24.22.3, Bun 1.4.4 và thư viện hệ thống đã có sẵn. Không kiểm chứng trình
cài Node/Bun từ hệ điều hành trống, Windows/macOS hay đăng ký tài khoản hosting.
Chrome có sẵn ở vị trí ngoài danh sách tự tìm của runner; tải Chromium mới bằng
đúng lệnh bên dưới để kiểm chứng đường cài trình duyệt. Không đọc/copy secret,
không đăng nhập Discord, deploy Convex hay chạy script quản trị VPS.

## Các bước thiếu, hỏng hoặc lỗi thời

1. **README bắt đầu ở Discord/Freebuff, thiếu clone và toolchain.** Không có đường
   local cho người chỉ muốn build/test. Thêm clone, Node 24 LTS, Bun 1.4.4 và
   danh sách lệnh kiểm chứng; Freebuff trở thành lựa chọn hosting, không là điều kiện.
2. **Thiếu cài dependency gốc và dependency bot trước test.** Trên bản xuất sạch,
   `bun run test` thoát 1: **70/90 suite**, 20 suite lỗi. `bun run build` thoát 1:
   `Không chạy được vite: spawnSync vite ENOENT`. Sau `bun install
--frozen-lockfile` ở gốc và trong `bot/`, cả hai install thoát 0 (244 và 35
   package). Build, typecheck, lint và 35 suite TS chạy được, không cần tài khoản.
3. **Thiếu Chromium trong phần yêu cầu test.** Lần chạy sau install chỉ đạt
   **88/90 suite**: suite browser không tìm được Chromium, suite proxy cũng lỗi
   riêng (mục 5). `CHROME_BIN=/usr/local/bin/google-chrome node
scripts/test-browser-contracts.cjs` xác nhận Chrome có sẵn chạy được **23 test**.
   Thêm `bunx playwright@1.63.0 install chromium` như CI; lệnh tải thành công.
4. **Runner browser bỏ qua `PLAYWRIGHT_BROWSERS_PATH`.** Trên máy này trình cài
   Playwright dùng thư mục cache tùy chỉnh, không phải `~/.cache/ms-playwright`.
   Tải xong vẫn không được runner tìm thấy. Sửa runner đọc cache cấu hình; test
   hồi quy với filesystem giả thất bại khi bỏ dòng sửa và pass khi khôi phục.
5. **Suite proxy chọn Bun ngoài PATH và có race khi tái dùng cổng.** Dù
   `bun --version` là 1.4.4, runner chọn `/usr/local/bin/bun` 1.3.1 trước PATH;
   hai lần lỗi `proxy không lên được`. Chạy với `BUN_BIN` trỏ Bun trên PATH đạt
   **69 PASS, 0 FAIL**, nhưng một lần chạy toàn bộ sau sửa PATH vẫn chỉ đạt
   **89/90 suite**: đổi phiên bản không giải thích hết lỗi. Mỗi ca suite dùng
   cùng PORT, gọi `kill()` rồi khởi động ca tiếp theo mà không chờ child đóng.
   Sửa chọn `BUN_BIN` tường minh hoặc `bun` trên PATH và chờ sự kiện `close`
   trước khi tái dùng cổng. Test giả lập child đóng trễ kiểm tra teardown phải
   đợi xong; không đổi logic proxy production.
6. **Tên token sai ở README gốc.** `BOT_TOKEN` không được entrypoint đọc;
   `bun run start` khi chưa cấu hình thoát 1: `Thiếu biến môi trường bắt buộc:
DISCORD_TOKEN`. Sửa tên và đặt bước tạo cấu hình trước start.
7. **Lẫn test local với smoke tích hợp.** `bun run smoke:vps` trên bản sạch thoát
   1 do thiếu `DISCORD_TOKEN`/`CONVEX_URL`, rồi entrypoint dừng lúc import module.
   Tách lệnh này khỏi checklist local; giải thích cần cấu hình và có thể login thật.
8. **Sai yêu cầu URL build ở README/Dokploy.** Docs nói thiếu URL sẽ fail, nhưng
   build shim hiện fallback về deployment công khai. Ghi đúng hành vi, cảnh báo
   không thử ghi dữ liệu lên backend mặc định; hướng dẫn đặt backend riêng và
   phân biệt biến frontend lúc build với biến Convex/OAuth phía server.
9. **Convex máy mới chưa có project/dependency.** Hướng dẫn cũ đi thẳng vào
   login/deploy production. Bổ sung install và `convex dev --once` để chọn/tạo
   project riêng trước; đánh dấu deploy production là bước có chủ đích, không
   cần cho build/test. Không thực thi deploy trong audit.
10. **ZIP và `.env` mâu thuẫn.** Bot README nói `.env` có sẵn trong ZIP dù packer
    loại secret; hướng dẫn host tạo cấu hình riêng. `bun run pack:host` thoát 0;
    kiểm danh sách ZIP thấy `src/index.js`, `package.json`, `bun.lock`,
    `ecosystem.config.js` ở gốc, không có `bot/`, `.env`, `.bot-key` hay
    `node_modules`. Thêm yêu cầu `zip` trên Linux/macOS. npm không đọc `bun.lock`:
    ghi rõ caveat khi host chỉ có npm, dùng frozen Bun install nếu hỗ trợ.
11. **VPS guide có URL `...` và sai thư mục giải nén.** Bỏ lệnh tải/chạy root
    script với URL placeholder; dùng chuẩn bị công cụ tường minh và sửa mọi
    đường ZIP thành `/opt/protogon`, không thêm `bot/`. Script VPS legacy có
    side effect hệ thống, cài Node 20 và in đường dẫn cũ: cảnh báo không dùng cho
    flow này thay vì chạy/sửa hạ tầng production. Bỏ khẳng định có sẵn swap,
    giới hạn RAM 700 MB và `memcheck`: config hiện không tạo các bảo đảm đó.
12. **Nhầm khóa bot và deploy key; copy ID/backend production.** Bot gọi hàm
    bot-side bằng `BOT_KEY` tự bootstrap/cache; deploy key là quyền quản trị tùy
    chọn, không bắt buộc chỉ để start. Client ID dùng cho slash commands, thiếu
    thì registration bị bỏ qua. Dùng placeholder cho project/ID riêng, không
    khuyên fork lấy deployment production của Protogon. Ghi rõ phải đặt Client ID
    ở cả host bot và đúng Convex deployment; bootstrap lần đầu cần ID phía server.
13. **Format baseline chưa sạch.** `bun run format:check` trên bản xuất gốc thoát
    1, chỉ báo README gốc và bot README. Format các docs đã sửa bằng Prettier.

14. **Mục Phát triển và badge lỗi thời.** Hướng dẫn cũ mô tả `convex dev --once`
    luôn chạy backend local, dù CLI có thể cấu hình cloud dev deployment. Trỏ về
    flow riêng ở trên và giải thích codegen chỉ cần khi phát triển backend.
    Cập nhật badge Vite 6/Bun 1.3.3 thành Vite 8/Bun 1.4.4 theo dependency và CI;
    thêm link cài Git/Node chính thức để không giả định đã có npm từ hệ điều hành.

## Kết quả sau sửa

Thực hiện lại checklist README trên bản xuất sạch, với cùng lockfile; chỉ chép
hai script test đã sửa vào bản xuất. Build/typecheck/lint và các suite TypeScript
không phụ thuộc chỉnh sửa docs. Các lệnh triển khai và tương tác dịch vụ thật
không nằm trong bằng chứng xanh ở đây.

- `bun run build`: pass, sinh `dist/` và security headers.
- `bun run typecheck`, `bun run lint`: pass.
- `bun run test`: **90/90 suite pass** (176 giây), không bỏ qua browser.
- `bun run test:ts`: **35/35 suite pass**.
- Suite proxy sau sửa lifecycle: **72 PASS, 0 FAIL**; chạy riêng cũng pass.
- `bun run format:check` trên bản xuất sạch sau khi chép docs cuối: pass.
- Test hồi quy cache: **1 pass**, xác nhận fail trước sửa.
- `bun run pack:host`: pass; cấu trúc ZIP kiểm đúng như mục 10.

PR ghi lại các kết quả này trong phần Verification; các run thất bại trung gian
vẫn được giữ trong danh sách ở trên, không coi rerun xanh là đã deploy.

## Chưa kiểm chứng (cần tài khoản/hạ tầng riêng)

Discord OAuth và bot login thật, bootstrap với Discord/Convex, tạo project hoặc
deploy Convex, cấu hình quyền deploy GitHub, hoặc hosting và PM2 trên VPS. Không
coi build/test local là bằng chứng các dịch vụ đó đã được cấu hình hay deploy.
Các tuyên bố về giá/gói miễn phí của hosting trong docs không được xác minh
với tài khoản nhà cung cấp trong audit này; kiểm tra điều khoản hiện tại trước
khi chọn host.

## False positive của CI sau khi mở PR

Gitleaks nhận nhầm danh sách tên hosting sau cụm “deployment secrets” trong
phiên bản đầu của báo cáo thành generic API key. Không có credential trong dòng
đó. Đổi câu để tránh mẫu này và dùng `.gitleaksignore` với **đúng fingerprint
của một dòng trong commit lịch sử**, vì CI quét toàn bộ history. Không tắt rule,
không bỏ qua cả file và không allowlist giá trị có thể là secret thật.
