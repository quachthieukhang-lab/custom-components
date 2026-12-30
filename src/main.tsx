import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/vietnamese-400.css';
import '@fontsource/inter/vietnamese-500.css';
import '@fontsource/inter/vietnamese-600.css';
import '@mantine/core/styles.css';
import '@mantine/code-highlight/styles.css';
import 'highlight.js/styles/github.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CodeHighlightAdapterProvider } from '@mantine/code-highlight';
import { MantineProvider } from '@mantine/core';
import { DocsApp } from './docs/DocsApp';
import { highlightAdapter } from './highlight';
import { theme } from './theme';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider theme={theme}>
      <CodeHighlightAdapterProvider adapter={highlightAdapter}>
        <DocsApp />
      </CodeHighlightAdapterProvider>
    </MantineProvider>
  </StrictMode>,
);
