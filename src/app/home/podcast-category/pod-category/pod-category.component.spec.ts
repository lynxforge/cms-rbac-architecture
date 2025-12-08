import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PodCategoryComponent } from './pod-category.component';

describe('PodCategoryComponent', () => {
  let component: PodCategoryComponent;
  let fixture: ComponentFixture<PodCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PodCategoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PodCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
