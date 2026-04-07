import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BaseUIToggleDemoComponent } from './toggle-demo.component'; // Use the correct class name

describe('NgToggle', () => {
  let component: BaseUIToggleDemoComponent;
  let fixture: ComponentFixture<BaseUIToggleDemoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Ensure the component and its directive are imported
      imports: [BaseUIToggleDemoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BaseUIToggleDemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Trigger initial change detection
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default accessibility attributes', () => {
    const el = fixture.nativeElement.querySelector('[ngToggle]');
    expect(el.getAttribute('role')).toBe('switch');
    expect(el.getAttribute('aria-checked')).toBe('false');
  });
});
