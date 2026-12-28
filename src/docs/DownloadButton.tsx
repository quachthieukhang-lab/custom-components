import { useState } from 'react';
import { Button, Stack, Text } from '@mantine/core';
import classes from './docs.module.css';
import { downloadSource } from './downloadSource';

type Status = 'idle' | 'loading' | 'error';

export function DownloadButton({ name }: { name: string }) {
  const [status, setStatus] = useState<Status>('idle');

  async function handleClick() {
    setStatus('loading');
    try {
      await downloadSource(name);
      setStatus('idle');
    } catch {
      setStatus('error');
    }
  }

  return (
    <Stack gap={4} align="flex-end">
      <Button variant="default" radius={8} loading={status === 'loading'} onClick={handleClick}>
        Tải mã nguồn
      </Button>
      {status === 'error' && (
        <Text role="alert" fz={12} className={classes.required}>
          Không tải được. Hãy tải lại trang rồi thử lại.
        </Text>
      )}
    </Stack>
  );
}
