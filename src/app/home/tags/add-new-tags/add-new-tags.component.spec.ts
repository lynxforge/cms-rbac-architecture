import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNewTagsComponent } from './add-new-tags.component';

describe('AddNewTagsComponent', () => {
  let component: AddNewTagsComponent;
  let fixture: ComponentFixture<AddNewTagsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddNewTagsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddNewTagsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
