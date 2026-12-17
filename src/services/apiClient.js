import { appConfig } from '../config/appConfig';

/**
 * Lightweight HTTP client prepared for future Node.js + Express + MongoDB integration.
 * Currently unused in static mode (`appConfig.dataSource === 'static'`).
 */
export async function apiRequest(endpoint, options = {}) {
  const url = `${appConfig.apiBaseUrl}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API request failed (${response.status}): ${response.statusText}`);
  }

  return response.json();
}
