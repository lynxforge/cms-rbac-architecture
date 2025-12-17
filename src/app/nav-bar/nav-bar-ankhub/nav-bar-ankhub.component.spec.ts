import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavBarAnkhubComponent } from './nav-bar-ankhub.component';

describe('NavBarAnkhubComponent', () => {
  let component: NavBarAnkhubComponent;
  let fixture: ComponentFixture<NavBarAnkhubComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavBarAnkhubComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavBarAnkhubComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
