import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaseUIButtonDemoComponent } from './button-demo.component';

describe('Button', () => {
  let component: BaseUIButtonDemoComponent;
  let fixture: ComponentFixture<BaseUIButtonDemoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BaseUIButtonDemoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BaseUIButtonDemoComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
