import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideNavbarComponent } from '../side-nav/side-navbar/side-navbar.component';
import { NavBarAnkhubComponent } from '../nav-bar/nav-bar-ankhub/nav-bar-ankhub.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, SideNavbarComponent, NavBarAnkhubComponent],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {
  isSidebarExpanded = false;
}