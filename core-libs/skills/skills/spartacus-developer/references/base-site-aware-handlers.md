# Base-Site-Aware Express Handlers

## Rule

Use `configureBaseSiteAwareRoutes` from `@spartacus/setup/ssr/express-base-site` for custom Express endpoints that serve site-specific content, such as `/<baseSite>/llms.txt` or a domain-based `/llms.txt`. These endpoints run entirely in Express, independently of the Angular SSR pipeline. The returned `createBaseSiteAwareRoute` function resolves the base site before calling application code.

Call `configureBaseSiteAwareRoutes` once during server setup. All routes created by the returned `createBaseSiteAwareRoute` function share one resolver: its resolution mode, settings, and OCC cache within the Node process.

Names, IDs, and URLs in the examples below are placeholders. Use the customer's actual server file, bindings, site IDs, backend URL, and scripts.

## Steps

### 1. Validate the application

1. Inspect the selected application in the Angular workspace, its build/SSR configuration, and its actual Express server entry point. Confirm that Spartacus SSR is configured; an installed package or an Angular server bootstrap file alone does not establish this.
2. If Spartacus Express SSR is missing, explain that the endpoint needs this server setup and ask: "Would you like to configure Spartacus SSR as a separate step first?" Wait for the answer before proceeding. Adding handlers does not include silently enabling SSR.
3. Check that the installed `@spartacus/setup/ssr/express-base-site` exposes `configureBaseSiteAwareRoutes`. If the API is unavailable, report the incompatibility before changing the application; do not invent a replacement or automatically upgrade dependencies.
4. Look for an existing call to `configureBaseSiteAwareRoutes`, including import aliases or setup in another server module. Reuse its returned `createBaseSiteAwareRoute` function and preserve its options, including the resolution mode and OCC address source.

Done when SSR is confirmed (or the customer has answered the SSR question), the API is confirmed present, and you know whether an existing `configureBaseSiteAwareRoutes` call exists.

### 2. Choose and configure the resolution mode

Skip this step when step 1 found an existing call; its options stay as they are. Otherwise:

