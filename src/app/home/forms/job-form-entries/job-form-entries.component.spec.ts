import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobFormEntriesComponent } from './job-form-entries.component';

describe('JobFormEntriesComponent', () => {
  let component: JobFormEntriesComponent;
  let fixture: ComponentFixture<JobFormEntriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobFormEntriesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JobFormEntriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
