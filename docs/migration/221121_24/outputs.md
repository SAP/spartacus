# Public output migration

Many component and directive outputs now use Angular output() and expose OutputEmitterRef<T> instead of EventEmitter<T>. This is a breaking TypeScript/RxJS API change in the major release. Angular template bindings such as (loaded)="onLoaded($event)" keep their names and payloads. Calling .emit(value) and subscribing directly still work, but OutputEmitterRef is not an RxJS Subject or Observable: it has no .pipe(), .next(), .complete(), .error() or RxJS observer-object subscribe overload. Its subscription is an OutputRefSubscription, not an RxJS Subscription.

## RxJS consumers

Convert an output with outputToObservable from @angular/core/rxjs-interop before applying operators or passing it to an Observable-based API:

~~~ts
// Before
const loaded$ = media.loaded.pipe(filter(Boolean));

// After
import { outputToObservable } from '@angular/core/rxjs-interop';
const loaded$ = outputToObservable(media.loaded).pipe(filter(Boolean));
~~~

Use Angular .emit() to send output events. Update customer mocks and subclass property declarations to the new output type rather than supplying an EventEmitter where OutputEmitterRef is expected. Configure input signals through Angular bindings or ComponentRef.setInput(); this does not change how outputs are emitted.

Direct Angular output subscriptions are cleaned up when their owning component/directive is destroyed. outputToObservable completes its Observable at that point. Replace code relying on EventEmitter's manual completion/error semantics with a customer-owned RxJS Subject if that lifecycle is required.

## Common public outputs

| Component | Output | Released API |
| --- | --- | --- |
| MediaComponent | loaded | OutputEmitterRef<Boolean> |
| ProductViewComponent | modeChange | OutputEmitterRef<ViewModes> |
| StarRatingComponent | change | OutputEmitterRef<number> |
| CardComponent | deleteCard, setDefaultCard, sendCard, editCard, cancelCard | OutputEmitterRef<number> |
| PaginationComponent | viewPageEvent | OutputEmitterRef<number> |
| SortingComponent | sortListEvent | EventEmitter<string>, retained |
| OutletDirective | loaded | EventEmitter<boolean>, retained asynchronous delivery |

The table highlights common integration points; apply the same RxJS adaptation to every public field declared with output(). SortingComponent.sortListEvent remains an EventEmitter. OutletDirective.loaded intentionally retains new EventEmitter(true): deferred-loading events must be delivered after the current change detection pass. Do not replace that emitter with synchronous output() in customer overrides or future migrations.
