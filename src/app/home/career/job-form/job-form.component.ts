import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-job-form',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule],
  templateUrl: './job-form.component.html',
  styleUrl: './job-form.component.scss'
})
export class JobFormComponent {
  entries = [
    {
      id: '1234',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      submitted: '2024/10/15 at 10:24 am'
    },
    {
      id: '4567',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      submitted: '2024/10/15 at 10:24 am'
    },
    {
      id: '5678',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      submitted: '2024/10/15 at 10:24 am'
    },
    {
      id: '1234',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      submitted: '2024/10/15 at 10:24 am'
    },
     {
      id: '4567',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      submitted: '2024/10/15 at 10:24 am'
    },
     {
      id: '5678',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      submitted: '2024/10/15 at 10:24 am'
    },
     {
      id: '1234',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      submitted: '2024/10/15 at 10:24 am'
    },
     {
      id: '4567',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      submitted: '2024/10/15 at 10:24 am'
    },
     {
      id: '5678',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      submitted: '2024/10/15 at 10:24 am'
    },
     {
      id: '5678',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      submitted: '2024/10/15 at 10:24 am'
    },

  ];
   open = false;
}
