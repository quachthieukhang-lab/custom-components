import { useState } from 'react';
import {
  createRuleCondition,
  createRuleGroup,
  RuleBuilder,
  type RuleSubject,
} from '@/components/RuleBuilder';

const SUBJECTS: RuleSubject[] = [
  {
    value: 'customer',
    label: 'Khách hàng',
    attributes: [
      {
        value: 'tier',
        label: 'Hạng thành viên',
        options: [
          { value: 'vip', label: 'VIP' },
          { value: 'gold', label: 'Vàng' },
          { value: 'silver', label: 'Bạc' },
        ],
      },
      { value: 'city', label: 'Thành phố' },
      { value: 'birthday', label: 'Ngày sinh', type: 'date' },
    ],
  },
  {
    value: 'order',
    label: 'Đơn hàng',
    attributes: [
      { value: 'total', label: 'Tổng tiền', type: 'number', unit: 'VND' },
      { value: 'quantity', label: 'Số sản phẩm', type: 'number' },
      { value: 'createdAt', label: 'Ngày đặt', type: 'date' },
    ],
  },
];

const INITIAL_RULE = createRuleGroup('and', [
  createRuleCondition({
    subject: 'customer',
    attribute: 'tier',
    operator: 'is',
    value: 'vip',
  }),
  createRuleCondition({
    subject: 'order',
    attribute: 'total',
    operator: 'between',
    value: '500000',
    valueTo: '2000000',
  }),
  createRuleGroup('or', [
    createRuleCondition({
      subject: 'customer',
      attribute: 'city',
      operator: 'contains',
      value: 'Đà Nẵng',
    }),
    createRuleCondition({
      subject: 'order',
      attribute: 'quantity',
      operator: 'gte',
      value: '3',
    }),
  ]),
]);

export default function Basic() {
  const [rule, setRule] = useState(INITIAL_RULE);

  return <RuleBuilder value={rule} onChange={setRule} subjects={SUBJECTS} />;
}
