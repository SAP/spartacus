/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { getRequestUrl } from '@spartacus/setup/ssr';
import {
  NextFunction,
  Request,
  RequestHandler,
  Response,
  Router,
} from 'express';
import {
  BaseSiteResolver,
  BaseSiteResolverOptions,
  ConcurrencyLimitError,
  OccUnavailableError,
} from './base-site-resolver';
import { DefaultBaseSiteResolver } from './default-base-site-resolver';

const HTTP_STATUS_SERVICE_UNAVAILABLE = 503;

/** An Express route accepted by the base-site middleware. */
export type BaseSiteRouteMatcher = string | RegExp;

/** Express objects and the resolved base site passed to the application callback. */
export interface BaseSiteHandlerContext {
  req: Request;
  res: Response;
  next: NextFunction;
  /** Resolved base-site uid. */
  baseSite: string;
}

/** Application callback invoked after a base site has been resolved. */
export type BaseSiteAwareRequestHandler = (
  context: BaseSiteHandlerContext
) => unknown;

/** Options for {@link createBaseSiteAwareRouteWithResolver}. */
export interface CreateBaseSiteAwareRouteOptions {
  /** Route without a base-site prefix, for example `/llms.txt`. */
  route: BaseSiteRouteMatcher;
  /**
   * When `true`, adds a leading `/:baseSite` segment to the configured `route`.
   * When `false`, keeps `route` as is and resolves the full URL through OCC;
   * this requires a resolver with `supportsOccResolution`.
   * Default: `true`.
   *
   * @example
   * With `route: '/robots.txt'`:
   * - `true` matches e.g. `/electronics-spa/robots.txt`.
   * - `false` matches `/robots.txt`.
   */
  withBaseSiteInPath?: boolean;
  /**
   * Receives the original Express objects and the resolved base-site uid.
   * When `withBaseSiteInPath` is `true` (the default), the uid must match the
   * leading path segment. When `false`, the uid is resolved through OCC
   * from the full URL without a base-site prefix.
   * If no base site matches, the request continues to the next Express
   * middleware without invoking the handler.
   */
  handler: BaseSiteAwareRequestHandler;
  /** Retry delays returned for recoverable resolver failures. */
  retryAfterSeconds?: {
    /** Delay for cold-cache load shedding. Default: `3`. */
    concurrencyLimit?: number;
    /** Delay for OCC failures. Default: `25`. */
    occUnavailable?: number;
  };
}

type RetryAfterOption = keyof NonNullable<
  CreateBaseSiteAwareRouteOptions['retryAfterSeconds']
>;

const RECOVERABLE_RESOLUTION_ERRORS: ReadonlyArray<{
  errorType: new (...args: never[]) => Error;
  retryAfterOption: RetryAfterOption;
  defaultRetryAfterSeconds: number;
}> = [
  {
    errorType: ConcurrencyLimitError,
    retryAfterOption: 'concurrencyLimit',
    defaultRetryAfterSeconds: 3,
  },
  {
    errorType: OccUnavailableError,
    retryAfterOption: 'occUnavailable',
    defaultRetryAfterSeconds: 25,
  },
];

/** Configures one shared default resolver and returns a factory for Express routes. */
export function configureBaseSiteAwareRoutes(
  options: BaseSiteResolverOptions
): {
  createBaseSiteAwareRoute: (
    options: CreateBaseSiteAwareRouteOptions
  ) => RequestHandler;
} {
  const resolver = new DefaultBaseSiteResolver(options);
  return {
    createBaseSiteAwareRoute: (handlerOptions) =>
      createBaseSiteAwareRouteWithResolver(resolver, handlerOptions),
  };
}

/**
 * Builds an Express router that resolves the base site on the configured route
 * and passes it in the context of the application callback.
 *
 * Mount at the application root with `server.use(...)` so routing and
 * resolution use the same request path.
 *
 * Routes use a leading base-site segment by default. Set `withBaseSiteInPath`
 * to `false` to match the configured route without a prefix and resolve the
 * full URL through OCC. The resolver selects OCC resolution through
 * `supportsOccResolution`; otherwise it uses supplied IDs and requires a prefix.
 *
 * Only `GET` requests, and `HEAD` requests which Express routes to `GET`
 * handlers, are handled. Requests with any other method fall through to the
 * next Express middleware without resolving a base site or invoking the handler.
 *
 * When no base site matches, or the resolved uid differs from the path prefix,
 * the request falls through to the next Express middleware without invoking the
 * handler. Recoverable resolver failures are mapped to `503` with
 * `Retry-After`; all other errors are forwarded to Express.
 */
export function createBaseSiteAwareRouteWithResolver(
  resolver: BaseSiteResolver,
  {
    route,
    handler,
    withBaseSiteInPath = true,
    retryAfterSeconds,
  }: CreateBaseSiteAwareRouteOptions
): RequestHandler {
  if (!withBaseSiteInPath && !resolver.supportsOccResolution) {
    throw new Error('withBaseSiteInPath: false requires OCC resolution');
  }

  const router = Router().get(route, (req, res, next) => {
    resolveBaseSite(resolver, getRequestUrl(req), withBaseSiteInPath)
      .then(
        (baseSite) =>
          baseSite === null ? next() : handler({ req, res, next, baseSite }),
        (error: unknown) =>
          handleResolutionError(error, res, next, retryAfterSeconds)
      )
      .catch(next);
  });

  return withBaseSiteInPath ? Router().use('/:baseSite', router) : router;
}

/**
 * Returns the resolved base-site uid, or `null` when no site matches. With a
 * path prefix, a site is matched only when its uid equals the leading segment.
 */
async function resolveBaseSite(
  resolver: BaseSiteResolver,
  requestUrl: string,
  withBaseSiteInPath: boolean
): Promise<string | null> {
  if (!withBaseSiteInPath) {
    return resolver.resolveFromOcc(requestUrl);
  }

  const pathBaseSiteId = new URL(requestUrl).pathname
    .split('/')
    .find((segment) => segment.length > 0);
  const baseSite = resolver.supportsOccResolution
    ? await resolver.resolveFromOcc(requestUrl, pathBaseSiteId)
    : resolver.resolveFromPath(requestUrl);
  return baseSite === pathBaseSiteId ? baseSite : null;
}

function handleResolutionError(
  error: unknown,
  res: Response,
  next: NextFunction,
  retryAfterSeconds: CreateBaseSiteAwareRouteOptions['retryAfterSeconds']
): void {
  const recoverableError = RECOVERABLE_RESOLUTION_ERRORS.find(
    ({ errorType }) => error instanceof errorType
  );
  if (!recoverableError) {
    next(error);
    return;
  }

  const { retryAfterOption, defaultRetryAfterSeconds } = recoverableError;
  res.setHeader(
    'Retry-After',
    String(retryAfterSeconds?.[retryAfterOption] ?? defaultRetryAfterSeconds)
  );
  res.status(HTTP_STATUS_SERVICE_UNAVAILABLE).send('Service Unavailable');
}
