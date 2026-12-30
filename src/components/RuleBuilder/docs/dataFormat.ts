import type { DocsData } from '@/docs/types';
import { DEFAULT_OPERATORS } from '../ruleFields';
import type { RuleGroup } from '../ruleTree';

/** Có kiểu RuleGroup nên mẫu sai cấu trúc là báo lỗi ngay khi build */
const SAMPLE: RuleGroup = {
  type: 'group',
  id: 'g1',
  logic: 'and',
  children: [
    { type: 'condition', id: 'c1', subject: 'customer', attribute: 'tier', operator: 'is', value: 'vip' },
    {
      type: 'condition',
      id: 'c2',
      subject: 'order',
      attribute: 'total',
      operator: 'between',
      value: '500000',
      valueTo: '2000000',
    },
    {
      type: 'group',
      id: 'g2',
      logic: 'or',
      children: [
        {
          type: 'condition',
          id: 'c3',
          subject: 'order',
          attribute: 'createdAt',
          operator: 'gt',
          value: '2027-01-31',
        },
        { type: 'condition', id: 'c4', subject: 'customer', attribute: 'city', operator: 'empty', value: '' },
      ],
    },
  ],
};

/** Gộp từ bộ toán tử đang chạy nên bảng luôn khớp code */
function getOperatorRows(): string[][] {
  const rows = new Map<string, { labels: Set<string>; types: string[]; valueCount: number }>();
  for (const [type, operators] of Object.entries(DEFAULT_OPERATORS)) {
    for (const { value, label, valueCount = 1 } of operators) {
      const row = rows.get(value) ?? { labels: new Set(), types: [], valueCount };
      row.labels.add(label);
      row.types.push(type);
      rows.set(value, row);
    }
  }
  return [...rows].map(([code, row]) => [
    code,
    [...row.labels].join(', '),
    row.types.join(', '),
    String(row.valueCount),
  ]);
}

export const dataFormat: DocsData[] = [
  {
    title: 'Mẫu JSON',
    description:
      'onChange trả về cả cây, đúng cấu trúc của value. Mẫu dưới đây nghĩa là: khách hạng VIP, và đơn từ 500.000 đến 2.000.000, và (đặt sau 31/01/2027 hoặc chưa có thành phố).',
    code: JSON.stringify(SAMPLE, null, 2),
  },
  {
    title: 'Các trường',
    table: {
      head: ['Trường', 'Có ở', 'Nội dung'],
      rows: [
        ['type', 'Cả hai', 'group hoặc condition.'],
        ['id', 'Cả hai', 'Không trùng trong cây, chỉ dùng cho giao diện và để gắn errors.'],
        ['logic', 'Nhóm', 'and là thỏa tất cả, or là thỏa ít nhất một.'],
        ['children', 'Nhóm', 'Điều kiện và nhóm con theo thứ tự hiển thị. Có thể là mảng rỗng.'],
        ['subject, attribute', 'Điều kiện', 'Giá trị value khai báo trong subjects.'],
        ['operator', 'Điều kiện', 'Mã toán tử, xem bảng bên dưới.'],
        ['value', 'Điều kiện', 'Giá trị, hoặc giá trị đầu khi toán tử cần hai giá trị.'],
        ['valueTo', 'Điều kiện', 'Giá trị cuối. Chỉ có khi toán tử cần hai giá trị và ô này đã được nhập.'],
      ],
    },
  },
  {
    title: 'Mã toán tử mặc định',
    description:
      'options là thuộc tính có danh sách chọn sẵn. Thuộc tính tự khai báo operators thì dùng mã của dự án thay cho bảng này.',
    table: { head: ['Mã', 'Nhãn', 'Kiểu dữ liệu', 'Số giá trị'], rows: getOperatorRows() },
  },
  {
    title: 'Lưu ý khi xử lý',
    items: [
      'Mọi giá trị đều là chuỗi, kể cả số: "500000". Số thập phân dùng dấu chấm: "1.5".',
      'Ngày có dạng "YYYY-MM-DD", không kèm giờ và múi giờ.',
      'Ô chưa chọn hoặc chưa nhập là chuỗi rỗng. RuleBuilder không chặn điều kiện còn thiếu, dự án tự kiểm tra trước khi lưu.',
      'RuleBuilder chỉ trả về mã, không tự lọc dữ liệu. Nơi xử lý quyết định cách so sánh, ví dụ between có tính hai đầu hay không, contains có phân biệt hoa thường hay không.',
    ],
  },
];
