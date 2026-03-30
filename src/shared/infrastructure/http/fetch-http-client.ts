import { HttpClient, HttpClientOptions } from './http-client.js';
import { HttpError } from './http-error.js';

export function fetchHttpClientBuilder(): HttpClient {
  return async (url: string, options: HttpClientOptions = {}) => {
    const { timeout = 8000, method = 'GET', ...fetchOptions } = options;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        ...fetchOptions,
        method,
        signal: controller.signal
      });

      if (!response.ok) {
        throw new HttpError({
          message: `HTTP ${method} ${url} failed with status ${response.status}`,
          status: response.status
        });
      }

      return response;
    } catch (error) {
      throw HttpError.fromUnknown(error);
    } finally {
      clearTimeout(timeoutId);
    }
  };
}
