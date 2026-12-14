# Spartacus 221121.24 / Angular 22 customer migration

Use this reference when upgrading an Angular 21 / Spartacus 221121.21/22 customer application. It describes this major release; check the selected patch's published package metadata before choosing dependency versions or assuming an API still exists.

## Dependencies and builders

Angular core, CLI/builders, CDK, SSR/platform-server and the installed NgRx packages need compatible Angular 22 peers. Other ecosystem majors include ng-select 24, angular-oauth2-oidc 22 and ngx-infinite-scroll 22. ng-select requires a direct CDK dependency. Include only libraries used by the customer application.

The framework's reviewed combination uses Angular 22.3.0, TypeScript 6.0.3, RxJS 7.8.2, Zone.js 0.16.3 and i18next 27.2.2. These are compatibility evidence, not permission to overwrite the customer's dependency policy. Angular 22 requires TypeScript >=6.0 <6.1; blindly installing the latest TypeScript major breaks that peer requirement. When upgrading TypeScript 5 to 6, prepare an i18next version supporting both within the old Spartacus peer range only if the installed version blocks resolution. For the validated old ^25.7.4 peer, 25.10.10 supports both TypeScript versions; an already compatible installation needs no separate preparation. Include target i18next27 in the combined dependency update, rather than installing it alone against old Spartacus peers.

Check the target package and CLI Node engine ranges. The supported validation lines are Node 22.23.4 and 24.22.2. npm 12.2.3 is the framework workspace pin, not a requirement to add Nx or framework tooling to a customer app. Preserve the customer's registry/auth configuration; do not log tokens or overwrite global npm settings to resolve an installation problem.

