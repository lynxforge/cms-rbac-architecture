import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddInsightComponent } from './add-insight.component';

describe('AddInsightComponent', () => {
  let component: AddInsightComponent;
  let fixture: ComponentFixture<AddInsightComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddInsightComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddInsightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
