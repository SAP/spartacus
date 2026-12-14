/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 * SPDX-License-Identifier: Apache-2.0
 */
import { TestBed } from '@angular/core/testing';
import { UntypedFormControl } from '@angular/forms';
import { CartItemListRowComponent } from './cart-item-list-row.component';
import { CartItemContextSource } from '../cart-item/model/cart-item-context-source.model';

describe('CartItemListRowComponent quantityDisabled input', () => {
  it('re-publishes the same control to outlet children when its disabled state changes', () => {
    TestBed.configureTestingModule({
      imports: [CartItemListRowComponent],
    }).overrideComponent(CartItemListRowComponent, { set: { template: '' } });
    const fixture = TestBed.createComponent(CartItemListRowComponent);
    const control = new UntypedFormControl(1);
    fixture.componentRef.setInput('quantityControl', control);
    fixture.detectChanges();
    const context = fixture.debugElement.injector.get(CartItemContextSource);
    const states: { control: UntypedFormControl; disabled: boolean }[] = [];
    const subscription = context.quantityControl$.subscribe((value) => {
      if (value) {
        states.push({ control: value, disabled: value.disabled });
      }
    });
    control.disable({ emitEvent: false });
    fixture.componentRef.setInput('quantityDisabled', true);
    fixture.detectChanges();
    control.enable({ emitEvent: false });
    fixture.componentRef.setInput('quantityDisabled', false);
    fixture.detectChanges();
    expect(states.map((state) => state.disabled)).toEqual([false, true, false]);
    expect(states.every((state) => state.control === control)).toBe(true);
    subscription.unsubscribe();
  });
});
