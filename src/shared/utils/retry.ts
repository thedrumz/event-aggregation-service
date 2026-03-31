import { wait } from './wait.js';

export async function retry<T>(
  fn: () => Promise<T>,
  options: {
    maxAttempts?: number;
    delayMs?: number;
    shouldRetry?: (error: unknown) => boolean;
  } = {}
): Promise<T> {
  const { maxAttempts = 3, delayMs = 30, shouldRetry = () => true } = options;

  let attempt = 1;

  while (true) {
    try {
      return await fn();
    } catch (error) {
      const canRetry = attempt < maxAttempts && shouldRetry(error);

      if (!canRetry) {
        throw error;
      }

      const delay = delayMs * 2 ** (attempt - 1) + Math.random() * 50;

      await wait(delay);

      attempt++;
    }
  }
}
