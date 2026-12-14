import { Component, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { MockTranslatePipe, TranslatePipe } from '@spartacus/core';
import { IconComponent } from '../../../misc/icon/icon.component';
import { ProductViewComponent, ViewModes } from './product-view.component';

@Component({
  selector: 'cx-icon',
  template: '',
})
class MockCxIconComponent {
  readonly type = input(undefined);
}

describe('ProductViewComponent in product-list', () => {
  let component: ProductViewComponent;
  let fixture: ComponentFixture<ProductViewComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [NgSelectModule, FormsModule, ProductViewComponent],
    })
      .overrideComponent(ProductViewComponent, {
        remove: { imports: [TranslatePipe, IconComponent] },
        add: { imports: [MockTranslatePipe, MockCxIconComponent] },
      })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductViewComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('mode', ViewModes.List);
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should emit grid (default) sort event', () => {
    vi.spyOn(component.modeChange, 'emit');
    component.changeMode();
    expect(component.modeChange.emit).toHaveBeenCalledWith(ViewModes.Grid);
  });

  it('should emit list sort event', () => {
    fixture.componentRef.setInput('mode', ViewModes.Grid);
    vi.spyOn(component.modeChange, 'emit');
    component.changeMode();
    expect(component.modeChange.emit).toHaveBeenCalledWith(ViewModes.List);
  });

  it('should return default viewmode', () => {
    expect(component.viewMode).toEqual(component.iconTypes.GRID);
  });

  it('should return list viewmode', () => {
    fixture.componentRef.setInput('mode', ViewModes.List);
    expect(component.viewMode).toEqual(component.iconTypes.GRID);
  });
});
