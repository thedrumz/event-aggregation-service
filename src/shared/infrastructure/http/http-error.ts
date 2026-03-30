import { isNil } from '@shared/utils/type-checkers.js';

export class HttpError extends Error {
  public readonly status?: number;

  constructor({
    message,
    status,
    options
  }: {
    message: string;
    status?: number;
    options?: { cause?: unknown };
  }) {
    super(message, options);
    this.name = 'HttpError';
    this.status = status;
  }

  static fromUnknown(error: unknown): HttpError {
    if (error instanceof HttpError) {
      return error;
    }

    if (error instanceof Error && error.name === 'AbortError') {
      return new HttpError({
        message: 'Request timeout',
        options: { cause: error }
      });
    }

    if (error instanceof Error) {
      return new HttpError({
        message: 'Network error',
        options: { cause: error }
      });
    }

    return new HttpError({
      message: 'Unknown error',
      options: { cause: error }
    });
  }

  isServerError(): boolean {
    return !isNil(this.status) && this.status >= 500;
  }

  isClientError(): boolean {
    return !isNil(this.status) && this.status >= 400 && this.status < 500;
  }

  isNetworkError(): boolean {
    return isNil(this.status);
  }
}