1. Select the mode (see [Resolution modes](#resolution-modes)). Follow the customer's requested mode or the application configuration that establishes it. If neither determines the choice, explain the differences and ask which mode the customer wants. Do not invent a fixed UID list or switch modes to make an endpoint pass.
2. Inspect the selected application's `provideConfig` declarations and their referenced configuration values for `context.baseSite`. For local resolution, copy and paste the configured array of literal site IDs directly into `configureBaseSiteAwareRoutes` as `pathBaseSiteIds`. The helper does not read Angular providers automatically.
3. For OCC resolution, determine the OCC address as described in [OCC address](#occ-address).
4. Choose one of the following `configureBaseSiteAwareRoutes` configurations. Keep the same prefixed `/llms.txt` registration and response from the step 3 example in either case.

   For local resolution:

   ```typescript
   const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
     pathBaseSiteIds: ['electronics-spa', 'powertools-spa'],
   });
   ```

   For OCC resolution, omit `pathBaseSiteIds` (or use an empty array). Here `indexHtmlContent` is HTML content already read by the SSR server:

   ```typescript
   const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
     occBaseUrl: { extractFromHtmlMetaTag: indexHtmlContent },
   });
   ```

Done when the mode is settled and the matching `configureBaseSiteAwareRoutes` options (literal UIDs, or a resolved OCC address source) are known.

### 3. Add the handler

If `configureBaseSiteAwareRoutes` is not already configured, import it, choose its resolution source as set in step 2, and destructure `createBaseSiteAwareRoute` from its result inside the application's server setup. Create and mount only the requested endpoint.

For example, serve a per-site `llms.txt` by adding the following to the existing server file. Keep the named handler at module scope and the `configureBaseSiteAwareRoutes` call and route registration inside `app()` or the equivalent server setup function. Here `server` is the existing Express application.

```typescript
import {
  configureBaseSiteAwareRoutes,
  type BaseSiteHandlerContext,
} from '@spartacus/setup/ssr/express-base-site';

export function llmsHandler({ res, baseSite }: BaseSiteHandlerContext): void {
  res.type('text/plain').send(`# Storefront guidance\n> Site: ${baseSite}\n`);
}

// `createBaseSiteAwareRoute` comes from the configuration chosen in step 2.
server.use(
  createBaseSiteAwareRoute({
    route: '/llms.txt',
    handler: llmsHandler,
  })
);
```

Done when the server file contains the named handler at module scope, exactly one `configureBaseSiteAwareRoutes` call (new or reused), and a `createBaseSiteAwareRoute` registration for the requested route.

### 4. Register in the right middleware order

1. Mount the returned middleware at the application root with `server.use(createBaseSiteAwareRoute(...))`; adding another mount prefix would make routing and base-site resolution see different paths.
2. Express middleware order determines which handler runs. Place applicable origin validation, authentication, or other protective middleware before the custom endpoint. Place the endpoint before static handlers that could consume it and before the Angular rendering catch-all. Base-site validation does not replace those application protections.
3. With the default prefix, any first path segment matches the route shape, so a request such as `/unknown-base-site/llms.txt` reaches later middleware and the Angular catch-all may render it. If such requests need a specific response, register a fallback route or a 404 handler for that path after the base-site-aware route and before the catch-all.

Done when the registration is mounted at the root, sits after protective middleware, and sits before static handlers and the Angular catch-all, with any required fallback or 404 route placed after it.

### 5. Validate the endpoint

Check the source diff, run the relevant build/check commands, and start the SSR server that includes the changed handler.

1. Request the configured endpoint. For a prefixed endpoint, replace `<STOREFRONT_ORIGIN>` with the running server's origin (scheme, hostname, and port) and use a configured UID:

   ```bash
   curl -i --max-time 10 "<STOREFRONT_ORIGIN>/electronics-spa/llms.txt"
   ```

   For `withBaseSiteInPath: false`, request `<STOREFRONT_ORIGIN>/llms.txt` using a host whose full request URL matches an OCC site's URL patterns. If multiple storefront domains are configured, check that each resolves to the expected UID.

2. Check the status, content type, and requested site-specific body. For the `llms.txt` example, expect plain text rather than an Angular-rendered page.
3. Request the same suffix using a UID confirmed absent from the configuration (prefixed endpoint), or a full URL confirmed not to match any site's URL patterns (unprefixed OCC endpoint). Expect the response from later middleware. For the `/robots.txt` example, expect HTTP 200 with the fallback plain text, not Angular HTML.
4. If the endpoint has a specified method policy, test it.

If the endpoint returns Angular HTML or a storefront 404 page, inspect route shape and middleware order. If it returns wrapper 503, inspect the configured OCC address and resolver failure.

Done when the build/checks pass, checks 1–3 (and 4 where a method policy exists) give the expected responses, and no Angular HTML or wrapper 503 remains unexplained.

## Reference

### Resolution modes

`pathBaseSiteIds` selects the resolution mode.

| | Local UID resolution | OCC resolution |
|---|---|---|
| Selected by | Nonempty `pathBaseSiteIds` | Omitted or empty `pathBaseSiteIds` |
| Matching | The first nonempty path segment must exactly equal a supplied UID; comparison is case-sensitive | Matches sites' `urlPatterns` against the full request URL; with `withBaseSiteInPath: true`, the matching site must also have the UID from the leading path segment |
| Backend access | In-memory UID lookup | Fetches `/occ/v2/basesites?fields=FULL` and caches base-site data |
| Configuration | Literal UID strings, not regular expressions | Site UIDs and Java-style URL patterns returned by OCC; conversion is handled by the framework |

Local UID resolution needs neither an OCC address nor HTML.

### OCC address

In OCC mode, choose one `occBaseUrl` source: `{ value: '<backend URL>' }` or `{ extractFromHtmlMetaTag: indexHtmlContent }`.

`extractFromHtmlMetaTag` takes HTML content, not a filename. Reuse the content already read by the SSR server, or read its actual SSR index file if necessary. Inspect that HTML for the `occ-backend-base-url` meta tag:

```html
<meta name="occ-backend-base-url" content="OCC_BACKEND_BASE_URL_VALUE" />
```

With `extractFromHtmlMetaTag`, a missing, empty, or placeholder meta tag leaves the OCC address unconfigured. With `value`, the resolver uses the supplied address.

Supply the full HTTPS backend base URL, including the hostname and port if needed. The resolver appends `/occ/v2/basesites?fields=FULL`; do not pass just `/occ/v2` or the complete base-sites endpoint.

The helper does not automatically read Angular dependency-injection configuration, `environment.occBaseUrl`, or `CX_BASE_URL`. An environment value can supply the address only if application code passes it as `occBaseUrl: { value: ... }`, with the required import or environment access in scope.

If no configured backend URL is available, use an explicit `value` placeholder and tell the customer to replace it with their real backend base URL before testing. For example:

```typescript
const { createBaseSiteAwareRoute } = configureBaseSiteAwareRoutes({
  // Replace with your actual HTTPS OCC backend base URL before testing.
  occBaseUrl: { value: '<OCC_BACKEND_BASE_URL>' },
});
```

If the selected source supplies no address, resolution fails with `OccUnavailableError` and the wrapper returns 503 when a matching endpoint is requested.

### Route matching

`route` accepts an Express string matcher or a JavaScript `RegExp`. With the default `withBaseSiteInPath: true`, it matches the suffix after the base-site segment, so supply `route: '/llms.txt'` for `/<baseSite>/llms.txt`; with `false`, it matches the path without that prefix.

For `route: '/llms.txt'` with the default `withBaseSiteInPath: true`:

| Request path | Behavior |
|---|---|
| `/electronics-spa/llms.txt` | Resolves and validates `electronics-spa`, then invokes the callback when it matches |
| `/llms.txt` | Does not match the prefixed endpoint; continues to subsequent Express middleware without base-site resolution |
| `/electronics-spa/en/USD/llms.txt` | Does not match: the helper adds exactly one base-site segment and does not add or decode language/currency segments |

For a base-site-aware domain-root endpoint such as `/llms.txt`, use OCC resolution and set `withBaseSiteInPath: false` in the registration. The resolver then matches the full URL against OCC URL patterns without requiring a UID prefix. Local UID resolution requires the prefix; registering an unprefixed route with that mode throws during server setup.

### Callback and errors

The callback receives `{ req, res, next, baseSite }`, where `baseSite` is always a resolved UID string. For default prefixed routes, `baseSite` equals the leading segment. For `withBaseSiteInPath: false`, it is the first matching UID in OCC order.

Domain-root endpoints such as `/robots.txt` and `/.well-known/security.txt` may receive requests that match no site, for example when sites are identified by path. The framework does not infer a default site from the origin. Serve default domain content from a plain Express fallback route. For example, with OCC resolution already configured:

```typescript
export function robotsHandler({ res, baseSite }: BaseSiteHandlerContext): void {
  const contentByBaseSite: Record<string, string> = {
    'electronics-spa': 'User-agent: *\nDisallow: /electronics-spa/checkout\n',
  };
  res
    .type('text/plain')
    .send(contentByBaseSite[baseSite] ?? 'User-agent: *\nDisallow:\n');
}

server.use(
  createBaseSiteAwareRoute({
    route: '/robots.txt',
    withBaseSiteInPath: false,
    handler: robotsHandler,
  })
);

// Fallback for domains that match no base site.
server.get('/robots.txt', (_req, res) => {
  res.type('text/plain').send('User-agent: *\nDisallow:\n');
});
```

Replace these example rules with the requested domain policy; the application owns both the site-specific and the fallback content.

The callback owns the response status, headers, and body. The wrapper accepts all HTTP methods. If the customer specifies allowed methods or the application's existing API contract defines them, implement that policy in the application-owned handler. Calling the supplied `next()` continues through Express.

| Situation | Wrapper behavior |
|---|---|
| No matching base site, or the resolved UID differs from the path prefix | Calls `next()` without invoking the callback or writing a response |
| `ConcurrencyLimitError` | 503 with `Retry-After` |
| `OccUnavailableError` | 503 with `Retry-After` |
| Other resolver errors, thrown callback errors, or rejected callback promises | Forwarded to Express through `next(error)` |

`Retry-After` delays are in seconds. The defaults and their overrides (`retryAfterSeconds` on the route; `cacheTtlMs`, `timeoutMs`, and `concurrencyLimit` on `BaseSiteResolverOptions`) are documented in the package JSDoc of the source reference below.

### Source reference

In `node_modules/@spartacus/*`: `configureBaseSiteAwareRoutes`, `BaseSiteResolverOptions`, and `BaseSiteHandlerContext` from `@spartacus/setup/ssr/express-base-site`.
