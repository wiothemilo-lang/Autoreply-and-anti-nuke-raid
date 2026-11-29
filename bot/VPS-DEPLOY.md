# 🚀 Protogon Bot — VPS Deployment Guide

# Target: 1-1 VPS (1 vCPU, 1GB RAM) — 55.000đ/tháng

# Hoặc: 1-2 VPS (1 vCPU, 2GB RAM) — 75.000đ/tháng

> 🔁 **Đang chuyển sang VPS node khác (không phải cài lần đầu)?** Xem runbook
> chuyên biệt: [`docs/migrate-node.md`](../docs/migrate-node.md) — giữ session
> Discord, checklist cutover + rollback.
>
> 📁 **Đường dẫn repo trên VPS không cố định.** Tài liệu này dùng `/opt/protogon`
> (kiểu upload zip), nhưng nếu bạn `git clone` repo thì nó nằm ở chỗ bạn clone
> (`/root/<tên>`, `/srv/...`…). Đừng đoán — tìm bằng
> [`docs/vps-security-hardening.md`](../docs/vps-security-hardening.md) **§0**.

## Yêu cầu

- VPS chạy Ubuntu 22.04/24.04 hoặc Debian 12
- SSH root access
- ≥ 1GB RAM; tự đánh giá nhu cầu RAM/swap, hướng dẫn này không tạo swap

## Bước 1: Chuẩn bị VPS mới

Chỉ làm trên VPS bạn có quyền quản lý; không chạy cài đặt hệ thống hay restart
trên máy production đang dùng để thử hướng dẫn. Cài Git, `unzip`, Node.js 24
LTS và Bun 1.4.4 theo [README gốc](../README.md#bắt-đầu-từ-máy-mới), rồi:

```bash
ssh root@YOUR_VPS_IP
node --version
bun --version
npm install --global pm2
mkdir -p /opt/protogon
```

`scripts/vps-setup.sh` là script legacy: nó nâng cấp hệ thống, sửa swap/crontab,
cài Node 20 và in đường dẫn có thêm `bot/`. Không dùng script đó cho quy trình
ZIP này; đặc biệt không copy lệnh `curl ... | bash` từ hướng dẫn cũ.

Trên máy local, clone/cài và chạy kiểm chứng theo README gốc, sau đó từ gốc repo:

```bash
cd bot
bun run pack:host
```

## Bước 2: Upload bot

```bash
# Từ máy local
# Chạy từ bot/ trên máy local sau khi pack:host thành công
scp protogon-bot.zip root@YOUR_VPS_IP:/opt/protogon/

# Trên VPS
cd /opt/protogon
unzip protogon-bot.zip
bun install --frozen-lockfile
mkdir -p data/logs
```

## Bước 3: Cấu hình .env

```bash
nano /opt/protogon/.env
```

Thêm nội dung:

```
DISCORD_TOKEN=your_bot_token_here
CONVEX_URL=https://<deployment-cua-ban>.convex.cloud
DISCORD_CLIENT_ID=<Application ID của bạn>
```

ZIP chứa `src/`, `package.json`, `bun.lock` ngay tại gốc, **không có thư mục
`bot/` và không có `.env`**. Dùng backend riêng đã cấu hình theo
[bot/README.md](README.md); bot tự bootstrap/cache `BOT_KEY`. Không đưa deploy
key production lên host nếu không cần quyền quản trị Convex.

## Bước 4: Start với PM2

```bash
cd /opt/protogon
pm2 start ecosystem.config.js
pm2 save
pm2 startup  # Follow instructions to enable auto-start on boot
```

## Bước 5: Kiểm tra

```bash
pm2 list          # Xem status
pm2 logs          # Xem logs realtime
pm2 monit         # Monitor CPU + RAM realtime
free -h           # Kiểm tra memory
```

## Useful Commands

```bash
pm2 restart protogon-bot     # Restart bot
pm2 stop protogon-bot        # Stop bot
pm2 delete protogon-bot      # Remove bot
pm2 update                   # Update PM2
pm2 save                     # Save current state
```

## Bộ nhớ và đồng bộ

`ecosystem.config.js` hiện không đặt giới hạn RAM; không giả định có trần
700 MB hay swap tự tạo. Theo dõi `free -h` và `pm2 monit`, chọn RAM phù hợp với
số guild/tính năng trước khi chạy lâu dài. Bot đồng bộ cấu hình khoảng 180 giây.

## Backup

```bash
# Manual backup config
cp /opt/protogon/.env /root/.env.backup

# PM2 backup
pm2 save
```

## Troubleshooting

```bash
# Bot crash loop?
pm2 logs protogon-bot --lines 50

# Memory full?
free -h
pm2 monit
# Nếu swap > 50% → cần upgrade VPS hoặc tối ưu thêm

# Bot không online?
pm2 restart protogon-bot
pm2 logs protogon-bot --lines 20
```
