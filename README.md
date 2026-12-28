# Custom Components

Môi trường phát triển và lập tài liệu cho các React component tùy biến, sử dụng React và TypeScript, không phụ thuộc thư viện UI. Dự án phục vụ mục đích nội bộ, không phát hành dưới dạng npm package.

## Bắt đầu

```bash
pnpm install
pnpm dev
```

## Thêm component

```bash
pnpm new StatusBadge
```

Lệnh trên khởi tạo `src/components/StatusBadge/` kèm cấu trúc tài liệu. Trang tài liệu tự động xuất hiện trong thanh điều hướng, không cần đăng ký thủ công.

```
StatusBadge/
├─ index.ts                 public API của component
├─ StatusBadge.tsx          lớp hiển thị
├─ StatusBadge.module.css   định kiểu
└─ docs/                    tài liệu, chỉ sử dụng trong dự án này
   ├─ index.tsx             mô tả, bảng props và hướng dẫn sử dụng
   └─ examples/Basic.tsx    ví dụ minh họa, đồng thời là mã nguồn hiển thị trên trang
```

Đối với component có sẵn, sao chép thư mục vào `src/components/` và bổ sung `docs/` theo mẫu của `ThresholdScale`.

## Tích hợp vào dự án khác

Bấm **Tải mã nguồn** trên trang tài liệu của component để nhận file zip, giải nén vào thư mục component của dự án. File zip không gồm `docs/`; có thể sao chép thủ công thư mục component và loại bỏ `docs/`. Dự án tích hợp chỉ cần React và công cụ build hỗ trợ CSS Modules (Vite, Next.js); có thể sử dụng cùng Mantine, Ant Design, Tailwind hoặc không dùng thư viện UI.

## Kiểm tra chất lượng

Chạy `pnpm check` trước khi commit để kiểm tra kiểu dữ liệu, lint và định dạng. Dùng `pnpm format` để tự động chuẩn hóa định dạng.

Quy ước phát triển được trình bày trong [AGENTS.md](./AGENTS.md).
