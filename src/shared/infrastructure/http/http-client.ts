export interface HttpClientOptions extends RequestInit {
  timeout?: number;
}

export type HttpClient = (
  url: string,
  options?: HttpClientOptions
) => Promise<Response>;
