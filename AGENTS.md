# Custom Components

Môi trường phát triển và lập tài liệu cho các React component tùy biến, trước khi tích hợp vào dự án chính thức. Dự án phục vụ mục đích nội bộ, không phát hành dưới dạng npm package.

## Công nghệ

- React 19, TypeScript (strict mode), Vite 8, CSS Modules
- Mantine 9.4.1 và Ant Design 6, chỉ sử dụng cho trang tài liệu; component không phụ thuộc thư viện UI
- pnpm, ESLint, Prettier
- Path alias: `@/` tương ứng với `src/`

## Lệnh

| Lệnh                       | Chức năng                                                                 |
| -------------------------- | ------------------------------------------------------------------------- |
| `pnpm dev`                 | Khởi chạy trang tài liệu ở môi trường phát triển                          |
| `pnpm new <ComponentName>` | Khởi tạo component mới kèm cấu trúc tài liệu, tên theo PascalCase         |
| `pnpm check`               | Kiểm tra kiểu dữ liệu, lint và định dạng; bắt buộc đạt trước khi hoàn tất |
| `pnpm format`              | Tự động chuẩn hóa định dạng mã nguồn                                      |
| `pnpm build`               | Kiểm tra kiểu dữ liệu và build                                            |

## Cấu trúc

```
src/
├─ components/<ComponentName>/   mỗi component là một module độc lập
│  ├─ index.ts                   public API, điểm import duy nhất từ bên ngoài
│  ├─ <ComponentName>.tsx        lớp hiển thị
│  ├─ <ComponentName>.module.css định kiểu
│  ├─ *.ts                       logic và dữ liệu, không phụ thuộc React
│  └─ docs/
│     ├─ index.tsx               nội dung tài liệu, theo kiểu ComponentDocs
│     └─ examples/*.tsx          ví dụ minh họa có thể thực thi
├─ docs/                         khung trang tài liệu: điều hướng, bảng props, khối mã nguồn, nút tải mã nguồn
├─ highlight.ts                  cấu hình tô màu cú pháp
├─ theme.ts                      Mantine theme, thang màu Green-F88
└─ main.tsx                      điểm khởi tạo ứng dụng
scripts/new-component.mjs        mã nguồn của lệnh `pnpm new`
```

`src/docs/registry.ts` tự động nhận diện mọi tệp `components/*/docs/index.tsx`; không cần đăng ký component thủ công.

## Quy ước phát triển component

### Thiết kế API

- Chỉ phát triển component mới khi các thư viện UI đang sử dụng không có giải pháp tương đương.
- Component chỉ phụ thuộc React và CSS Modules; không import Mantine, Ant Design hoặc thư viện UI khác. Quy tắc này được ESLint kiểm soát.
- Khai báo và export kiểu dữ liệu cho props. Prop boolean dùng tiền tố `is`, `has` hoặc `show`; giá trị variant viết thường (`sm`, `md`, `lg`).
- Ưu tiên composition (`children`, slot) thay vì mở rộng bằng nhiều prop boolean.

### Tổ chức mã nguồn

- Tách logic thành các hàm thuần (pure function) trong tệp riêng; component chỉ đảm nhiệm việc nhận props và hiển thị.
- Xử lý các trường hợp đặc biệt bằng early return.
- Component không phụ thuộc vào `src/docs/` và `src/theme.ts`, nhằm bảo đảm khả năng tái sử dụng ở dự án khác.

### Giao diện và trợ năng

- Màu sắc, khoảng cách, bo góc và kiểu chữ tuân theo design token, kèm chú thích tên token. Trường hợp chưa có token phù hợp, cần nêu rõ để thống nhất, không tự định nghĩa giá trị mới.
- Màu đọc qua CSS variable riêng của component kèm giá trị dự phòng, dạng `var(--ten-component-vai-tro, #hex)`. Dự án tích hợp tự nối biến này với màu của mình; component không gọi trực tiếp biến của dự án hoặc thư viện UI.
- Khoảng cách là bội số của 4 hoặc 8. Hạn chế dùng đường kẻ để phân nhóm nội dung.
- Đáp ứng đầy đủ các trạng thái áp dụng được (default, hover, focus, disabled, loading, error) và các trường hợp biên (dữ liệu rỗng, nội dung dài, không gian hẹp).
- Tuân thủ WCAG AA: độ tương phản của văn bản thường tối thiểu 4.5:1, không dùng màu sắc làm tín hiệu duy nhất, khai báo đúng role và thuộc tính ARIA.

## Quy ước tài liệu

- Mỗi ví dụ là một tệp trong `docs/examples/`, được import hai lần: bản thông thường để thực thi và bản `?raw` để hiển thị mã nguồn. Không sao chép mã nguồn vào chuỗi ký tự.
- Ví dụ tích hợp với thư viện UI đặt tên `With<TênThưViện>.tsx`; chỉ các tệp này được import thư viện UI. Ant Design và dayjs được cài đặt riêng cho mục đích này.
- Cung cấp đầy đủ các trường `description`, `importCode`, `examples`, `props`, `useWhen`, `avoidWhen` và `accessibility`.
- Component nhận hoặc trả dữ liệu có cấu trúc thì bổ sung trường `data`: mẫu dữ liệu, ý nghĩa các trường và bảng mã. Sinh từ mã nguồn khi có thể.
- Cập nhật tài liệu đồng thời với mọi thay đổi về props.
- Nội dung viết bằng tiếng Việt, súc tích, tập trung vào mục đích sử dụng.

## Danh mục component

| Component        | Mục đích                                                                                 | Ghi chú                                                                                                            |
| ---------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `ThresholdScale` | Thang đo chia đoạn cho chỉ số phần trăm, thể hiện số, vị trí và mức của giá trị hiện tại | Số lượng mức tùy biến qua `bands`; `value={null}` khi chưa có dữ liệu                                              |
| `LightBulb`      | Bóng đèn minh họa, sáng lên khi hover                                                    | Sáng theo nút/liên kết chứa nó; truyền `isOn` để tự điều khiển                                                     |
| `RuleBuilder`    | Dựng cây điều kiện lọc bằng AND/OR, lồng nhóm trong nhóm                                 | Màu nhóm theo AND/OR; dữ liệu là JSON thuần; thay ô bằng thư viện của dự án qua `renderSelect`, `renderValueInput` |

Bổ sung danh mục này khi thêm component mới.

## Quyết định thiết kế

**`ThresholdScale` được phát triển riêng** do các component của Mantine chưa đáp ứng yêu cầu:

- `Progress`: không hỗ trợ vạch chỉ vị trí và nhãn ngưỡng.
- `GaugeChart`: hiển thị dạng vòng cung và chỉ có từ phiên bản 9.6.
- `Slider`: là thành phần nhập liệu, không phù hợp với mục đích hiển thị.

**Định kiểu bằng CSS Modules thay vì Tailwind CSS**, nhằm giảm yêu cầu đối với dự án tích hợp:

- CSS Modules được Vite và Next.js hỗ trợ sẵn, hoạt động cả ở dự án có hoặc không có Tailwind.
- Class của Tailwind chỉ có hiệu lực khi dự án tích hợp đã cài đặt Tailwind và quét thư mục chứa component.
- Dự án sử dụng Tailwind vẫn có thể bổ sung utility class qua `className`, ví dụ `className="max-w-74"`.
