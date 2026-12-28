import type { ReactNode } from 'react';
import { Stack, Title } from '@mantine/core';
import classes from './docs.module.css';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <Stack component="section" aria-labelledby={id} gap={16}>
      <Title order={2} id={id} fz={20} lh="28px" className={classes.sectionTitle}>
        {title}
      </Title>
      {children}
    </Stack>
  );
}
