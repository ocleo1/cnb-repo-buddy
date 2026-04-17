import { MessagePlugin } from 'tdesign-react';

export function showError(err: unknown) {
  if (err instanceof Error) {
    void MessagePlugin.error(err.message);
  } else if (typeof err === 'object' && err !== null && 'code' in err && 'message' in err) {
    const { message, code } = err as { message: string; code: number };
    void MessagePlugin.error(`${message}, code: ${code}`);
  } else {
    void MessagePlugin.error('Failed to fetch');
  }
}
