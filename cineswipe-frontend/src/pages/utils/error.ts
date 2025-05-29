import { isAxiosError } from 'axios';

export function extractAxiosErrorMessage(err: unknown): string {
  if (isAxiosError(err)) {
    return err.response?.data?.error || err.message || 'Network error';
  } else if (err instanceof Error) {
    return err.message;
  } else {
    return 'Uknown error';
  }
}