import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideNavbarComponent } from './side-nav/side-navbar/side-navbar.component';
import { NavBarAnkhubComponent } from './nav-bar/nav-bar-ankhub/nav-bar-ankhub.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SideNavbarComponent, NavBarAnkhubComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'my-angular18-app';
}
