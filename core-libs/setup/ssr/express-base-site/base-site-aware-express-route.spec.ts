/** @jest-environment node */

/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { NextFunction, Request, Response } from 'express';
import {
  BaseSiteHandlerContext,
  CreateBaseSiteAwareRouteOptions,
  configureBaseSiteAwareRoutes,
  createBaseSiteAwareRouteWithResolver,
} from './base-site-aware-express-route';
import {
  BaseSiteResolver,
  ConcurrencyLimitError,
  OccUnavailableError,
} from './base-site-resolver';

// Avoid native Response streams and their MessagePort callbacks in Zone.js tests.
function createOccResponse(
  baseSites: { uid: string; urlPatterns: string[] }[]
): Awaited<ReturnType<typeof fetch>> {
  return {
    ok: true,
    status: 200,
    json: jest.fn().mockResolvedValue({ baseSites }),
  } as unknown as Awaited<ReturnType<typeof fetch>>;
}

function createResolver(
  overrides: Partial<BaseSiteResolver> = {}
): BaseSiteResolver {
  return {
    supportsOccResolution: true,
    resolveFromPath: jest.fn().mockReturnValue('electronics-spa'),
    resolveFromOcc: jest.fn().mockResolvedValue('electronics-spa'),
    ...overrides,
  };
}

function createRequest({
  host = 'internal.example',
  method = 'GET',
  originalUrl = '/electronics-spa/llms.txt',
}: {
  host?: string;
  method?: string;
  originalUrl?: string;
} = {}): Request {
  const headers: Record<string, string | undefined> = { host };
  return {
    app: {
      get: (name: string) =>
        name === 'trust proxy fn' ? () => false : undefined,
    },
    baseUrl: '',
    connection: { remoteAddress: '127.0.0.1' },
    get: (name: string) => headers[name.toLowerCase()],
    method,
    originalUrl,
    params: {},
    protocol: 'http',
    socket: { remoteAddress: '127.0.0.1' },
    url: originalUrl,
  } as unknown as Request;
}

function createResponse(): Response {
  const response = {
    send: jest.fn(),
    setHeader: jest.fn(),
  } as Partial<Response>;
  response.status = jest
    .fn()
    .mockReturnValue(response) as unknown as Response['status'];
  return response as Response;
}

function createNext(): NextFunction {
  return jest.fn() as unknown as NextFunction;
}

async function dispatch(
  middleware: ReturnType<typeof createBaseSiteAwareRouteWithResolver>,
  request: Request,
  response: Response,
  next: NextFunction
): Promise<void> {
  middleware(request, response, next);
  await new Promise<void>((resolve) => setTimeout(resolve, 0));
}

function dispatchToNext(
  middleware: ReturnType<typeof createBaseSiteAwareRouteWithResolver>,
  request: Request,
  response: Response,
  next: NextFunction
): Promise<void> {
  return new Promise<void>((resolve) => {
    middleware(request, response, (forwardedError) => {
      next(forwardedError);
      resolve();
    });
  });
}

function dispatchUntilSettled(
  middleware: ReturnType<typeof createBaseSiteAwareRouteWithResolver>,
  request: Request,
  response: Response,
  next: NextFunction
): Promise<void> {
  return new Promise<void>((resolve) => {
    (response.send as jest.Mock).mockImplementation(() => resolve());
    middleware(request, response, (forwardedError) => {
      if (forwardedError === undefined) {
        next();
      } else {
        next(forwardedError);
      }
      resolve();
    });
  });
}

function expectFallThrough(
  next: NextFunction,
  handler: jest.Mock,
  response: Response
): void {
  expect(next).toHaveBeenCalledTimes(1);
  expect(next).toHaveBeenCalledWith();
  expect(handler).not.toHaveBeenCalled();
  expect(response.status).not.toHaveBeenCalled();
  expect(response.send).not.toHaveBeenCalled();
  expect(response.setHeader).not.toHaveBeenCalled();
}

