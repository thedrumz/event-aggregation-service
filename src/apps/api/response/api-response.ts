import type { Nullable } from '@shared/utils/nullable.js';

export interface ApiResponse<T> {
  data: Nullable<T>;
  error: Nullable<{
    code: string;
    message: string;
  }>;
}

export function success<T>(data: T): ApiResponse<T> {
  return {
    data,
    error: null
  };
}

export function error(code: string, message: string): ApiResponse<never> {
  return {
    data: null,
    error: { code, message }
  };
}
