import { strToU8, zipSync } from 'fflate';

/**
 * Mã nguồn của mọi component, không gồm `docs/` vì chỉ dùng trong dự án này.
 * Chỉ lấy file văn bản; thêm đuôi vào đây nếu component có loại file khác.
 */
const sources = import.meta.glob<string>(
  ['../components/*/**/*.{ts,tsx,css,svg,json}', '!../components/*/docs/**'],
  { query: '?raw', import: 'default' },
);

const COMPONENTS_DIR = '../components/';

/** Nén thư mục của một component thành `<Tên>.zip` rồi tải về. */
export async function downloadSource(name: string): Promise<void> {
  const files = Object.entries(sources).filter(([path]) => path.startsWith(`${COMPONENTS_DIR}${name}/`));
  const entries = await Promise.all(
    files.map(async ([path, load]) => [path.slice(COMPONENTS_DIR.length), strToU8(await load())] as const),
  );

  saveFile(`${name}.zip`, new Blob([zipSync(Object.fromEntries(entries))], { type: 'application/zip' }));
}

function saveFile(fileName: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}
