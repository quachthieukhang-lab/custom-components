import { createHighlightJsAdapter } from '@mantine/code-highlight';
import hljs from 'highlight.js/lib/core';
import typescript from 'highlight.js/lib/languages/typescript';
import xml from 'highlight.js/lib/languages/xml';

hljs.registerLanguage('tsx', typescript);
hljs.registerLanguage('xml', xml); // phần JSX trong tsx

export const highlightAdapter = createHighlightJsAdapter(hljs);
