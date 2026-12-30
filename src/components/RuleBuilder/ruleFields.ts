import type { RuleCondition } from './ruleTree';

export interface RuleOption {
  value: string;
  label: string;
}

export interface RuleOperator extends RuleOption {
  /** Số ô giá trị: 0 cho "Trống", 2 cho "Trong khoảng". Mặc định 1 */
  valueCount?: 0 | 1 | 2;
}

export type RuleValueType = 'text' | 'number' | 'date';

export interface RuleAttribute extends RuleOption {
  /** Mặc định `text`. Bỏ qua khi có `options` */
  type?: RuleValueType;
  /** Có danh sách này thì ô giá trị là ô chọn */
  options?: RuleOption[];
  /** Đơn vị hiển thị cuối ô giá trị, ví dụ `VND` */
  unit?: string;
  /** Thay cho bộ toán tử mặc định theo kiểu dữ liệu */
  operators?: RuleOperator[];
}

export interface RuleSubject extends RuleOption {
  attributes: RuleAttribute[];
}

const EMPTY_OPERATORS: RuleOperator[] = [
  { value: 'empty', label: 'Trống', valueCount: 0 },
  { value: 'not-empty', label: 'Không trống', valueCount: 0 },
];

/** Mã trong `value` là phần được lưu vào dữ liệu, đổi mã sẽ làm hỏng điều kiện đã lưu */
export const DEFAULT_OPERATORS: Record<RuleValueType | 'options', RuleOperator[]> = {
  options: [{ value: 'is', label: 'Là' }, { value: 'is-not', label: 'Không là' }, ...EMPTY_OPERATORS],
  text: [
    { value: 'is', label: 'Là' },
    { value: 'is-not', label: 'Không là' },
    { value: 'contains', label: 'Chứa' },
    { value: 'not-contains', label: 'Không chứa' },
    ...EMPTY_OPERATORS,
  ],
  number: [
    { value: 'eq', label: 'Bằng' },
    { value: 'neq', label: 'Khác' },
    { value: 'gt', label: 'Lớn hơn' },
    { value: 'gte', label: 'Từ' },
    { value: 'lt', label: 'Nhỏ hơn' },
    { value: 'lte', label: 'Đến' },
    { value: 'between', label: 'Trong khoảng', valueCount: 2 },
    ...EMPTY_OPERATORS,
  ],
  date: [
    { value: 'eq', label: 'Vào ngày' },
    { value: 'lt', label: 'Trước ngày' },
    { value: 'gt', label: 'Sau ngày' },
    { value: 'between', label: 'Trong khoảng', valueCount: 2 },
    ...EMPTY_OPERATORS,
  ],
};

export function getOperators(attribute: RuleAttribute | undefined): RuleOperator[] {
  if (!attribute) return [];
  if (attribute.operators) return attribute.operators;
  return DEFAULT_OPERATORS[attribute.options ? 'options' : (attribute.type ?? 'text')];
}

/** Đổi đối tượng thì các lựa chọn phía sau không còn đúng, nên làm lại từ đầu */
export function changeSubject(condition: RuleCondition, subject: string): RuleCondition {
  return { ...clearValue(condition), subject, attribute: '', operator: '' };
}

/** Giữ toán tử đang chọn nếu thuộc tính mới vẫn hỗ trợ, ngược lại lấy toán tử đầu tiên */
export function changeAttribute(condition: RuleCondition, attribute: RuleAttribute): RuleCondition {
  const operators = getOperators(attribute);
  const operator = operators.find((item) => item.value === condition.operator) ?? operators[0];
  return { ...clearValue(condition), attribute: attribute.value, operator: operator?.value ?? '' };
}

/** Giữ giá trị đã nhập, chỉ bỏ những ô mà toán tử mới không dùng */
export function changeOperator(condition: RuleCondition, operator: RuleOperator): RuleCondition {
  const next = { ...condition, operator: operator.value };
  const valueCount = operator.valueCount ?? 1;
  if (valueCount === 2) return next;

  delete next.valueTo;
  return valueCount === 0 ? { ...next, value: '' } : next;
}

function clearValue(condition: RuleCondition): RuleCondition {
  const next = { ...condition, value: '' };
  delete next.valueTo;
  return next;
}
