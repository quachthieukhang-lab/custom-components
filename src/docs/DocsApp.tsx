import { Suspense } from 'react';
import { AppShell, Burger, Code, Group, Loader, NavLink, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { ComponentPage } from './ComponentPage';
import classes from './docs.module.css';
import { DocsErrorBoundary } from './DocsErrorBoundary';
import { registry } from './registry';
import { useHash } from './useHash';

export function DocsApp() {
  const [isMenuOpen, menu] = useDisclosure(false);
  const hash = useHash();
  const current = registry.find((entry) => entry.name === hash) ?? registry[0];

  return (
    <AppShell
      withBorder={false}
      padding={{ base: 16, sm: 32 }}
      header={{ height: 56 }}
      navbar={{ width: 256, breakpoint: 'sm', collapsed: { mobile: !isMenuOpen } }}
    >
      <AppShell.Header>
        <Group h="100%" px={16} gap={8}>
          <Burger
            opened={isMenuOpen}
            onClick={menu.toggle}
            hiddenFrom="sm"
            size="sm"
            aria-label="Danh sách component"
          />
          <Text fw={600}>Custom Components</Text>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p={8}>
        {registry.map((entry) => (
          <NavLink
            key={entry.name}
            href={`#${entry.name}`}
            label={entry.name}
            title={entry.name}
            active={entry === current}
            onClick={menu.close}
            classNames={{ root: classes.navItem, label: classes.navLabel }}
          />
        ))}
      </AppShell.Navbar>

      <AppShell.Main className={classes.main}>
        {current ? (
          <DocsErrorBoundary key={current.name}>
            <Suspense fallback={<Loader aria-label="Đang tải docs" />}>
              <ComponentPage entry={current} />
            </Suspense>
          </DocsErrorBoundary>
        ) : (
          <Text>
            Chưa có component nào. Chạy <Code>pnpm new TenComponent</Code> để tạo.
          </Text>
        )}
      </AppShell.Main>
    </AppShell>
  );
}
