import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PodcastGridComponent } from './podcast-grid.component';

describe('PodcastGridComponent', () => {
  let component: PodcastGridComponent;
  let fixture: ComponentFixture<PodcastGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PodcastGridComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PodcastGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
