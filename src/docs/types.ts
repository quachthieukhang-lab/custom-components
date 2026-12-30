import type { ComponentType } from 'react';

export interface DocsExample {
  title: string;
  description?: string;
  /** Component trong `examples/`, chạy trực tiếp trên trang */
  Component: ComponentType;
  /** Nội dung chính file đó, import kèm `?raw` nên code hiển thị luôn khớp code đang chạy */
  code: string;
}

export interface DocsProp {
  name: string;
  type: string;
  description: string;
  defaultValue?: string;
  isRequired?: boolean;
}

/** Một mục mô tả dữ liệu vào/ra, dùng một hoặc nhiều dạng nội dung */
export interface DocsData {
  title: string;
  description?: string;
  code?: string;
  table?: { head: string[]; rows: string[][] };
  items?: string[];
}

/** Kiểu dữ liệu mà `docs/index.tsx` của mỗi component phải export default. */
export interface ComponentDocs {
  description: string;
  /** Code import mẫu */
  importCode: string;
  examples: DocsExample[];
  props: DocsProp[];
  /** Cấu trúc dữ liệu vào/ra, chỉ cần khi component nhận hoặc trả dữ liệu phức tạp */
  data?: DocsData[];
  /** Khi nào nên dùng */
  useWhen: string[];
  /** Khi nào không nên dùng */
  avoidWhen: string[];
  accessibility: string[];
}
