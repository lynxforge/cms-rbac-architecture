// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-services',
//   standalone: true,
//   imports: [],
//   templateUrl: './services.component.html',
//   styleUrl: './services.component.scss'
// })
// export class ServicesComponent {

// }

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {

  services = [
    {
      title: 'Web Development',
      description: 'Behind every powerful app, seamless website...',
      slug: 'behind-every-powerful',
      status: 'Inactive'
    },
    {
      title: 'App Development',
      description: 'Behind every powerful app, seamless website...',
      slug: 'behind-every-powerful-app',
      status: 'Inactive'
    },
    {
      title: 'HR Service',
      description: 'Behind every powerful app, seamless website...',
      slug: 'hr-service',
      status: 'Active'
    }
  ];

}
