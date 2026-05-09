export const USE_MOCK_API = process.env.EXPO_PUBLIC_USE_MOCK_API !== 'false';
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? '';
const MOCK_BASE_URL = 'mock://zpoints';

export type ApiRequestOptions = RequestInit & {
  token?: string | null;
};

export function getApiBaseUrl() {
  return USE_MOCK_API ? MOCK_BASE_URL : API_BASE_URL;
}

export async function apiClient<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error('EXPO_PUBLIC_API_BASE_URL is required when mock API is disabled');
  }

  const headers = new Headers(options.headers);
  headers.set('Content-Type', 'application/json');

  if (options.token) {
    headers.set('Authorization', `Bearer ${options.token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}
