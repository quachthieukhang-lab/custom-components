import { useState } from 'react';
import {
  createRuleGroup,
  RuleBuilder,
  type RuleSubject,
} from '@/components/RuleBuilder';

const SUBJECTS: RuleSubject[] = [
  {
    value: 'email',
    label: 'Email',
    attributes: [
      {
        value: 'subject',
        label: 'Tiêu đề',
        operators: [
          { value: 'starts-with', label: 'Bắt đầu bằng' },
          { value: 'ends-with', label: 'Kết thúc bằng' },
        ],
      },
      {
        value: 'attachment',
        label: 'Tệp đính kèm',
        operators: [
          { value: 'has', label: 'Có', valueCount: 0 },
          { value: 'has-not', label: 'Không có', valueCount: 0 },
        ],
      },
    ],
  },
];

export default function Customized() {
  const [rule, setRule] = useState(() => createRuleGroup('or'));

  return (
    <RuleBuilder
      value={rule}
      onChange={setRule}
      subjects={SUBJECTS}
      maxDepth={2}
      fieldLabels={{ subject: 'Nguồn', attribute: 'Trường' }}
    />
  );
}
