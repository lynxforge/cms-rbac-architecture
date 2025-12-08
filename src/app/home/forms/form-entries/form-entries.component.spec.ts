import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormEntriesComponent } from './form-entries.component';

describe('FormEntriesComponent', () => {
  let component: FormEntriesComponent;
  let fixture: ComponentFixture<FormEntriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormEntriesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormEntriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
