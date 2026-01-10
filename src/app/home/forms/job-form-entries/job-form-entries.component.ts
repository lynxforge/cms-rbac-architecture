import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '../forms.module';

@Component({
  selector: 'app-job-form-entries',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './job-form-entries.component.html',
  styleUrl: './job-form-entries.component.scss'
})
export class JobFormEntriesComponent {
  entries = [
    {
      id: '1234',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      message: 'Behind every powerful app, seamless website..',
      date: '2024/10/15 at 10:24 am'
    },
    {
      id: '4567',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      message: 'Behind every powerful app, seamless website..',
      date: '2024/10/15 at 10:24 am'
    },
    {
      id: '5678',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      message: 'Behind every powerful app, seamless website..',
      date: '2024/10/15 at 10:24 am'
    },
     {
      id: '5678',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      message: 'Behind every powerful app, seamless website..',
      date: '2024/10/15 at 10:24 am'
    },
     {
      id: '5678',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      message: 'Behind every powerful app, seamless website..',
      date: '2024/10/15 at 10:24 am'
    },
     {
      id: '5678',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      message: 'Behind every powerful app, seamless website..',
      date: '2024/10/15 at 10:24 am'
    },
     {
      id: '5678',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      message: 'Behind every powerful app, seamless website..',
      date: '2024/10/15 at 10:24 am'
    },
     {
      id: '5678',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      message: 'Behind every powerful app, seamless website..',
      date: '2024/10/15 at 10:24 am'
    },
     {
      id: '5678',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      message: 'Behind every powerful app, seamless website..',
      date: '2024/10/15 at 10:24 am'
    },
     {
      id: '5678',
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      message: 'Behind every powerful app, seamless website..',
      date: '2024/10/15 at 10:24 am'
    },
  ];
open = false;
}
