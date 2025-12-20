import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';



interface JobCard {
  title: string;
  schedule: string;
  experience: string;
  location: string;
  type: string;
  mode: string;
  salary: string;
  applied: string;

}
@Component({
  selector: 'app-career-grid',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './career-grid.component.html',
  styleUrl: './career-grid.component.scss'
})
export class CareerGridComponent {
   jobs = Array(9).fill({
    title: 'Digital Marketing Executive',
    schedule: 'Scheduled from 2025/10/15 - 2025/10/15',
    experience: '3-5 Years Experience',
    location: 'Location',
    type: 'Full-time',
    mode: 'On-site',
    salary: '40k - 70k',
    applied: '6+ Applied'
  });
  };

