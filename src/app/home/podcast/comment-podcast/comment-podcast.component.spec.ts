import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommentPodcastComponent } from './comment-podcast.component';

describe('CommentPodcastComponent', () => {
  let component: CommentPodcastComponent;
  let fixture: ComponentFixture<CommentPodcastComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommentPodcastComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommentPodcastComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
