import { useState } from 'react';
import { DatePicker, Input, InputNumber, Select } from 'antd';
import dayjs from 'dayjs';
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
    value: 'order',
    label: 'Đơn hàng',
    attributes: [
      { value: 'code', label: 'Mã đơn' },
      { value: 'total', label: 'Tổng tiền', type: 'number', unit: 'VND' },
      { value: 'createdAt', label: 'Ngày đặt', type: 'date' },
    ],
  },
];

function renderSelect(props: RuleSelectRenderProps) {
  return (
    <Select
      id={props.id}
      aria-describedby={props.errorId}
      showSearch
      optionFilterProp="label"
      style={{ width: '100%', height: 36 }}
      placeholder={props.placeholder}
      status={props.isInvalid ? 'error' : undefined}
      disabled={props.isDisabled}
      options={props.options}
      value={props.value || undefined}
      onChange={props.onChange}
    />
  );
}

function renderValueInput(props: RuleValueInputRenderProps) {
  const common = {
    id: props.id,
    'aria-label': props.label,
    'aria-describedby': props.errorId,
    style: { width: '100%', height: 36 },
    placeholder: props.placeholder,
    status: props.isInvalid ? ('error' as const) : undefined,
    disabled: props.isDisabled,
  };

  if (props.type === 'date') {
    return (
      <DatePicker
        {...common}
        format="DD/MM/YYYY"
        value={props.value ? dayjs(props.value) : null}
        onChange={(date) => props.onChange(date?.format('YYYY-MM-DD') ?? '')}
      />
    );
  }

  if (props.type === 'number') {
    return (
      <InputNumber<string>
        {...common}
        stringMode
        suffix={props.unit}
        value={props.value || null}
        onChange={(value) => props.onChange(value ?? '')}
      />
    );
  }

  return (
    <Input
      {...common}
      value={props.value}
      onChange={(event) => props.onChange(event.target.value)}
    />
  );
}

export default function WithAntDesign() {
  const [rule, setRule] = useState(() =>
    createRuleGroup('and', [
      createRuleCondition({
        subject: 'order',
        attribute: 'total',
        operator: 'gte',
        value: '500000',
      }),
      createRuleCondition({
        subject: 'order',
        attribute: 'createdAt',
        operator: 'between',
        value: '2027-01-01',
        valueTo: '2027-01-31',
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
