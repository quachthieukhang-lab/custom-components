import { useState } from 'react';
import {
  createRuleCondition,
  createRuleGroup,
  RuleBuilder,
  type RuleError,
  type RuleGroup,
  type RuleSubject,
} from '@/components/RuleBuilder';

const SUBJECTS: RuleSubject[] = [
  {
    value: 'product',
    label: 'Sản phẩm',
    attributes: [
      { value: 'name', label: 'Tên' },
      { value: 'price', label: 'Giá bán', type: 'number', unit: 'VND' },
    ],
  },
];

/** Quy tắc kiểm tra do dự án tự viết, RuleBuilder chỉ hiển thị kết quả */
function validate(group: RuleGroup): Record<string, RuleError> {
  const errors: Record<string, RuleError> = {};
  for (const node of group.children) {
    if (node.type === 'group') Object.assign(errors, validate(node));
    else if (!node.attribute)
      errors[node.id] = { field: 'attribute', message: 'Chọn thuộc tính' };
    else if (!node.value && !node.operator.endsWith('empty'))
      errors[node.id] = { field: 'value', message: 'Nhập giá trị' };
  }
  return errors;
}

export default function Validation() {
  const [rule, setRule] = useState(() =>
    createRuleGroup('and', [
      createRuleCondition({
        subject: 'product',
        attribute: 'price',
        operator: 'gt',
      }),
    ]),
  );

  return (
    <RuleBuilder
      value={rule}
      onChange={setRule}
      subjects={SUBJECTS}
      errors={validate(rule)}
    />
  );
}
