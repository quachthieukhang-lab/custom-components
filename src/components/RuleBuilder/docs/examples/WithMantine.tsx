import { useState } from 'react';
import { NumberInput, Select } from '@mantine/core';
import {
  createRuleCondition,
  createRuleGroup,
  RuleBuilder,
  type RuleSelectRenderProps,
  type RuleSubject,
  type RuleValueInputRenderProps,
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

function renderSelect(props: RuleSelectRenderProps) {
  return (
    <Select
      id={props.id}
      aria-describedby={props.errorId}
      searchable
      allowDeselect={false}
      radius={8}
      placeholder={props.placeholder}
      error={props.isInvalid}
      disabled={props.isDisabled}
      data={props.options}
      value={props.value || null}
      onChange={(value) => props.onChange(value ?? '')}
    />
  );
}

function renderValueInput(props: RuleValueInputRenderProps) {
  // Chỉ thay ô số, chữ và ngày vẫn dùng ô mặc định
  if (props.type !== 'number') return undefined;

  return (
    <NumberInput
      id={props.id}
      aria-label={props.label}
      aria-describedby={props.errorId}
      radius={8}
      hideControls
      thousandSeparator="."
      decimalSeparator=","
      suffix={props.unit && ` ${props.unit}`}
      placeholder={props.placeholder}
      error={props.isInvalid}
      disabled={props.isDisabled}
      value={props.value}
      onValueChange={({ value }) => props.onChange(value)}
    />
  );
}

export default function WithMantine() {
  const [rule, setRule] = useState(() =>
    createRuleGroup('or', [
      createRuleCondition({
        subject: 'product',
        attribute: 'price',
        operator: 'lt',
        value: '1500000',
      }),
      createRuleCondition({
        subject: 'product',
        attribute: 'name',
        operator: 'contains',
        value: 'Áo',
      }),
    ]),
  );

  return (
    <RuleBuilder
      value={rule}
      onChange={setRule}
      subjects={SUBJECTS}
      renderSelect={renderSelect}
      renderValueInput={renderValueInput}
    />
  );
}
