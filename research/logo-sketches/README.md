# Office Takeover: bản duyệt logo

Chủ dự án chốt ngày **16/11/2026**. Quyết định chính thức ở [Art bible mục 5.1](../../docs/04-art-audio-bible.md#51-logo-đã-chốt-16112026) và [decision #39](../../docs/08-decision-log.md).

Bản chốt là **một Tủ Trưởng B thay chữ O trong TAKEOVER**, tay trái vịn E, tay phải đóng dấu lên V. Dòng OFFICE giữ nguyên chữ cái. Các bản hai mascot hoặc chữ được nhân hoá khác là phương án khảo sát, không phải bản đã duyệt.

| File | Vai trò |
|---|---|
| [logo-b-refined-contact-sheet.png](logo-b-refined-contact-sheet.png) | Bảng duyệt: logo lớn, bản thu nhỏ và favicon |
| [logo-b-refined-native.png](logo-b-refined-native.png) | Logo nền trong suốt 240×100 |
| [logo-b-refined.png](logo-b-refined.png) | Logo xem trước trên nền kem, 704×280 |
| [mascot-b.png](mascot-b.png) | Mascot gốc, 64×64 |
| [favicon-16.png](favicon-16.png), [favicon-32.png](favicon-32.png) | Mặt tủ rút gọn |

Tái tạo từ gốc theo thứ tự:

```sh
pnpm exec tsx research/logo-sketches/sketch.ts
pnpm exec tsx research/logo-sketches/wordmarks.ts
```

Cả hai script kiểm PNG bằng `validateImage` của `art/scripts/validate.ts`: palette, alpha, kích thước và khoảng trống theo canvas khai báo.

Nguồn runtime đã chuyển sang `art/src/branding.json`, khớp từng pixel của bản duyệt. `pnpm art:build` tái tạo branding chính thức cho trang chủ và favicon, không đọc thư mục research. Các script ở đây chỉ giữ lại lịch sử khảo sát; sửa chúng không thay đổi logo runtime.
