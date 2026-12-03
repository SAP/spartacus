/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Options for {@link appendAuthReqId}.
 */
export interface AppendAuthReqIdOptions {
  /**
   * Base URL against which `url` is resolved before appending the parameter
   * (mirrors the two-argument form of the native `URL` constructor).
   *
   * When omitted, `url` is treated as an absolute or relative URL and the
   * parameter is appended directly — no resolution is performed.
   *
   * When provided and malformed, `appendAuthReqId` returns `null` so the
   * caller can fall back to a safe alternative rather than navigating to a
   * broken URL.
   */
  base?: string;
}

/**
 * Appends `auth_req_id` as a query parameter to a URL.
 *
 * Without `options.base`: treats `url` as an absolute or relative URL and
 * appends the parameter directly. Uses the native `URL` constructor for
 * absolute URLs (correct encoding, deduplication of an already-present
 * `auth_req_id`) and falls back to string manipulation for relative URLs,
 * where the native constructor would throw. Always returns a `string`.
 *
 * With `options.base`: resolves `url` against `base` first (mirroring the
 * two-argument `new URL(url, base)` form), then appends the parameter.
 * Returns `null` when `base` is malformed — callers should treat `null` as a
 * signal to fall back to a safe alternative rather than navigating to a
 * broken URL.
 *
 * @param url an absolute or relative URL, or a path to resolve against `options.base`
 * @param authReqId the value to set for the `auth_req_id` parameter
 * @param options optional configuration; supply `base` to resolve `url` against an origin
 * @returns the URL string with `auth_req_id` appended, or `null` when `options.base`
 *   is provided and malformed
 */
export function appendAuthReqId(url: string, authReqId: string): string;
export function appendAuthReqId(
  url: string,
  authReqId: string,
  options: AppendAuthReqIdOptions & { base: string }
): string | null;
export function appendAuthReqId(
  url: string,
  authReqId: string,
  options?: AppendAuthReqIdOptions
): string | null {
  if (options?.base !== undefined) {
    try {
      const resolved = new URL(url, options.base);
      resolved.searchParams.set('auth_req_id', authReqId);
      return resolved.href;
    } catch {
      // base is malformed — cannot resolve a safe URL.
      return null;
    }
  }

  return appendToUrlDirectly(url, authReqId);
}

function appendToUrlDirectly(rawUrl: string, id: string): string {
  try {
    const parsed = new URL(rawUrl);
    parsed.searchParams.set('auth_req_id', id);
    return parsed.toString();
  } catch {
    // rawUrl is relative — new URL() requires an absolute URL.
    // Append the parameter manually so relative CSRF endpoints still work.
    // If auth_req_id is already present (e.g. a retry redirect that already
    // appended it), replace it rather than duplicating it — the absolute-URL
    // path uses searchParams.set which replaces, so this mirrors that behavior.
    if (rawUrl.includes('auth_req_id=')) {
      return rawUrl.replace(
        /([?&]auth_req_id=)[^&]*/,
        `$1${encodeURIComponent(id)}`
      );
    }
    const sep = rawUrl.includes('?') ? '&' : '?';
    return `${rawUrl}${sep}auth_req_id=${encodeURIComponent(id)}`;
  }
}
