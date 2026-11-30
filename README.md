<p align="center">
  <img src="research/logo-sketches/logo-b-refined-native.png" alt="Office Takeover" width="240" />
</p>

# Office Takeover

Game chiến thuật thời gian thực trên trình duyệt máy tính. Điều nhân viên qua hành lang, chiếm phòng ban và tranh Pantry để giành lợi thế. Mỗi trận có tối đa 4 ghế, với người chơi hoặc bot.

**[Chơi ngay](https://noah.io.vn/game/office-takeover/)** · [Cách chơi](#cách-chơi) · [Chạy local](#chạy-local) · [Tài liệu](docs/README.md)

[![CI](https://github.com/ngvihoa/office-takeover/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ngvihoa/office-takeover/actions/workflows/ci.yml)

![Trận Office Takeover trên bản đồ Tầng 1, với các phòng ban nối nhau bằng hành lang](art/screenshots/office-takeover-gameplay.png)

## Chế độ chơi

| Chế độ          | Cách bắt đầu                                                                                                          |
| --------------- | --------------------------------------------------------------------------------------------------------------------- |
| Chơi trực tuyến | Tạo phòng 2, 3 hoặc 4 ghế, chọn bản đồ rồi gửi link mời hoặc mã phòng cho đồng nghiệp. Có thể thêm bot vào ghế trống. |
| Chơi với bot    | Chọn bản đồ và đấu với 1–3 bot. Mỗi bot có độ khó Dễ hoặc Thường.                                                     |
| Hướng dẫn       | Qua ba bài tập về điều quân, nâng cấp phòng, dùng kỹ năng và đấu với bot.                                             |

## Cách chơi

Mỗi phòng của bạn tự tuyển thêm nhân viên. Chiếm phòng mới để mở rộng lực lượng, hoặc giữ quân lại để nâng cấp phòng và tăng sức chứa.

| Thao tác       | Điều khiển                                                                                                                   |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Điều quân      | Kéo từ phòng của bạn tới phòng đích. Kéo qua nhiều phòng của mình để gom quân, hoặc chọn phòng trước rồi nhấp phải vào đích. |
| Chọn phòng     | Nhấp trái, giữ Ctrl để chọn thêm, kéo khung trên nền hoặc bấm `Space` để chọn tất cả.                                        |
| Đổi tỉ lệ gửi  | Cuộn chuột hoặc bấm `1`–`4` tương ứng 25%, 50%, 75% và 100%.                                                                 |
| Nâng cấp phòng | Nhấp đúp hoặc chọn phòng rồi bấm `E`.                                                                                        |
| Dùng kỹ năng   | `Q` kích hoạt Deadline để tăng tốc toàn quân. `W` bật Coffee Break, sau đó chọn phòng của bạn để bổ sung quân.               |

## Chạy local

Dùng Node.js và pnpm 10.28.2. CI dùng Node.js 26.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Mở [localhost:5173](http://localhost:5173) để chơi với bot hoặc [`/dev/ui`](http://localhost:5173/dev/ui) để xem design system. Để thử phòng online trên máy, chạy các lệnh dưới đây rồi mở URL Wrangler in ra.

```bash
pnpm build
pnpm --filter @ot/server db:migrate:local
pnpm --filter @ot/server dev
```

## Cấu trúc dự án

| Thư mục                               | Vai trò                                                                                              |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| [`apps/client`](apps/client/)         | Giao diện tiếng Việt với Preact và màn chơi pixel với Phaser.                                        |
| [`apps/server`](apps/server/)         | Cloudflare Worker phục vụ game, Durable Objects quản lý phòng WebSocket và D1 lưu telemetry ẩn danh. |
| [`packages/sim`](packages/sim/)       | Luật chơi tất định, bản đồ, bot và giao thức đồng bộ trận.                                           |
| [`packages/design`](packages/design/) | Token giao diện và các hàm vẽ dùng chung cho game và trang design system.                            |
| [`art`](art/)                         | Nguồn sprite, âm thanh, công cụ sinh và kiểm tra asset.                                              |

## Kiểm thử và vận hành

```bash
pnpm test
pnpm typecheck
pnpm lint
pnpm build
pnpm exec playwright install --with-deps chromium
pnpm test:e2e
```

Xem báo cáo, ảnh và trace lỗi bằng `pnpm exec playwright show-report`. Có thể dùng Chromium cài sẵn qua biến `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.

`pnpm dev` và `pnpm build` tự sinh và kiểm tra atlas. Khi sửa preset trong `art/sfx/`, dùng FFmpeg có encoder Vorbis và AAC để tạo lại audio. Nếu cần ép tạo lại, chạy `pnpm art:sfx --force`. Cập nhật preset cùng ba file `apps/client/public/art/sfx.{json,ogg,m4a}`.

Xem [luật chơi](docs/02-game-design.md), [kiến trúc và netcode](docs/05-technical-design.md), [roadmap](docs/07-roadmap.md), [hướng dẫn chơi thử](docs/10-performance-playtest.md) và [quy trình triển khai Cloudflare](docs/11-deploy.md). CI kiểm tra mã và build. Triển khai production chạy thủ công qua `pnpm deploy:worker`.
