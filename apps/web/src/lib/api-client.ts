import {
  API_VERSION,
  apiErrorResponseSchema,
  type ErrorCodeType,
  type ValidationIssueType,
} from '@deskvio/shared';

// NETWORK_ERROR: no response at all; UNKNOWN_ERROR: a response that is not in our API format
export type ApiErrorCodeType = ErrorCodeType | 'NETWORK_ERROR' | 'UNKNOWN_ERROR';

export interface IResponseSchema<T> {
  parse: (data: unknown) => T;
}

export interface IApiRequestOptions<T> {
  schema: IResponseSchema<T>;
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
  /** Non-2xx statuses whose body is still a regular response (e.g. health returns 503) */
  acceptStatuses?: readonly number[];
}

export class ApiError extends Error {
  readonly code: ApiErrorCodeType;
  /** HTTP status, 0 when there was no response */
  readonly status: number;
  readonly details: readonly ValidationIssueType[];

  constructor(
    code: ApiErrorCodeType,
    status: number,
    details: readonly ValidationIssueType[] = [],
    options?: ErrorOptions,
  ) {
    super(code, options);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

function readBaseUrl(): string {
  const baseUrl = import.meta.env.VITE_API_URL;
  if (!baseUrl) {
    throw new Error('VITE_API_URL is not set, see apps/web/.env.example');
  }
  return `${baseUrl}/${API_VERSION}`;
}

// Read on load, not per request: a missing value must not look like an unreachable API
const BASE_URL = readBaseUrl();

async function send<T>(path: string, options: IApiRequestOptions<T>): Promise<Response> {
  const { method = 'GET', body, signal } = options;
  try {
    return await fetch(`${BASE_URL}${path}`, {
      method,
      signal,
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    // A cancelled request is not a failure, TanStack Query handles it
    if (signal?.aborted) {
      throw error;
    }
    throw new ApiError('NETWORK_ERROR', 0, [], { cause: error });
  }
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return undefined;
  }
}

export async function apiRequest<T>(
  path: `/${string}`,
  options: IApiRequestOptions<T>,
): Promise<T> {
  // Automatic refresh (02-03) goes here: on AUTH_TOKEN_EXPIRED refresh once, then send again
  const response = await send(path, options);
  const data = await readJson(response);
  options.signal?.throwIfAborted();

  if (!response.ok && !options.acceptStatuses?.includes(response.status)) {
    const parsed = apiErrorResponseSchema.safeParse(data);
    if (!parsed.success) {
      throw new ApiError('UNKNOWN_ERROR', response.status);
    }
    throw new ApiError(parsed.data.error.code, response.status, parsed.data.error.details);
  }

  try {
    return options.schema.parse(data);
  } catch (error) {
    throw new ApiError('UNKNOWN_ERROR', response.status, [], { cause: error });
  }
}
