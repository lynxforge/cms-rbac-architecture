// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-add-project',
//   standalone: true,
//   imports: [],
//   templateUrl: './add-project.component.html',
//   styleUrl: './add-project.component.scss'
// })
// export class AddProjectComponent {

// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-add-project',
  standalone: true,
  templateUrl: './add-project.component.html',
  styleUrls: ['./add-project.component.scss'],
  imports: [
    CommonModule,
    RouterModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ]
})
export class AddProjectComponent implements OnInit {

  slideIn = false;

  ngOnInit(): void {
    // trigger slide animation
    setTimeout(() => {
      this.slideIn = true;
    }, 0);
  }
}
