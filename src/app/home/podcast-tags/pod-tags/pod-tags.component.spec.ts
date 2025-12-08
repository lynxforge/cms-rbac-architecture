import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PodTagsComponent } from './pod-tags.component';

describe('PodTagsComponent', () => {
  let component: PodTagsComponent;
  let fixture: ComponentFixture<PodTagsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PodTagsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PodTagsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
