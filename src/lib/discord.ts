export const SESSION_TOKEN_KEY = "wio_session_token";
export const OAUTH_VERIFIER_KEY = "wio_oauth_verifier";
export const OAUTH_STATE_KEY = "wio_oauth_state";
export const REMEMBER_LOGIN_KEY = "wio_remember_login";

/**
 * Luồng làm mới danh sách server (prompt=none) dùng chung redirect
 * /discord/callback. PKCE verifier + state ở sessionStorage (khớp đúng tab vừa
 * chuyển trang) và CHỈ được đọc trong trang callback.
 *
 * Luồng này CHỈ do người dùng bấm "Tải lại" mới chạy — không có đường tự động
 * nào nữa, vì mỗi lượt là một lần chuyển trang thật sang Discord và bản tự động
 * cũ lặp vô hạn trong tab đang mở (bug thật 06/10/2026, người dùng báo 2 lần).
 * Nếu quên điều này mà thêm lại effect mount gọi hàm dưới đây, test
 * `scripts/test-oauth-client-id.cjs` + `scripts/test-web-ux-upgrades.ts` sẽ đỏ.
 */
export const SILENT_VERIFIER_KEY = "wio_silent_verifier";
export const SILENT_STATE_KEY = "wio_silent_state";

/** Chỉ lưu đăng nhập tối đa 7 ngày khi bật "Lưu đăng nhập". */
const SESSION_EXPIRY_DAYS = 7;

interface StoredSession {
  t: string;
  e: number; // expiresAt (ms)
}

