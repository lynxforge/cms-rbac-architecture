import { Component } from '@angular/core';
import { FormsModule } from '../forms.module';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forms',
  templateUrl: './forms.component.html',
  styleUrls: ['./forms.component.scss'],
  standalone : true,
  imports: [CommonModule, FormsModule]
})
export class FormsComponent {

  forms = [
    {
      title: 'Contact Us',
      entries: 543,
      description: 'Behind every powerful app, seamless website..',
      date: '2024/10/15 at 10:24 am'
    },
    {
      title: 'Apply Job',
      entries: 3,
      description: 'Behind every powerful app, seamless website..',
      date: '2024/10/15 at 10:24 am'
    },
    {
      title: 'Book Appointment',
      entries: 65,
      description: 'Behind every powerful app, seamless website..',
      date: '2024/10/15 at 10:24 am'
    }
  ];
}
