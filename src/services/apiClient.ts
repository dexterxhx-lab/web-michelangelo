/**
 * Central HTTP client with exponential backoff retry.
 * All service modules must use this instead of raw fetch.
 *
 * Skill: project-development — resiliente, idempotente, con logging
 */

const MAX_RETRIES = 3
const BACKOFF_BASE_MS = 500

export class ApiError extends Error {
    constructor(
        public readonly status: number,
        message: string,
        public readonly body?: string
    ) {
        super(message)
        this.name = 'ApiError'
    }
}

export async function apiClient<T>(
    url: string,
    options?: RequestInit,
    attempt = 0
): Promise<T> {
    try {
        const res = await fetch(url, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options?.headers,
            },
        })

        if (!res.ok) {
            const body = await res.text()
            throw new ApiError(res.status, `HTTP ${res.status} on ${url}`, body)
        }

        return res.json() as Promise<T>
    } catch (err) {
        // Retry on network errors or 5xx (not 4xx client errors)
        const shouldRetry =
            attempt < MAX_RETRIES &&
            (!(err instanceof ApiError) || err.status >= 500)

        if (shouldRetry) {
            const delay = BACKOFF_BASE_MS * Math.pow(2, attempt) // 500ms, 1s, 2s
            await new Promise((r) => setTimeout(r, delay))
            return apiClient<T>(url, options, attempt + 1)
        }

        throw err
    }
}

/** Convenience helpers */
export const api = {
    get: <T>(url: string, options?: RequestInit) =>
        apiClient<T>(url, { method: 'GET', ...options }),
    post: <T>(url: string, body: unknown, options?: RequestInit) =>
        apiClient<T>(url, { method: 'POST', body: JSON.stringify(body), ...options }),
    put: <T>(url: string, body: unknown, options?: RequestInit) =>
        apiClient<T>(url, { method: 'PUT', body: JSON.stringify(body), ...options }),
    delete: <T>(url: string, options?: RequestInit) =>
        apiClient<T>(url, { method: 'DELETE', ...options }),
}