Use the [official Angular 21 → 22 update guide](https://angular.dev/update-guide?v=21.0-22.0&l=3) and the installed Spartacus packageGroup migrations. Keep all installed Spartacus packages on the selected release and inspect the resulting lockfile. Resolve remaining third-party peer conflicts with compatible versions, not legacy-peer-deps or force.

Review the Angular application's actual builder configuration. The framework now uses @angular/build; an existing customer Nx or custom builder needs its own supported migration. Modern @angular/build:unit-test derives assets/styles from its associated build target; Karma-only styles, assets, polyfills, scripts and stylePreprocessorOptions must not be copied into that target. Legacy Karma configurations need their existing browser, Zone.js testing and Sass include paths preserved. Do not switch test runners solely to hide a failure.

## What the Spartacus migrations automate

| Migration | Automatic result | Customer review |
| --- | --- | --- |
| 10-migration-v221121_24-add-ng-allowed-hosts | Prefixes recognized serve:ssr scripts with NG_ALLOWED_HOSTS=localhost when missing. | Set deployment hosts; handle custom commands and non-POSIX shells. Existing explicit values are preserved. |
| 11-migration-v221121_24-constructor-deprecations | Removes matching legacy super arguments and constructor parameters used only for forwarding. | Review skipped inheritance patterns and dependencies still used by customer logic. |
| 12-migration-v221121_24-deprecated-api-cleanup | Adds review comments for removed exports/members and EPD Visualization. | Adapt the referenced code/templates and remove the retired integration. Comments are not completed fixes. |
| 13-migration-v221121_24-remove-feature-level | Removes `level` from `features` objects passed to `provideConfig`, `provideDefaultConfig`, `ConfigModule.withConfig` or `ConfigModule.forRoot`, then the empty provider and unused `FeaturesConfig` import. | Remove `features.level` set in other ways (variables, factories, custom helpers) by hand; the build reports it. |
| 14-migration-v221121_24-signal-member-access | Calls Spartacus members that became `input()`, `model()` or signal queries when the receiver's Spartacus class is known from the file: `this`/`super` in a direct subclass, fields typed with or created by `inject()`/`viewChild()`, typed variables and parameters, `TestBed.inject()` and `ComponentFixture<T>.componentInstance`. Rewrites `x.member = value` to `x.member.set(value)` for `model()` members. | Resolve its comments on writes to read-only inputs/queries and on subclass templates. Search the remaining access paths it cannot type; see [Silent signal reads](#silent-signal-reads). |
| add-or-update-ai-skills | Refreshes installed tool guidance or offers installation in an interactive update. | Use the selected tool's project copy. An opt-out or non-interactive app with no installed skills retains the manual-install path. |

The constructor migration recognizes matching named base imports, including aliases, and direct subclasses with the expected old argument order/types. Expressions, namespace imports, indirect inheritance with explicit constructors, narrowed types and different argument sets can require manual work. Review output for TODO:Spartacus and remaining TypeScript errors; no review-comment inventory is a complete proof that all customer usage has been found.

For concrete transformations, use [the before/after code recipes](code-migrations.md). The [removed API table](removed-apis.md) includes entry points and recorded replacements beyond the common examples below.

## Constructors and Angular injection contexts

Spartacus services, components, guards, interceptors, adapters, connectors and converters now initialize DI fields with inject(). Many old base constructors accept no arguments; others retain initialization or non-DI arguments. Inspect the actual base declaration before editing super(...).

For a base whose constructor no longer accepts the old DI arguments:

~~~ts
export class CustomerAddToCart extends AddToCartComponent {
  protected customerState = inject(CustomerState);

  constructor() {
    super();
    // Keep customer initialization that was already required here.
  }
}
~~~

If no custom constructor logic remains, the constructor can be omitted. Retain the customer's own dependencies and behavior. Do not remove a parameter merely because it was also forwarded to super: the customer's methods or initialization may still use it. Check inherited field names/visibility and intentional overrides against the target declaration.

A narrowed concrete implementation passed through the old super call now needs the corresponding base facade/service token provided at the correct injector scope. A lazy feature may have its own injector; a root override does not necessarily replace its provider. Do not reintroduce old constructor signatures into framework code or create another injector just to avoid an error.

Custom services extending the abstract organization ItemService directly must supply the entity-specific currentItemService and formService properties. Subclasses of a concrete item service inherit these implementations. Verify streams after the subclass has initialized; do not expect synchronous outlet context emission.

Tests that directly construct a migrated class can fail with NG0203 because inject() needs an Angular injection context. Prefer TestBed.inject for services and TestBed.createComponent for components. If direct construction is needed, use TestBed.runInInjectionContext with the required providers. Preserve tests for the customer's custom DI and initialization instead of only asserting construction succeeds.

## Removed runtime APIs and customer templates

Use the target declaration and the schematic review comment to choose a replacement. Common mappings in this release are:

| Old usage | Customer migration |
| --- | --- |
| layoutConfig | Use layoutConfigFactory() and review how the app supplies layout configuration. |
| OutletContextData.context | Consume context$; preserve lifecycle cleanup and rendering for delayed emissions. |
| CartItemListComponent.setLoading | Use cartIsLoading. |
| ProductScrollComponent.setConfig | Use scrollConfig. |
| MergeCart | Use MergeCartAndIncrementProcessesCount. |
| SiteContextRoutesHandler.init | Use initOnce. |
| StoreFinder service/facade coordinate and direction helpers | Use StoreLocationService at its published entry point. |
| Configurator card attributeId / attributeLabel / attributeName | Supply the attribute object expected by the current card options. |
| ConfiguratorProductTitleComponent.product$ | Use the product in productTitleData$. |
| Configurator ghostStyle hooks | Use the target loading template. |

Other removed members include old organization table configuration exports, paragraph tab helpers, order-history query helpers, several subscription-billing filter handlers, S4 Service action hooks and OPF cartId compatibility properties. Some have no direct replacement. Search the installed entry-point declarations and current feature implementation rather than inventing a similarly named API.

Customer copies of framework templates can retain removed property bindings or old behavior even when TypeScript passes. Compare only the affected template with the target template, preserving outlets, translated labels, accessibility and customer content. Angular's migration handles deprecated structural control flow; review @if/@for conditions and tracking when changing a copied template. Inspect the base component's current change-detection strategy before modifying a subclass; do not switch all components to Eager to mask missing async rendering.

Cart/order entry products can be partial: their price can be on the entry instead of product.price. A PDP price/stock guard must not disable existing Buy Again or Add to Active Cart entry actions. Verify these interactions on actual order/saved-cart pages when customizing add-to-cart or copying its template.

## Signal inputs, outputs and queries

This release applies Angular's official output, signal-input and signal-query migrations to framework components and directives. The API is intentionally mixed: inputs with internal writes or unsupported setters, outputs not initialized as EventEmitter fields, and unsupported query patterns retain their previous declarations. Inspect the selected package's declaration for each member; do not assume every input or query is a signal. HostListener decorators are retained. Some inputs that the component also changes itself became `model()` signals: write them with `.set()` and expect an extra `<name>Change` output. Where such an input had a `@HostBinding`, the binding moved to the component's `host` metadata (for example NavigationUIComponent `flyout`/`isOpen`, PageSlotComponent `isPageFold`/`hasComponents`, StarRatingComponent `disabled`/`rating`, ItemCounterComponent `readonly`, ViewComponent `position` and `tabindex` of the keyboard focus directives). Remove a subclass redeclaration of such a member instead of adding another `@HostBinding` to it.

For a migrated input, read its value by calling the signal. Preserve template binding names and aliases. Replace imperative input assignment with a host binding or ComponentRef.setInput; do not overwrite the signal property. For example, a test setting MediaComponent.format should use fixture.componentRef.setInput('format', 'product') and read component.format(). Review subclasses that override input fields, input setters, direct assignments, bracket access and untyped DebugElement.componentInstance references. The official migration cannot reliably infer every such usage.

An input whose original value was itself a Signal retains that value type: SubscriptionProductUsageChargeComponent.product is now InputSignal<Signal<Product | null | undefined>>, so reading the product value uses product()(). Continue binding the original product signal to that input. Use setInput with the signal value in tests instead of replacing the input with Object.defineProperty. Required inputs must be set before the first read; the outlet/skip-link identifiers, ASM table pageSize and configurator attribute-composition context make their existing required configuration explicit.

Migrated outputs use OutputEmitterRef rather than EventEmitter. Keep emit and subscribe usage where compatible; use outputToObservable from @angular/core/rxjs-interop when passing an output to RxJS operators or firstValueFrom. Subject operations such as next, complete and pipe are not part of OutputEmitterRef. Preserve existing event names and payloads, including outputs that previously emitted undefined. A constructor-initialized output or an output backed by BehaviorSubject can retain its old type; inspect its declaration before adapting it.

Migrated viewChild/contentChild queries are signal reads; viewChildren/contentChildren return arrays rather than QueryList. Adapt callers of changes, toArray and direct query assignment where relevant. Required queries must have a matching node when read, and conditional queries can be undefined. Signal queries do not provide a static:true option: do not move a query used before the first view update without validating its lifecycle. The file-upload control retains its static ViewChild for ControlValueAccessor initialization.

Angular's official generators can migrate the customer's own declarations and typed references. Run them with the installed Angular CLI, review the diff and skipped cases, and validate the actual application. These generators are not a complete migration of external Spartacus member usage or customer inheritance:

~~~bash
ng generate @angular/core:output-migration --path=src
ng generate @angular/core:signal-input-migration --path=src --best-effort-mode=false --insert-todos=true
ng generate @angular/core:signal-queries-migration --path=src --best-effort-mode=false --insert-todos=true
~~~

### Silent signal reads

Reading a migrated member without calling it still compiles in many contexts because a signal is a function, and a function is always truthy. `!navigation.isOpen` is always `false`, `if (component.flyout)` is always taken, and `a && component.readonly`, `x ? a : b`, `!!member`, string interpolation, `===` comparisons with `any`, and arguments typed `any` hide the change. In a real upgrade, a customer directive that injected NavigationUIComponent checked `!this.navigation.isOpen` in a document keydown listener; after the upgrade it swallowed every Escape key, so no dialog closed. Build, unit tests and type-checks passed.

The `14-migration-v221121_24-signal-member-access` migration fixes the access paths it can type from the file alone. Confirm that it ran: the `ng update` output contains `Updating access to members that became signals...`, followed by the changed files or `No access to migrated signal members found`. If the application was updated without it, or the code changed afterwards, commit the current state and run it again; review the result with `git diff` (the CLI has no dry run for migrations):

~~~bash
ng update @spartacus/schematics --migrate-only --name=14-migration-v221121_24-signal-member-access
~~~

Afterwards, find the rest:

1. Build the list of migrated members. The downloadable public API change table (`public-api-changes.json` or `.csv` of the release) lists them: filter `kind` `signal-input-output-query` and `afterType` containing `InputSignal`, `ModelSignal` or `Signal` (not `OutputEmitterRef`), then keep the classes the application references. `beforeType` shows the previous plain type. The installed `.d.ts` files are the source of truth when in doubt; inherited members apply to every subclass.
2. Find every customer reference to the classes that declare or inherit those members: subclasses at any depth (including through customer base classes and workspace libraries), `inject()`, constructor parameters, `@ViewChild`/`viewChild()` and content queries, `ComponentRef.instance`, `DebugElement.componentInstance`, `LaunchDialogService` component references, `any`-typed and untyped variables, and component templates of subclasses (own `template`/`templateUrl`).
3. For each reference, check reads and writes of the listed members. Call the member to read it: `x.member()`. Write a `model()` member with `x.member.set(value)`. Do not assign an `input()` or query; pass the value through a binding or `ComponentRef.setInput()` (tests), or keep customer state in a separate field. In templates, call the member: `@if (isOpen())`.
4. Leave intentional signal references unchanged, for example `toObservable(x.member)`, `computed(() => x.member())` or binding the signal itself to an input that expects a signal.
5. Validate. With type-aware ESLint, run `@typescript-eslint/no-unnecessary-condition` once; it reports conditions on functions that are always truthy. Without ESLint, search for uncalled accesses of the listed member names and review each hit, for example:

   ~~~bash
   rg -n --pcre2 '\.(isOpen|flyout|hasComponents)\b(?!\s*(\(|\.(set|update|asReadonly|subscribe)\b))' -g '*.ts' -g '*.html' src
   ~~~

   Replace the names with the members of the classes the application uses. In templates of subclasses, search the bare names (`@if (isOpen)`). Then run the browser scenarios that depend on the changed state, such as menus, dialogs, Escape handling, focus and toggles. A successful build or unit test run is not evidence for this class of change unless a test exercises the behavior.

In an Nx workspace, include every relevant build and test tsconfig in the analysis. Vitest targets configured only through run-commands may not expose their tsconfig to Angular's discovery. An analysis that misses tests can convert a declaration while leaving its test accesses unchanged. Keep real builders and test configuration intact when arranging the migration analysis.

## EPD Visualization and styles

EPD Visualization is retired with no replacement package in this release. Remove confirmed @spartacus/epd-visualization dependencies, imports, providers/modules, feature configuration, CMS mappings, global SCSS imports and customer routes that depend on it. Remove backend CMS placements or arrange that work with the backend owner. A similarly named independent customer visualization is not part of that removal.

The default theme is santorini-updated. Preserve explicit branding/theme choices and review resulting global styles; do not remove customer CSS merely because the default changed. Retained Sass forVersion gates and feature-toggle compatibility settings are separate from deprecated runtime API removal.

Configurator numeric and CPQ currency formatting now use Intl.NumberFormat. Test customer locales, input grouping/decimal separators, Latin input digits and currencies with different fraction digits. Locale registration for other customer Angular features may still be needed; do not remove it globally just because these formatter paths changed.

## Feature toggles and authentication

The framework modernization removes feature levels (`FeatureConfigService`, `*cxFeatureLevel`, `isFeatureLevel`, `features.level`), the unused `USE_AUTHORIZATION_CODE_FLOW_BY_DEFAULT` token and the no-op `a11yFocusIndicatorContrast` and `a11yPrimaryColorContrast` toggles. Replace `FeatureConfigService.isEnabled()` with an injected `FeatureToggles`, `*cxFeatureLevel` with `*cxFeature` and string `features` values with booleans. A toggle provided only through `provideConfig({ features })` must move to `provideFeatureToggles()` to keep affecting `*cxFeature`. Other named toggles are unchanged; this does not authorize changing the customer's supported feature choices. Upstream develop can separately retire a flag. Retired toggles, such as a stale enablePasswordExpiredErrorTranslation entry, are rejected by this target's FeatureTogglesInterface. Confirm the target declaration, remove the stale entry and record the manual step. Do not remove or flip other flags based on a name, a TODO or a generic deprecated search.

Preserve the application's OAuth flow and registered client/redirect URIs. Invalid request from the backend authorization endpoint can be an OAuth fixture/configuration problem, not an Angular regression. Check the exact redirect URI (including callback path), allowed origins and client/PKCE configuration before changing frontend authentication. Record an unavailable authenticated backend fixture as unverified coverage.

## SSR, hydration, prerender and PWA

Angular's CommonEngine validates hosts. NG_ALLOWED_HOSTS is a comma-separated hostname allowlist and takes precedence over the engine option. Configure the app's trusted deployment hostnames without schemes or ports; keep request-origin/proxy validation. The schematic's localhost prefix is a development default, not a production configuration.

~~~bash
NG_ALLOWED_HOSTS=localhost,store.example.com node dist/my-app/server/server.mjs
~~~

Use the real emitted server path and the customer's process manager/environment mechanism. POSIX assignments do not work in Windows cmd. Custom serve commands need equivalent configuration. Verify allowed and rejected hosts, then an allowed request after rejection so a previous error cannot contaminate request state. A rejected-host status depends on configured error handlers; do not accept a CSR fallback as successful server rendering.

For prerender, enable the application's prerender configuration and supply its intended routes. Set SERVER_REQUEST_ORIGIN to the public origin because there is no incoming request. Inspect generated route HTML and the route manifest; a build reporting zero static routes is not prerender coverage.

For hydration, retain references to server-rendered DOM nodes, allow the application to bootstrap and verify those nodes remain. Exercise a pre-bootstrap interaction and its replay after hydration when event replay is enabled, then a normal post-hydration interaction. Check browser errors and the affected route/UI behavior. Annotated HTML alone proves neither hydration nor event replay.

Exercise error/status/timeout behavior relevant to the customer's SSR handler overrides and preserve browser-only guards around WindowRef, storage and DOM usage. For PWA, verify the affected worker registration, cache/update flow and offline shell. Offline OCC content is covered only if the application explicitly caches it.

## Validation and final report

Use [the customer workflow](customer-workflow.md) to establish application-specific contracts and baseline evidence, compare affected workspace consumers, and keep a report/rollback checkpoint without replacing customer instructions.

After resolving schematic comments, run the customer's clean install, production build and tests on its supported Node versions. Use its actual commands/build configurations rather than adding framework CI or Nx tooling. Inspect all installed Spartacus versions and lockfile changes.

Keep application-shell stubs scoped to shell tests. The Angular welcome-template assertion can become obsolete in a fresh app, but replacing a real customization test with a stub hides migration failures. Validate extensions/providers, outlet updates, supported locales and changed templates with meaningful tests and real browser scenarios.

Report automatic versus manual changes and passed, failed or unverified scenarios separately. Keep baseline evidence distinct from the upgraded package results. For unavailable backend fixtures, name the specific scenario and needed configuration/owner. Existing disabled tests are not passes and are outside this upgrade unless the customer asks to resolve them. Never claim the whole storefront works from build success alone.
