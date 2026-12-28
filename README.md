# Custom Components

Nơi viết và xem thử các React component tự làm (React + TypeScript + Mantine). Dùng nội bộ F88, không publish.

## Chạy

```bash
pnpm install
pnpm dev
```

## Thêm component

```bash
pnpm new StatusBadge
```

Lệnh này tạo `src/components/StatusBadge/` kèm khung docs. Trang docs tự hiện trong danh sách bên trái, không cần đăng ký.

```
StatusBadge/
├─ index.ts                 export những gì bên ngoài được dùng
├─ StatusBadge.tsx          component
├─ StatusBadge.module.css   kiểu dáng
└─ docs/                    trang docs, chỉ dùng trong project này
   ├─ index.tsx             mô tả, bảng props, hướng dẫn dùng
   └─ examples/Basic.tsx    ví dụ chạy được, code trên trang lấy thẳng từ file này
```

Component có sẵn từ nơi khác: chép vào `src/components/`, rồi thêm thư mục `docs/` theo mẫu của `ThresholdScale`.

## Mang sang dự án khác

Chép thư mục component, bỏ `docs/`. Dự án nhận cần có `@mantine/core` nếu component có import Mantine.

## Kiểm tra trước khi commit

`pnpm check` chạy kiểm tra kiểu, ESLint và định dạng. `pnpm format` tự sửa định dạng.
