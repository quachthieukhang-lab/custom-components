import type { ComponentDocs } from './types';

/** Tự tìm mọi file `src/components/<Tên>/docs/index.tsx`, không cần đăng ký thủ công. */
const modules = import.meta.glob<ComponentDocs>('../components/*/docs/index.tsx', { import: 'default' });

export interface RegistryEntry {
  name: string;
  load: () => Promise<ComponentDocs>;
}

export const registry: RegistryEntry[] = Object.entries(modules)
  .map(([path, importDocs]) => ({ name: path.split('/')[2]!, load: once(importDocs) }))
  .sort((a, b) => a.name.localeCompare(b.name));

/** Giữ lại promise đầu tiên để `use()` không tải lại ở mỗi lần render. */
function once<T>(load: () => Promise<T>): () => Promise<T> {
  let promise: Promise<T> | undefined;
  return () => (promise ??= load());
}
