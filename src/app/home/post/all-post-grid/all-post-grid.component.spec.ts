import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllPostGridComponent } from './all-post-grid.component';

describe('AllPostGridComponent', () => {
  let component: AllPostGridComponent;
  let fixture: ComponentFixture<AllPostGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllPostGridComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllPostGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
