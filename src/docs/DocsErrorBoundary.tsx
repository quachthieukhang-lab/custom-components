import { Component, type ReactNode } from 'react';
import { Alert } from '@mantine/core';

interface State {
  error: Error | null;
}

/** Một component bị lỗi không làm sập cả trang docs. */
export class DocsErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <Alert color="red" title="Trang này đang bị lỗi">
        {this.state.error.message}
      </Alert>
    );
  }
}
