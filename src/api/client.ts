import { getAccessToken, refreshSession } from '../auth/authService';

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:8080';

const statusMessages: Record<number, string> = {
  401: 'Unauthorized: session expired or invalid. Please sign in again.',
  403: 'Forbidden: you do not have permission to perform this action.',
  404: 'Not found.',
  500: 'Server error. Please try again later.',
};

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  let token = await getAccessToken();
  let response = await sendRequest(path, options, token);

  // Expired access token: try to refresh the session once and retry.
  if (response.status === 401) {
    token = await refreshTokenOrNull();
    if (token) {
      response = await sendRequest(path, options, token);
    }
  }

  if (!response.ok) {
    throw new ApiError(await readErrorMessage(response), response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

async function sendRequest(path: string, options: RequestInit, token: string | null): Promise<Response> {
  const headers = new Headers(options.headers);
  headers.set('Content-Type', 'application/json');
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  // Requests go only to the configured backend base URL (never credentials cross-origin).
  return fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });
}

async function refreshTokenOrNull(): Promise<string | null> {
  try {
    const session = await refreshSession();
    return session?.access_token ?? null;
  } catch {
    return null;
  }
}

async function readErrorMessage(response: Response): Promise<string> {
  const fallback = statusMessages[response.status] ?? `Request failed with status ${response.status}.`;
  try {
    const body = (await response.json()) as { message?: unknown };
    if (typeof body.message === 'string' && body.message.length > 0) {
      return body.message;
    }
  } catch {
    // Response had no JSON body; fall through to the status message.
  }
  return fallback;
}