import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddSubSubcategoryPodComponent } from './add-sub-subcategory-pod.component';

describe('AddSubSubcategoryPodComponent', () => {
  let component: AddSubSubcategoryPodComponent;
  let fixture: ComponentFixture<AddSubSubcategoryPodComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddSubSubcategoryPodComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddSubSubcategoryPodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
