import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddSubSubcategoryComponent } from './add-sub-subcategory.component';

describe('AddSubSubcategoryComponent', () => {
  let component: AddSubSubcategoryComponent;
  let fixture: ComponentFixture<AddSubSubcategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddSubSubcategoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddSubSubcategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