describe('configureBaseSiteAwareRoutes', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each([undefined, true] as const)(
    'creates a prefixed handler with withBaseSiteInPath %j',
    async (withBaseSiteInPath) => {
      const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
        pathBaseSiteIds: ['electronics-spa'],
      });
      const handler = jest.fn();
      const middleware = createBaseSiteAwareRoute({
        route: '/llms.txt',
        withBaseSiteInPath,
        handler,
      });
      const request = createRequest({
        originalUrl: '/electronics-spa/llms.txt',
      });
      const response = createResponse();

      await dispatch(middleware, request, response, createNext());

      expect(handler).toHaveBeenCalledWith({
        req: request,
        res: response,
        next: expect.any(Function),
        baseSite: 'electronics-spa',
      });
      expect(request).not.toHaveProperty('baseSite');
    }
  );

  it('shares the OCC cache between handlers created by the same factory', async () => {
    const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
      createOccResponse([
        {
          uid: 'electronics-spa',
          urlPatterns: ['^http://internal\\.example/'],
        },
      ])
    );
    const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
      pathBaseSiteIds: [],
      occBaseUrl: { value: 'https://api.example' },
    });
    const llmsHandler = jest.fn();
    const robotsHandler = jest.fn();
    const llmsRequest = createRequest();
    const robotsRequest = createRequest({
      originalUrl: '/electronics-spa/robots.txt',
    });

    await dispatch(
      createBaseSiteAwareRoute({
        route: '/llms.txt',
        handler: llmsHandler,
      }),
      llmsRequest,
      createResponse(),
      createNext()
    );
    await dispatch(
      createBaseSiteAwareRoute({
        route: '/robots.txt',
        handler: robotsHandler,
      }),
      robotsRequest,
      createResponse(),
      createNext()
    );

    expect(llmsHandler).toHaveBeenCalledWith(
      expect.objectContaining({ baseSite: 'electronics-spa' })
    );
    expect(robotsHandler).toHaveBeenCalledWith(
      expect.objectContaining({ baseSite: 'electronics-spa' })
    );
    expect(llmsRequest).not.toHaveProperty('baseSite');
    expect(robotsRequest).not.toHaveProperty('baseSite');
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
  it.each([undefined, [], ['electronics-spa']])(
    'leaves the unprefixed route to ordinary handlers with IDs %j',
    async (pathBaseSiteIds) => {
      const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
        pathBaseSiteIds,
      });
      const handler = jest.fn();
      const next = createNext();
      await dispatchToNext(
        createBaseSiteAwareRoute({ route: '/llms.txt', handler }),
        createRequest({ originalUrl: '/llms.txt' }),
        createResponse(),
        next
      );
      expect(handler).not.toHaveBeenCalled();
      expect(next).toHaveBeenCalledTimes(1);
    }
  );

  describe('routes without a base-site prefix', () => {
    it('shares the OCC cache with a prefixed route from the same factory', async () => {
      const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
        createOccResponse([
          {
            uid: 'electronics-spa',
            urlPatterns: ['^http://internal[.]example/'],
          },
        ])
      );
      const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
        occBaseUrl: { value: 'https://api.example' },
      });
      const prefixedResponse = createResponse();
      const unprefixedResponse = createResponse();
      const handler = ({ res, baseSite }: BaseSiteHandlerContext) =>
        res.send(baseSite);

      await dispatch(
        createBaseSiteAwareRoute({
          route: '/llms.txt',
          withBaseSiteInPath: true,
          handler,
        }),
        createRequest(),
        prefixedResponse,
        createNext()
      );
      await dispatch(
        createBaseSiteAwareRoute({
          route: '/llms.txt',
          withBaseSiteInPath: false,
          handler,
        }),
        createRequest({ originalUrl: '/llms.txt' }),
        unprefixedResponse,
        createNext()
      );

      expect(prefixedResponse.send).toHaveBeenCalledWith('electronics-spa');
      expect(unprefixedResponse.send).toHaveBeenCalledWith('electronics-spa');
      expect(fetchSpy).toHaveBeenCalledTimes(1);
    });

    it.each([undefined, []])(
      'resolves two domains without a UID in the URL when path IDs are %j',
      async (pathBaseSiteIds) => {
        const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
          createOccResponse([
            { uid: 'site-one', urlPatterns: ['^http://domain1[.]example/'] },
            { uid: 'site-two', urlPatterns: ['^http://domain2[.]example/'] },
          ])
        );
        const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
          pathBaseSiteIds,
          occBaseUrl: { value: 'https://api.example' },
        });
        const options: CreateBaseSiteAwareRouteOptions = {
          route: '/example.txt',
          withBaseSiteInPath: false,
          handler: ({ res, baseSite }) => res.send(baseSite),
        };
        const middleware = createBaseSiteAwareRoute(options);
        const firstResponse = createResponse();
        const secondResponse = createResponse();

        await dispatch(
          middleware,
          createRequest({
            host: 'domain1.example',
            originalUrl: '/example.txt',
          }),
          firstResponse,
          createNext()
        );
        await dispatch(
          middleware,
          createRequest({
            host: 'domain2.example',
            originalUrl: '/example.txt',
          }),
          secondResponse,
          createNext()
        );

        expect(firstResponse.send).toHaveBeenCalledWith('site-one');
        expect(secondResponse.send).toHaveBeenCalledWith('site-two');
        expect(fetchSpy).toHaveBeenCalledTimes(1);
      }
    );

    it.each(['/documents/example.txt', /^\/documents\/example\.txt$/])(
      'resolves a nested route %s without treating its first segment as a UID',
      async (route) => {
        jest.spyOn(globalThis, 'fetch').mockResolvedValue(
          createOccResponse([
            {
              uid: 'electronics-spa',
              urlPatterns: ['^http://internal[.]example/'],
            },
          ])
        );
        const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
          occBaseUrl: { value: 'https://api.example' },
        });
        const options: CreateBaseSiteAwareRouteOptions = {
          route,
          withBaseSiteInPath: false,
          handler: ({ res, baseSite }) => res.send(baseSite),
        };
        const response = createResponse();

        await dispatch(
          createBaseSiteAwareRoute(options),
          createRequest({ originalUrl: '/documents/example.txt?format=text' }),
          response,
          createNext()
        );

        expect(response.send).toHaveBeenCalledWith('electronics-spa');
      }
    );

    it.each([
      { host: 'electronics.example', originalUrl: '/robots.txt' },
      {
        host: 'internal.example',
        originalUrl: '/robots.txt?site=electronics-spa',
      },
    ])(
      'uses the first OCC match for a domain-root request $host$originalUrl',
      async ({ host, originalUrl }) => {
        const urlPatterns = [
          '^http://electronics[.]example/',
          '[?&]site=electronics-spa(?:&|$)',
        ];
        jest.spyOn(globalThis, 'fetch').mockResolvedValue(
          createOccResponse([
            { uid: 'electronics-spa', urlPatterns },
            { uid: 'another-site', urlPatterns },
          ])
        );
        const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
          occBaseUrl: { value: 'https://api.example' },
        });
        const handler = jest.fn();
        const response = createResponse();

        await dispatch(
          createBaseSiteAwareRoute({
            route: '/robots.txt',
            withBaseSiteInPath: false,
            handler,
          }),
          createRequest({ host, originalUrl }),
          response,
          createNext()
        );

        expect(handler).toHaveBeenCalledWith(
          expect.objectContaining({ baseSite: 'electronics-spa' })
        );
        expect(response.status).not.toHaveBeenCalled();
      }
    );

    it('falls through to next() for a domain-root route when path-based OCC patterns do not match', async () => {
      const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
        createOccResponse([
          {
            uid: 'electronics-spa',
            urlPatterns: ['^https?://[^/]+/electronics-spa/'],
          },
        ])
      );
      const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
        occBaseUrl: { value: 'https://api.example' },
      });
      const handler = jest.fn();
      const response = createResponse();
      const next = createNext();

      await dispatchUntilSettled(
        createBaseSiteAwareRoute({
          route: '/robots.txt',
          withBaseSiteInPath: false,
          handler,
        }),
        createRequest({ originalUrl: '/robots.txt' }),
        response,
        next
      );

      expect(fetchSpy).toHaveBeenCalled();
      expectFallThrough(next, handler, response);
    });

    it('does not consume the prefixed endpoint when the prefix is disabled', async () => {
      const resolver = createResolver();
      const handler = jest.fn();
      const options: CreateBaseSiteAwareRouteOptions = {
        route: '/llms.txt',
        withBaseSiteInPath: false,
        handler,
      };
      const next = createNext();

      await dispatch(
        createBaseSiteAwareRouteWithResolver(resolver, options),
        createRequest(),
        createResponse(),
        next
      );

      expect(next).toHaveBeenCalledTimes(1);
      expect(handler).not.toHaveBeenCalled();
      expect(resolver.resolveFromOcc).not.toHaveBeenCalled();
    });

    it('rejects an unprefixed route with a local UID list at route creation', () => {
      const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
        pathBaseSiteIds: ['electronics-spa'],
      });
      const options: CreateBaseSiteAwareRouteOptions = {
        route: '/example.txt',
        withBaseSiteInPath: false,
        handler: jest.fn(),
      };

      expect(() => createBaseSiteAwareRoute(options)).toThrow(
        /withBaseSiteInPath.*OCC/
      );
    });

    it.each([
      { error: new ConcurrencyLimitError(), retryAfter: '3' },
      { error: new OccUnavailableError(), retryAfter: '25' },
    ])(
      'maps $error.name to 503 on the unprefixed endpoint',
      async ({ error, retryAfter }) => {
        const resolver = createResolver({
          resolveFromOcc: jest.fn().mockRejectedValue(error),
        });
        const options: CreateBaseSiteAwareRouteOptions = {
          route: '/llms.txt',
          withBaseSiteInPath: false,
          handler: jest.fn(),
        };
        const response = createResponse();

        await dispatch(
          createBaseSiteAwareRouteWithResolver(resolver, options),
          createRequest({ originalUrl: '/llms.txt' }),
          response,
          createNext()
        );

        expect(response.status).toHaveBeenCalledWith(503);
        expect(response.setHeader).toHaveBeenCalledWith(
          'Retry-After',
          retryAfter
        );
        expect(response.send).toHaveBeenCalledWith('Service Unavailable');
        expect(options.handler).not.toHaveBeenCalled();
      }
    );
  });

  it.each([undefined, []])(
    'uses OCC for omitted or empty path IDs (%j)',
    async (pathBaseSiteIds) => {
      jest.spyOn(globalThis, 'fetch').mockResolvedValue(
        createOccResponse([
          {
            uid: 'electronics-spa',
            urlPatterns: ['^http://internal\\.example/'],
          },
        ])
      );
      const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
        pathBaseSiteIds,
        occBaseUrl: { value: 'https://api.example' },
      });
      const response = createResponse();
      await dispatch(
        createBaseSiteAwareRoute({
          route: '/llms.txt',
          handler: ({ res, baseSite }) => {
            res.send(baseSite);
          },
        }),
        createRequest(),
        response,
        createNext()
      );
      expect(response.send).toHaveBeenCalledWith('electronics-spa');
    }
  );

  it.each([undefined, []])(
    'handles a base-site-prefixed route using OCC when path IDs are %j',
    async (pathBaseSiteIds) => {
      const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
        createOccResponse([
          {
            uid: 'apparel-uk',
            urlPatterns: ['^http://internal\\.example/apparel-uk/'],
          },
          {
            uid: 'electronics-spa',
            urlPatterns: ['^http://internal\\.example/electronics-spa/'],
          },
        ])
      );
      const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
        pathBaseSiteIds,
        occBaseUrl: {
          extractFromHtmlMetaTag:
            '<meta name="occ-backend-base-url" content="https://api.example">',
        },
      });
      const response = createResponse();
      const next = createNext();

      await dispatch(
        createBaseSiteAwareRoute({
          route: '/example.txt',
          handler: ({ res, baseSite }) => res.send(baseSite),
        }),
        createRequest({ originalUrl: '/electronics-spa/example.txt' }),
        response,
        next
      );

      expect(response.send).toHaveBeenCalledWith('electronics-spa');
      expect(fetchSpy).toHaveBeenCalledTimes(1);
      expect(next).not.toHaveBeenCalled();
    }
  );

  it('maps missing OCC configuration to 503 on the prefixed route when no IDs are supplied', async () => {
    const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({});
    const response = createResponse();
    const next = createNext();

    await dispatch(
      createBaseSiteAwareRoute({
        route: '/example.txt',
        handler: ({ res }) => res.send('unexpected'),
      }),
      createRequest({ originalUrl: '/electronics-spa/example.txt' }),
      response,
      next
    );

    expect(response.status).toHaveBeenCalledWith(503);
    expect(response.setHeader).toHaveBeenCalledWith('Retry-After', '25');
    expect(response.send).toHaveBeenCalledWith('Service Unavailable');
    expect(next).not.toHaveBeenCalled();
  });

  it('prefers configured path IDs even when OCC is available', async () => {
    const fetchSpy = jest.spyOn(globalThis, 'fetch');
    const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
      pathBaseSiteIds: ['electronics-spa'],
      occBaseUrl: { value: 'https://api.example' },
    });
    const response = createResponse();
    await dispatch(
      createBaseSiteAwareRoute({
        route: '/llms.txt',
        handler: ({ res, baseSite }) => {
          res.send(baseSite);
        },
      }),
      createRequest({ originalUrl: '/electronics-spa/llms.txt' }),
      response,
      createNext()
    );
    expect(response.send).toHaveBeenCalledWith('electronics-spa');
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it.each([undefined, [], ['electronics-spa']])(
    'falls through to next() for an unknown prefix with IDs %j',
    async (pathBaseSiteIds) => {
      const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
        createOccResponse([
          {
            uid: 'electronics-spa',
            urlPatterns: ['^http://internal\\.example/'],
          },
        ])
      );
      const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
        pathBaseSiteIds,
        occBaseUrl: { value: 'https://api.example' },
      });
      const handler = jest.fn();
      const response = createResponse();
      const next = createNext();

      await dispatchUntilSettled(
        createBaseSiteAwareRoute({ route: '/example.txt', handler }),
        createRequest({ originalUrl: '/janusz-grazyna/example.txt' }),
        response,
        next
      );

      expectFallThrough(next, handler, response);
      if (pathBaseSiteIds?.length) {
        expect(fetchSpy).not.toHaveBeenCalled();
      } else {
        expect(fetchSpy).toHaveBeenCalled();
      }
    }
  );

  it('resolves the known prefix even when another OCC site has a broad matching URL pattern', async () => {
    jest.spyOn(globalThis, 'fetch').mockResolvedValue(
      createOccResponse([
        { uid: 'apparel-uk', urlPatterns: ['^http://internal\\.example/'] },
        {
          uid: 'electronics-spa',
          urlPatterns: ['^http://internal\\.example/'],
        },
      ])
    );
    const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
      occBaseUrl: { value: 'https://api.example' },
    });
    const response = createResponse();
    const next = createNext();

    await dispatch(
      createBaseSiteAwareRoute({
        route: '/example.txt',
        handler: ({ res, baseSite }) => res.send(baseSite),
      }),
      createRequest({ originalUrl: '/electronics-spa/example.txt' }),
      response,
      next
    );

    expect(response.send).toHaveBeenCalledWith('electronics-spa');
    expect(next).not.toHaveBeenCalled();
  });

  it('falls through to next() for a known prefix when its OCC URL patterns do not match', async () => {
    const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
      createOccResponse([
        { uid: 'apparel-uk', urlPatterns: ['^http://internal\\.example/'] },
        {
          uid: 'electronics-spa',
          urlPatterns: ['^https://other\\.example/'],
        },
      ])
    );
    const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
      occBaseUrl: { value: 'https://api.example' },
    });
    const handler = jest.fn();
    const response = createResponse();
    const next = createNext();

    await dispatchUntilSettled(
      createBaseSiteAwareRoute({ route: '/example.txt', handler }),
      createRequest({ originalUrl: '/electronics-spa/example.txt' }),
      response,
      next
    );

    expect(fetchSpy).toHaveBeenCalled();
    expectFallThrough(next, handler, response);
  });
});

