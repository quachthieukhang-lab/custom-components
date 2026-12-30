import {
  createRuleCondition,
  createRuleGroup,
  RuleBuilder,
  type RuleSubject,
} from '@/components/RuleBuilder';

const SUBJECTS: RuleSubject[] = [
  {
    value: 'task',
    label: 'Công việc',
    attributes: [{ value: 'dueDate', label: 'Hạn hoàn thành', type: 'date' }],
  },
];

const RULE = createRuleGroup('and', [
  createRuleCondition({
    subject: 'task',
    attribute: 'dueDate',
    operator: 'lt',
    value: '2027-01-31',
  }),
]);

export default function Disabled() {
  return (
    <RuleBuilder
      value={RULE}
      onChange={() => {}}
      subjects={SUBJECTS}
      isDisabled
    />
  );
}
