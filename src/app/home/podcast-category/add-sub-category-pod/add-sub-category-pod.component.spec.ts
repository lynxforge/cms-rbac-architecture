import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddSubCategoryPodComponent } from './add-sub-category-pod.component';

describe('AddSubCategoryPodComponent', () => {
  let component: AddSubCategoryPodComponent;
  let fixture: ComponentFixture<AddSubCategoryPodComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddSubCategoryPodComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddSubCategoryPodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