describe('createBaseSiteAwareRouteWithResolver', () => {
  describe('local resolution', () => {
    it('passes the base site in the callback context without extending the request', async () => {
      const resolver = createResolver({
        supportsOccResolution: false,
        resolveFromPath: jest.fn().mockReturnValue('electronics-spa'),
      });
      const handler = jest.fn();
      const middleware = createBaseSiteAwareRouteWithResolver(resolver, {
        route: '/llms.txt',

        handler,
      });
      const request = createRequest({
        originalUrl: '/electronics-spa/llms.txt',
      });
      const response = createResponse();
      const next = createNext();

      await dispatch(middleware, request, response, next);

      expect(resolver.resolveFromPath).toHaveBeenCalledWith(
        'http://internal.example/electronics-spa/llms.txt'
      );
      expect(handler).toHaveBeenCalledWith({
        req: request,
        res: response,
        next: expect.any(Function),
        baseSite: 'electronics-spa',
      });
      expect(request).not.toHaveProperty('baseSite');
      expect(resolver.resolveFromOcc).not.toHaveBeenCalled();
      expect(next).not.toHaveBeenCalled();
    });

    it('accepts a callback that ignores the base site', async () => {
      const resolver = createResolver({ supportsOccResolution: false });
      const middleware = createBaseSiteAwareRouteWithResolver(resolver, {
        route: '/llms.txt',

        handler: ({ res }) => {
          res.send('Shared guidance');
        },
      });
      const response = createResponse();

      await dispatch(
        middleware,
        createRequest({ originalUrl: '/electronics-spa/llms.txt' }),
        response,
        createNext()
      );

      expect(response.send).toHaveBeenCalledWith('Shared guidance');
    });
  });

  describe('Express route matching', () => {
    it.each(['GET', 'HEAD'])(
      'matches a simple string route for %s',
      async (method) => {
        const resolver = createResolver({
          resolveFromOcc: jest.fn().mockResolvedValue('electronics-spa'),
        });
        const handler = jest.fn();
        const next = createNext();
        const middleware = createBaseSiteAwareRouteWithResolver(resolver, {
          route: '/llms.txt',
          handler,
        });

        await dispatch(
          middleware,
          createRequest({ method }),
          createResponse(),
          next
        );

        expect(handler).toHaveBeenCalledTimes(1);
        expect(next).not.toHaveBeenCalled();
      }
    );

    it.each(['POST', 'PUT', 'PATCH', 'DELETE'])(
      'falls through without resolving for %s on a matching route',
      async (method) => {
        const resolver = createResolver({ supportsOccResolution: false });
        const handler = jest.fn();
        const next = createNext();
        const middleware = createBaseSiteAwareRouteWithResolver(resolver, {
          route: '/llms.txt',
          handler,
        });

        await dispatchToNext(
          middleware,
          createRequest({ method }),
          createResponse(),
          next
        );

        expect(next).toHaveBeenCalledTimes(1);
        expect(handler).not.toHaveBeenCalled();
        expect(resolver.resolveFromPath).not.toHaveBeenCalled();
        expect(resolver.resolveFromOcc).not.toHaveBeenCalled();
      }
    );

    it('falls through for a non-GET request when withBaseSiteInPath is false', async () => {
      const resolver = createResolver();
      const handler = jest.fn();
      const next = createNext();
      const middleware = createBaseSiteAwareRouteWithResolver(resolver, {
        route: '/llms.txt',
        withBaseSiteInPath: false,
        handler,
      });

      await dispatchToNext(
        middleware,
        createRequest({ method: 'POST', originalUrl: '/llms.txt' }),
        createResponse(),
        next
      );

      expect(next).toHaveBeenCalledTimes(1);
      expect(handler).not.toHaveBeenCalled();
      expect(resolver.resolveFromOcc).not.toHaveBeenCalled();
    });

    it.each([false, true])(
      'adds the base-site prefix to a RegExp route with OCC resolution %j',
      async (supportsOccResolution) => {
        const resolver = createResolver({
          supportsOccResolution,
          resolveFromPath: jest.fn().mockReturnValue('electronics-spa'),
          resolveFromOcc: jest.fn().mockResolvedValue('electronics-spa'),
        });
        const handler = jest.fn();
        const middleware = createBaseSiteAwareRouteWithResolver(resolver, {
          route: /^\/llms\.txt$/,

          handler,
        });

        await dispatch(
          middleware,
          createRequest({ originalUrl: '/electronics-spa/llms.txt' }),
          createResponse(),
          createNext()
        );

        expect(handler).toHaveBeenCalledTimes(1);
      }
    );

    it.each([
      '/llms.txt',
      '/electronics-spa/other.txt',
      '/electronics-spa/llmsXtxt',
      '/electronics-spa/nested/llms.txt',
    ])(
      'falls through without resolving when %s does not match the prefixed route',
      async (originalUrl) => {
        const resolver = createResolver({ supportsOccResolution: false });
        const handler = jest.fn();
        const next = createNext();
        const middleware = createBaseSiteAwareRouteWithResolver(resolver, {
          route: '/llms.txt',

          handler,
        });

        await dispatchToNext(
          middleware,
          createRequest({ originalUrl }),
          createResponse(),
          next
        );

        expect(next).toHaveBeenCalledTimes(1);
        expect(handler).not.toHaveBeenCalled();
        expect(resolver.resolveFromPath).not.toHaveBeenCalled();
        expect(resolver.resolveFromOcc).not.toHaveBeenCalled();
      }
    );
  });

  describe('OCC resolution', () => {
    it('resolves prefixed routes through OCC when IDs come from OCC', async () => {
      const resolver = createResolver({
        resolveFromOcc: jest.fn().mockResolvedValue('electronics-spa'),
      });
      const handler = jest.fn();
      const middleware = createBaseSiteAwareRouteWithResolver(resolver, {
        route: '/llms.txt',
        handler,
      });
      const request = createRequest();

      await dispatch(middleware, request, createResponse(), createNext());

      expect(resolver.resolveFromOcc).toHaveBeenCalledWith(
        'http://internal.example/electronics-spa/llms.txt',
        'electronics-spa'
      );
      expect(handler).toHaveBeenCalledWith({
        req: request,
        res: expect.anything(),
        next: expect.any(Function),
        baseSite: 'electronics-spa',
      });
      expect(request).not.toHaveProperty('baseSite');
      expect(resolver.resolveFromPath).not.toHaveBeenCalled();
    });
  });

  describe('unmatched base site', () => {
    it.each([
      {
        name: 'local resolution does not know the path',
        withBaseSiteInPath: undefined,
        resolver: createResolver({
          supportsOccResolution: false,
          resolveFromPath: jest.fn().mockReturnValue(null),
        }),
        originalUrl: '/unknown/llms.txt',
        resolution: 'resolveFromPath',
      },
      {
        name: 'OCC resolves no base site',
        withBaseSiteInPath: undefined,
        resolver: createResolver({
          resolveFromOcc: jest.fn().mockResolvedValue(null),
        }),
        originalUrl: '/electronics-spa/llms.txt',
        resolution: 'resolveFromOcc',
      },
      {
        name: 'OCC resolves a site that differs from the prefix',
        withBaseSiteInPath: undefined,
        resolver: createResolver({
          resolveFromOcc: jest.fn().mockResolvedValue('apparel-uk'),
        }),
        originalUrl: '/electronics-spa/llms.txt',
        resolution: 'resolveFromOcc',
      },
      {
        name: 'a domain-root route has no OCC match',
        withBaseSiteInPath: false,
        resolver: createResolver({
          resolveFromOcc: jest.fn().mockResolvedValue(null),
        }),
        originalUrl: '/llms.txt',
        resolution: 'resolveFromOcc',
      },
    ] as const)(
      'falls through to next() when $name',
      async ({ withBaseSiteInPath, resolver, originalUrl, resolution }) => {
        const handler = jest.fn();
        const response = createResponse();
        const next = createNext();

        await dispatchUntilSettled(
          createBaseSiteAwareRouteWithResolver(resolver, {
            route: '/llms.txt',
            withBaseSiteInPath,
            handler,
          }),
          createRequest({ originalUrl }),
          response,
          next
        );

        expect(resolver[resolution]).toHaveBeenCalled();
        expectFallThrough(next, handler, response);
      }
    );
  });

  describe('failure mapping', () => {
    it('adapts an ordinary handler and preserves the Express objects and next(error)', async () => {
      const request = createRequest();
      const response = createResponse();
      const error = new Error('ordinary handler error');
      const next = createNext();
      const ordinaryHandler = (
        req: Request,
        res: Response,
        next: NextFunction
      ) => {
        expect(req).toBe(request);
        expect(res).toBe(response);
        res.send('ordinary response');
        next(error);
      };
      const middleware = createBaseSiteAwareRouteWithResolver(
        createResolver(),
        {
          route: '/llms.txt',
          handler: ({ req, res, next }) => ordinaryHandler(req, res, next),
        }
      );
      await dispatchToNext(middleware, request, response, next);
      expect(response.send).toHaveBeenCalledWith('ordinary response');
      expect(next).toHaveBeenCalledTimes(1);
      expect(next).toHaveBeenCalledWith(error);
    });

    it.each([undefined, 'route'])(
      'preserves callback next(%j)',
      async (signal) => {
        const next = createNext();
        const middleware = createBaseSiteAwareRouteWithResolver(
          createResolver(),
          {
            route: '/llms.txt',
            handler: ({ next }) => next(signal),
          }
        );
        await dispatchToNext(
          middleware,
          createRequest(),
          createResponse(),
          next
        );
        expect(next).toHaveBeenCalledTimes(1);
        expect(next).not.toHaveBeenCalledWith('route');
      }
    );

    it('forwards a rejected callback promise to next()', async () => {
      const error = new Error('async callback error');
      const next = createNext();
      const middleware = createBaseSiteAwareRouteWithResolver(
        createResolver(),
        {
          route: '/llms.txt',
          handler: async ({ req }) => {
            expect(req.originalUrl).toBe('/electronics-spa/llms.txt');
            throw error;
          },
        }
      );
      await dispatchToNext(middleware, createRequest(), createResponse(), next);
      expect(next).toHaveBeenCalledTimes(1);
      expect(next).toHaveBeenCalledWith(error);
    });

    it('maps ConcurrencyLimitError to 503 with the default Retry-After', async () => {
      const resolver = createResolver({
        resolveFromOcc: jest
          .fn()
          .mockRejectedValue(new ConcurrencyLimitError()),
      });
      const response = createResponse();
      const next = createNext();
      const middleware = createBaseSiteAwareRouteWithResolver(resolver, {
        route: '/llms.txt',
        handler: jest.fn(),
      });

      await dispatch(middleware, createRequest(), response, next);

      expect(response.setHeader).toHaveBeenCalledWith('Retry-After', '3');
      expect(response.status).toHaveBeenCalledWith(503);
      expect(response.send).toHaveBeenCalledWith('Service Unavailable');
      expect(next).not.toHaveBeenCalled();
    });

    it('maps OccUnavailableError to 503 with the default Retry-After', async () => {
      const resolver = createResolver({
        resolveFromOcc: jest.fn().mockRejectedValue(new OccUnavailableError()),
      });
      const response = createResponse();
      const next = createNext();
      const middleware = createBaseSiteAwareRouteWithResolver(resolver, {
        route: '/llms.txt',
        handler: jest.fn(),
      });

      await dispatch(middleware, createRequest(), response, next);

      expect(response.setHeader).toHaveBeenCalledWith('Retry-After', '25');
      expect(response.status).toHaveBeenCalledWith(503);
      expect(response.send).toHaveBeenCalledWith('Service Unavailable');
      expect(next).not.toHaveBeenCalled();
    });

    it('honors custom Retry-After values', async () => {
      const resolver = createResolver({
        resolveFromOcc: jest
          .fn()
          .mockRejectedValue(new ConcurrencyLimitError()),
      });
      const response = createResponse();
      const middleware = createBaseSiteAwareRouteWithResolver(resolver, {
        route: '/llms.txt',
        handler: jest.fn(),
        retryAfterSeconds: { concurrencyLimit: 7, occUnavailable: 40 },
      });

      await dispatch(middleware, createRequest(), response, createNext());

      expect(response.setHeader).toHaveBeenCalledWith('Retry-After', '7');
      expect(response.status).toHaveBeenCalledWith(503);
    });

    it('forwards a thrown handler error to next()', async () => {
      const error = new Error('handler failure');
      const resolver = createResolver({ supportsOccResolution: false });
      const next = createNext();
      const middleware = createBaseSiteAwareRouteWithResolver(resolver, {
        route: '/llms.txt',

        handler: () => {
          throw error;
        },
      });

      await dispatchToNext(
        middleware,
        createRequest({ originalUrl: '/electronics-spa/llms.txt' }),
        createResponse(),
        next
      );

      expect(next).toHaveBeenCalledWith(error);
    });

    it('forwards any other resolver error to next()', async () => {
      const error = new Error('unexpected resolver failure');
      const resolver = createResolver({
        resolveFromOcc: jest.fn().mockRejectedValue(error),
      });
      const next = createNext();
      const middleware = createBaseSiteAwareRouteWithResolver(resolver, {
        route: '/llms.txt',
        handler: jest.fn(),
      });

      await dispatchToNext(middleware, createRequest(), createResponse(), next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });
});
