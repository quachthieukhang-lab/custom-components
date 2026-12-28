// Tạo khung cho component mới: pnpm new TenComponent
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const name = process.argv[2];

if (!name || !/^[A-Z][A-Za-z0-9]*$/.test(name)) {
  console.error('Tên phải viết PascalCase, ví dụ: pnpm new StatusBadge');
  process.exit(1);
}

const dir = join(import.meta.dirname, '..', 'src', 'components', name);

if (existsSync(dir)) {
  console.error(`Đã có component ${name}, không ghi đè.`);
  process.exit(1);
}

const files = {
  'index.ts': `export { ${name}, type ${name}Props } from './${name}';
`,
  [`${name}.tsx`]: `import type { ReactNode } from 'react';
import classes from './${name}.module.css';

export interface ${name}Props {
  children: ReactNode;
}

export function ${name}({ children }: ${name}Props) {
  return <div className={classes.root}>{children}</div>;
}
`,
  [`${name}.module.css`]: `.root {
  display: block;
}
`,
  'docs/examples/Basic.tsx': `import { ${name} } from '@/components/${name}';

export default function Basic() {
  return <${name}>Nội dung</${name}>;
}
`,
  'docs/index.tsx': `import type { ComponentDocs } from '@/docs/types';
import Basic from './examples/Basic';
import basicCode from './examples/Basic.tsx?raw';

const docs: ComponentDocs = {
  description: 'Mô tả ngắn: component này giúp người dùng làm gì.',
  importCode: "import { ${name} } from '@/components/${name}';",
  examples: [{ title: 'Cơ bản', Component: Basic, code: basicCode }],
  props: [{ name: 'children', type: 'ReactNode', isRequired: true, description: 'Nội dung bên trong.' }],
  useWhen: ['Điền tình huống nên dùng.'],
  avoidWhen: ['Điền tình huống nên chọn component khác.'],
  accessibility: ['Điền cách dùng bằng bàn phím và trình đọc màn hình.'],
};

export default docs;
`,
};

mkdirSync(join(dir, 'docs', 'examples'), { recursive: true });
for (const [file, content] of Object.entries(files)) writeFileSync(join(dir, file), content);

console.log(`Đã tạo src/components/${name}. Chạy "pnpm dev" rồi mở #${name} để xem và điền docs.`);
