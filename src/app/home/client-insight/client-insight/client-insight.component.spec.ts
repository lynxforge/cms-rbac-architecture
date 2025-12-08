import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientInsightComponent } from './client-insight.component';

describe('ClientInsightComponent', () => {
  let component: ClientInsightComponent;
  let fixture: ComponentFixture<ClientInsightComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientInsightComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientInsightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
