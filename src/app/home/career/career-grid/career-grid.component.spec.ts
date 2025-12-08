import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CareerGridComponent } from './career-grid.component';

describe('CareerGridComponent', () => {
  let component: CareerGridComponent;
  let fixture: ComponentFixture<CareerGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CareerGridComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CareerGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
