import { Code, List, Table, Text, Title } from '@mantine/core';
import { CodeBlock } from './CodeBlock';
import classes from './docs.module.css';
import type { DocsData } from './types';

export function DataSection({ data }: { data: DocsData }) {
  const { title, description, code, table, items } = data;

  return (
    <div className={classes.card}>
      <Title order={3} fz={16} lh="24px" mb={12}>
        {title}
      </Title>
      {description && (
        <Text fz={14} mb={12} className={classes.muted}>
          {description}
        </Text>
      )}
      {code && <CodeBlock code={code} />}
      {table && <DataTable {...table} />}
      {items && (
        <List spacing={8} fz={14}>
          {items.map((item) => (
            <List.Item key={item}>{item}</List.Item>
          ))}
        </List>
      )}
    </div>
  );
}

/** Cột đầu là mã hoặc tên trường nên hiển thị dạng code */
function DataTable({ head, rows }: NonNullable<DocsData['table']>) {
  return (
    <Table.ScrollContainer minWidth={560}>
      <Table withRowBorders={false} verticalSpacing={8} horizontalSpacing={12} fz={14}>
        <Table.Thead className={classes.tableHead}>
          <Table.Tr>
            {head.map((label) => (
              <Table.Th key={label} className={classes.noWrap}>
                {label}
              </Table.Th>
            ))}
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {rows.map(([name, ...cells]) => (
            <Table.Tr key={name}>
              <Table.Td className={classes.noWrap}>
                <Code>{name}</Code>
              </Table.Td>
              {cells.map((cell, index) => (
                <Table.Td key={head[index + 1]}>{cell}</Table.Td>
              ))}
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  );
}
