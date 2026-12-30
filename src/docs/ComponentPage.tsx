import { use } from 'react';
import { Group, List, SimpleGrid, Stack, TableOfContents, Text, Title } from '@mantine/core';
import { CodeBlock } from './CodeBlock';
import { DataSection } from './DataSection';
import classes from './docs.module.css';
import { DownloadButton } from './DownloadButton';
import { ExampleCard } from './ExampleCard';
import { PropsTable } from './PropsTable';
import type { RegistryEntry } from './registry';
import { Section } from './Section';

export function ComponentPage({ entry }: { entry: RegistryEntry }) {
  const docs = use(entry.load());

  return (
    <div className={classes.page}>
      <Stack component="article" gap={40} className={classes.article}>
        <Stack component="header" gap={16}>
          <Group justify="space-between" align="flex-start" gap={16}>
            <Title order={1} fz={32} lh="40px">
              {entry.name}
            </Title>
            <DownloadButton key={entry.name} name={entry.name} />
          </Group>
          <Text>{docs.description}</Text>
          <CodeBlock code={docs.importCode} />
        </Stack>

        <Section id="vi-du" title="Ví dụ">
          {docs.examples.map((example) => (
            <ExampleCard key={example.title} example={example} />
          ))}
        </Section>

        <Section id="props" title="Props">
          <PropsTable props={docs.props} />
        </Section>

        {docs.data && (
          <Section id="du-lieu" title="Dữ liệu vào và ra">
            {docs.data.map((data) => (
              <DataSection key={data.title} data={data} />
            ))}
          </Section>
        )}

        <Section id="cach-dung" title="Khi nào dùng">
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing={16}>
            <Guideline title="Nên dùng khi" items={docs.useWhen} />
            <Guideline title="Không nên dùng khi" items={docs.avoidWhen} />
          </SimpleGrid>
        </Section>

        <Section id="tro-nang" title="Trợ năng">
          <Guideline items={docs.accessibility} />
        </Section>
      </Stack>

      <TableOfContents
        component="nav"
        aria-label="Mục lục"
        className={classes.toc}
        variant="light"
        size="sm"
        radius={8}
        scrollSpyOptions={{ selector: 'article h2' }}
        getControlProps={({ data }) => ({
          onClick: () => data.getNode().scrollIntoView({ behavior: 'smooth' }),
          children: data.value,
        })}
      />
    </div>
  );
}

function Guideline({ title, items }: { title?: string; items: string[] }) {
  return (
    <div className={classes.card}>
      {title && (
        <Text fw={600} mb={12}>
          {title}
        </Text>
      )}
      <List spacing={8} fz={14}>
        {items.map((item) => (
          <List.Item key={item}>{item}</List.Item>
        ))}
      </List>
    </div>
  );
}
