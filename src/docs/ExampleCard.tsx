import { Text, Title } from '@mantine/core';
import { CodeBlock } from './CodeBlock';
import classes from './docs.module.css';
import type { DocsExample } from './types';

export function ExampleCard({ example }: { example: DocsExample }) {
  const { title, description, Component, code } = example;

  return (
    <div className={classes.card}>
      <Title order={3} fz={16} lh="24px">
        {title}
      </Title>
      {description && (
        <Text fz={14} mt={4} className={classes.muted}>
          {description}
        </Text>
      )}
      <div className={classes.preview}>
        <Component />
      </div>
      <CodeBlock code={code} />
    </div>
  );
}
