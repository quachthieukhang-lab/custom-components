import { CodeHighlight } from '@mantine/code-highlight';
import classes from './docs.module.css';

export function CodeBlock({ code }: { code: string }) {
  return (
    <CodeHighlight
      code={code.trim()}
      language="tsx"
      radius={8}
      copyLabel="Chép"
      copiedLabel="Đã chép"
      className={classes.code}
    />
  );
}
