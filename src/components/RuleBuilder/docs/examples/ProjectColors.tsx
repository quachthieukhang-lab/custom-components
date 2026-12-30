import { useState, type CSSProperties } from 'react';
import {
  createRuleCondition,
  createRuleGroup,
  RuleBuilder,
  type RuleSubject,
} from '@/components/RuleBuilder';

const SUBJECTS: RuleSubject[] = [
  {
    value: 'article',
    label: 'Bài viết',
    attributes: [{ value: 'tag', label: 'Thẻ' }],
  },
];

const projectColors = {
  '--rule-builder-and': 'var(--mantine-color-violet-7)',
  '--rule-builder-and-surface': 'var(--mantine-color-violet-0)',
  '--rule-builder-or': 'var(--mantine-color-orange-9)',
  '--rule-builder-or-surface': 'var(--mantine-color-orange-0)',
} as CSSProperties;

export default function ProjectColors() {
  const [rule, setRule] = useState(() =>
    createRuleGroup('and', [
      createRuleCondition({
        subject: 'article',
        attribute: 'tag',
        operator: 'is',
        value: 'React',
      }),
      createRuleGroup('or'),
    ]),
  );

  return (
    <RuleBuilder
      value={rule}
      onChange={setRule}
      subjects={SUBJECTS}
      style={projectColors}
    />
  );
}
