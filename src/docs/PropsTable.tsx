import { Code, Table, Text } from '@mantine/core';
import classes from './docs.module.css';
import type { DocsProp } from './types';

export function PropsTable({ props }: { props: DocsProp[] }) {
  return (
    <div className={classes.card}>
      <Table.ScrollContainer minWidth={640}>
        <Table withRowBorders={false} verticalSpacing={12} horizontalSpacing={12} fz={14}>
          <Table.Thead className={classes.tableHead}>
            <Table.Tr>
              <Table.Th>Prop</Table.Th>
              <Table.Th>Kiểu</Table.Th>
              <Table.Th className={classes.noWrap}>Mặc định</Table.Th>
              <Table.Th>Mô tả</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {props.map((prop) => (
              <Table.Tr key={prop.name}>
                <Table.Td className={classes.noWrap}>
                  <Text span fz={14} fw={600}>
                    {prop.name}
                  </Text>
                  {prop.isRequired && (
                    <Text fz={12} className={classes.required}>
                      Bắt buộc
                    </Text>
                  )}
                </Table.Td>
                <Table.Td>
                  <Code>{prop.type}</Code>
                </Table.Td>
                <Table.Td className={classes.noWrap}>
                  {prop.defaultValue ? <Code>{prop.defaultValue}</Code> : 'Không có'}
                </Table.Td>
                <Table.Td>{prop.description}</Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </div>
  );
}
