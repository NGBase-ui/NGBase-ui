import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgbaseUi } from './ngbase-ui';

describe('NgbaseUi', () => {
  let component: NgbaseUi;
  let fixture: ComponentFixture<NgbaseUi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgbaseUi],
    }).compileComponents();

    fixture = TestBed.createComponent(NgbaseUi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
