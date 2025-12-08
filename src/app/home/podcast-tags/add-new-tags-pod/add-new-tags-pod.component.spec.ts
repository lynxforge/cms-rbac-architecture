import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNewTagsPodComponent } from './add-new-tags-pod.component';

describe('AddNewTagsPodComponent', () => {
  let component: AddNewTagsPodComponent;
  let fixture: ComponentFixture<AddNewTagsPodComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddNewTagsPodComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddNewTagsPodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
