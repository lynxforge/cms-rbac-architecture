import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNewCategoryPodComponent } from './add-new-category-pod.component';

describe('AddNewCategoryPodComponent', () => {
  let component: AddNewCategoryPodComponent;
  let fixture: ComponentFixture<AddNewCategoryPodComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddNewCategoryPodComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddNewCategoryPodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
