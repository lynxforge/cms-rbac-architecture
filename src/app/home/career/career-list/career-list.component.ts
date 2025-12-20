import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-career-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './career-list.component.html',
  styleUrl: './career-list.component.scss'
})
export class CareerListComponent {


  activeTab = 'All Career';

  jobs = [
    {
      title: 'Digital Marketing Executive',
      type: 'Full-time',
      location: 'On-site',
      exp: '1.5',
      openings: 6,
      applied: '6+ Applied',
      status: 'Scheduled',
      date: '2024/10/15 - 2024/10/15'
    },
    {
      title: 'Digital Marketing Executive',
      type: 'Full-time',
      location: 'Hybrid',
      exp: '2',
      openings: 2,
      applied: '6+ Applied',
      status: 'Open',
      date: '2024/10/15 - 2024/10/15'
    },
    {
      title: 'Digital Marketing Executive',
      type: 'Internship',
      location: 'On-site',
      exp: '4-5',
      openings: 1,
      applied: '6+ Applied',
      status: 'Closed',
      date: '2024/10/15 - 2024/10/15'
    },
     {
      title: 'Digital Marketing Executive',
      type: 'Internship',
      location: 'On-site',
      exp: '4-5',
      openings: 1,
      applied: '6+ Applied',
      status: 'Closed',
      date: '2024/10/15 - 2024/10/15'
    },
     {
      title: 'Digital Marketing Executive',
      type: 'Internship',
      location: 'On-site',
      exp: '4-5',
      openings: 1,
      applied: '6+ Applied',
      status: 'Closed',
      date: '2024/10/15 - 2024/10/15'
    },
     {
      title: 'Digital Marketing Executive',
      type: 'Internship',
      location: 'On-site',
      exp: '4-5',
      openings: 1,
      applied: '6+ Applied',
      status: 'Closed',
      date: '2024/10/15 - 2024/10/15'
    },
     {
      title: 'Digital Marketing Executive',
      type: 'Internship',
      location: 'On-site',
      exp: '4-5',
      openings: 1,
      applied: '6+ Applied',
      status: 'Closed',
      date: '2024/10/15 - 2024/10/15'
    },
     {
      title: 'Digital Marketing Executive',
      type: 'Internship',
      location: 'On-site',
      exp: '4-5',
      openings: 1,
      applied: '6+ Applied',
      status: 'Closed',
      date: '2024/10/15 - 2024/10/15'
    },
     {
      title: 'Digital Marketing Executive',
      type: 'Internship',
      location: 'On-site',
      exp: '4-5',
      openings: 1,
      applied: '6+ Applied',
      status: 'Closed',
      date: '2024/10/15 - 2024/10/15'
    },
     {
      title: 'Digital Marketing Executive',
      type: 'Internship',
      location: 'On-site',
      exp: '4-5',
      openings: 1,
      applied: '6+ Applied',
      status: 'Closed',
      date: '2024/10/15 - 2024/10/15'
    },
  ];

  setTab(tab: string) {
    this.activeTab = tab;
  }
}