/** Đọc/ghi Web Storage an toàn — không ném SecurityError trên chế độ riêng tư/sandbox bị chặn storage. */
function safeStorageGet(store: () => Storage, key: string): string | null {
  try {
    return store().getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(store: () => Storage, key: string, value: string): void {
  try {
    store().setItem(key, value);
  } catch {
    // storage bị chặn hoặc đầy quota — bỏ qua để không vỡ giao diện
  }
}

function safeStorageRemove(store: () => Storage, key: string): void {
  try {
    store().removeItem(key);
  } catch {
    // storage bị chặn — không có gì để xoá
  }
}

/** Trạng thái "Lưu đăng nhập" hiện tại (mặc định true nếu chưa đặt hoặc storage bị chặn). */
export function getRememberLogin(): boolean {
  return safeStorageGet(() => sessionStorage, REMEMBER_LOGIN_KEY) !== "0";
}

/** Bật/tắt "Lưu đăng nhập" — chuyển token giữa sessionStorage và localStorage. */
export function setRememberLogin(remember: boolean): void {
  safeStorageSet(() => sessionStorage, REMEMBER_LOGIN_KEY, remember ? "1" : "0");
  const token = getSessionToken();
  if (!token) return;
  if (remember) {
    safeStorageSet(
      () => localStorage,
      SESSION_TOKEN_KEY,
      JSON.stringify({
        t: token,
        e: Date.now() + SESSION_EXPIRY_DAYS * 86400_000,
      } as StoredSession),
    );
    safeStorageRemove(() => sessionStorage, SESSION_TOKEN_KEY);
  } else {
    safeStorageRemove(() => localStorage, SESSION_TOKEN_KEY);
    safeStorageSet(() => sessionStorage, SESSION_TOKEN_KEY, token);
  }
}

/**
 * Đọc token phiên: ưu tiên sessionStorage (không lưu đăng nhập) rồi
 * localStorage (có lưu đăng nhập — tự hết hạn sau 7 ngày).
 */
export function getSessionToken(): string {
  const fromSession = safeStorageGet(() => sessionStorage, SESSION_TOKEN_KEY);
  if (fromSession) return fromSession;
  const raw = safeStorageGet(() => localStorage, SESSION_TOKEN_KEY);
  if (!raw) return "";
  try {
    const parsed = JSON.parse(raw) as StoredSession;
    if (parsed && typeof parsed.t === "string" && typeof parsed.e === "number") {
      if (Date.now() > parsed.e) {
        safeStorageRemove(() => localStorage, SESSION_TOKEN_KEY);
        return "";
      }
      return parsed.t;
    }
  } catch {
    // Dữ liệu hỏng hoặc định dạng cũ (token thô KHÔNG kèm hạn) — không dùng.
  }
  /* Trước đây hàm trả `raw` cho qua: client giữ một token vô hạn hạn, gửi lên
     server (server vẫn từ chối nhờ sessionExpired/isCurrentSession) rồi hiện
     "Vui lòng đăng nhập" thay vì đá về /auth. Xoá luôn để lần sau sạch. */
  safeStorageRemove(() => localStorage, SESSION_TOKEN_KEY);
  return "";
}

/** Lưu token theo lựa chọn "Lưu đăng nhập" của người dùng. */
export function setSessionToken(token: string): void {
  clearLegacyDiscordAccess();
  const remember = getRememberLogin();
  if (remember) {
    try {
      sessionStorage.removeItem(SESSION_TOKEN_KEY);
      localStorage.setItem(
        SESSION_TOKEN_KEY,
        JSON.stringify({
          t: token,
          e: Date.now() + SESSION_EXPIRY_DAYS * 86400_000,
        } as StoredSession),
      );
    } catch {
      // storage bị chặn hoặc đầy quota — bỏ qua để không vỡ giao diện
    }
  } else {
    try {
      localStorage.removeItem(SESSION_TOKEN_KEY);
      sessionStorage.setItem(SESSION_TOKEN_KEY, token);
    } catch {
      // storage bị chặn hoặc đầy quota — bỏ qua để không vỡ giao diện
    }
  }
}

/** Key token OAuth cũ đã lưu nhầm trong trình duyệt sau khi chuyển sang server-side flow. */
const LEGACY_DISCORD_ACCESS_KEY = "wio_discord_access";

/** Xóa token OAuth cũ đã lưu nhầm trong trình duyệt sau khi chuyển sang server-side flow. */
export function clearLegacyDiscordAccess(): void {
  try {
    localStorage.removeItem(LEGACY_DISCORD_ACCESS_KEY);
  } catch {
    // localStorage bị chặn (private mode / policy) → không có gì để dọn.
  }
}

/** Xóa token phiên ở cả hai nơi. */
export function clearSessionToken(): void {
  try {
    localStorage.removeItem(SESSION_TOKEN_KEY);
  } catch {
    // bỏ qua khi storage bị chặn
  }
  try {
    sessionStorage.removeItem(SESSION_TOKEN_KEY);
  } catch {
    // bỏ qua khi storage bị chặn
  }
}

export function base64UrlEncode(bytes: Uint8Array): string {
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function generateVerifier(): string {
  const bytes = new Uint8Array(48);
  crypto.getRandomValues(bytes);
  return base64UrlEncode(bytes);
}

export async function generateChallenge(verifier: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  return base64UrlEncode(new Uint8Array(digest));
}

export function randomState(): string {
  return base64UrlEncode(crypto.getRandomValues(new Uint8Array(16)));
}

/**
 * Kiểm tra Client ID có đúng dạng Discord Application ID không (snowflake: chỉ
 * gồm chữ số, 15-21 ký tự).
 *
 * VỀ SAO CẦN (bug thật 18/09): giá trị env "DISCORD_CLIENT_ID" từng bị dán nhầm
 * bằng blob mã hóa của dashboard khác (dạng base64 `{"v":"v2","c":"..."}`) —
 * web vẫn nhận được clientId “có nội dung” nên tưởng cấu hình OK, rồi nhét
 * chuỗi rác vào `client_id` của URL ủy quyền → Discord trả màn hình đỏ
 * “Invalid Form Body” NGAY TRANG DISCORD, người dùng tưởng web lỗi.
 * Chặn sớm ở client: giá trị không hợp lệ bị loại → UI hiện hướng dẫn cấu hình
 * thay vì điều hướng người dùng tới một trang lỗi của Discord.
 */
export function isValidDiscordClientId(clientId: string | undefined | null): boolean {
  return typeof clientId === "string" && /^\d{15,21}$/.test(clientId.trim());
}

/**
 * Lọc danh sách ID ứng viên → trả về giá trị snowflake hợp lệ đầu tiên, hoặc
 * rỗng nếu không có giá trị nào hợp lệ (không fallback về giá trị rác).
 */
export function pickValidClientId(...candidates: (string | undefined | null)[]): string {
  for (const c of candidates) {
    if (isValidDiscordClientId(c)) return (c as string).trim();
  }
  return "";
}

/**
 * Lọc đường dẫn chuyển hướng nội bộ an toàn (chống open redirect).
 *
 * `returnTo` đến từ query string (`/auth?returnTo=...`) do người dùng kiểm soát.
 * Chỉ kiểm `startsWith("/")` là KHÔNG đủ: `//evil.com` là URL protocol-relative
 * → trình duyệt hiểu thành `https://evil.com`, biến trang đăng nhập thành bàn
 * đạp phishing (đúng CVE-2025-68470 của react-router).
 *
 * Chỉ chấp nhận đường dẫn TUYỆT ĐỐI trong cùng origin: bắt đầu bằng đúng một
 * dấu `/`, không phải `//` hay `/\` (trình duyệt quy đổi `\` thành `/`), không
 * chứa ký tự điều khiển/backslash, và phải phân giải về ĐÚNG origin hiện tại.
 * Mọi giá trị khác → fallback `/dashboard`.
 */
export function safeRedirectPath(raw: string | null | undefined, fallback = "/dashboard"): string {
  if (typeof raw !== "string") return fallback;
  const path = raw.trim();
  if (!path.startsWith("/")) return fallback;
  if (path.startsWith("//") || path.startsWith("/\\")) return fallback;
  if (path.includes("\\")) return fallback;
  // Bộ phân tích URL của trình duyệt BỎ tab/CR/LF nên "/\t/evil.com" thành
  // "//evil.com" (protocol-relative) dù bề ngoài chỉ có một dấu `/` đầu.
  if (/[\u0000-\u001f\u007f]/.test(path)) return fallback;
  // Chốt cuối: bất kể còn lối lách nào, kết quả phải nằm trong cùng origin.
  try {
    if (new URL(path, "https://same-origin.invalid").origin !== "https://same-origin.invalid") {
      return fallback;
    }
  } catch {
    return fallback;
  }
  return path;
}

export function redirectUri(): string {
  return `${window.location.origin}/discord/callback`;
}

function buildDiscordOAuthUrl(
  clientId: string,
  state: string,
  challenge: string,
  prompt: "consent" | "none",
): string {
  const params = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: redirectUri(),
    scope: "identify guilds",
    state,
    code_challenge: challenge,
    code_challenge_method: "S256",
    prompt,
  });
  return `https://discord.com/oauth2/authorize?${params.toString()}`;
}

export function buildAuthorizeUrl(clientId: string, state: string, challenge: string): string {
  return buildDiscordOAuthUrl(clientId, state, challenge, "consent");
}

/**
 * URL OAuth KHÔNG hiện màn hình xác nhận (prompt=none): dùng khi người dùng ĐÃ
 * cấp quyền trước đó — Discord tự chuyển về /discord/callback với code ngay,
 * giúp dashboard làm mới danh sách server mà không cần đăng nhập lại.
 */
export function buildSilentAuthorizeUrl(
  clientId: string,
  state: string,
  challenge: string,
): string {
  return buildDiscordOAuthUrl(clientId, state, challenge, "none");
}

export function discordAvatarUrl(
  user: { id: string; avatar?: string | null },
  size = 128,
): string | null {
  if (!user.avatar) return null;
  const ext = user.avatar.startsWith("a_") ? "gif" : "png";
  return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=${size}`;
}

export function discordGuildIconUrl(
  guild: { id: string; icon?: string | null },
  size = 128,
): string | null {
  if (!guild.icon) return null;
  const ext = guild.icon.startsWith("a_") ? "gif" : "png";
  return `https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.${ext}?size=${size}`;
}

export function buildBotInviteUrl(clientId: string): string {
  const params = new URLSearchParams({
    client_id: clientId,
    permissions: "8",
    scope: "bot applications.commands",
  });
  return `https://discord.com/oauth2/authorize?${params.toString()}`;
}

/** URL ảnh emoji tuỳ chỉnh trên CDN Discord. */
export function discordEmojiUrl(id: string, animated?: boolean, size = 44): string {
  return `https://cdn.discordapp.com/emojis/${id}.${animated ? "gif" : "png"}?size=${size}`;
}

/** Lọc danh sách kênh có thể gửi tin nhắn (văn bản = 0, thông báo = 5). */
export function filterTextChannels<T extends { type: number }>(channels: readonly T[]): T[] {
  return channels.filter((c) => c.type === 0 || c.type === 5);
}

/** Lọc danh sách role có thể gán (bỏ @everyone). */
export function filterAssignableRoles<T extends { name: string }>(roles: readonly T[]): T[] {
  return roles.filter((r) => r.name !== "@everyone");
}
