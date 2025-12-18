import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-client-insight',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './client-insight.component.html',
  styleUrl: './client-insight.component.scss'
})
export class ClientInsightComponent {
  
users = [
  {
    name: 'Benn Beckman',
    designation: 'CEO',
    company: 'Company name',
    description: 'Behind every powerful app, seamless website..',
    status: 'Inactive',
  },
 {
    name: 'Benn Beckman',
    designation: 'Developer',
    company: 'Company name',
    description: 'Behind every powerful app, seamless website..',
    status: 'Inactive',
  },
   {
    name: 'Benn Beckman',
    designation: 'Developer',
    company: '-',
    description: 'Behind every powerful app, seamless website..',
    status: 'Inactive',
  },
   {
    name: 'Benn Beckman',
    designation: 'CEO',
    company: '-',
    description: 'Behind every powerful app, seamless website..',
    status: 'Inactive',
  },
   {
    name: 'Benn Beckman',
    designation: 'Project Manager',
    company: '-',
    description: 'Behind every powerful app, seamless website..',
    status: 'Inactive',
  },
   {
    name: 'Benn Beckman',
    designation: 'CEO',
    company: '-',
    description: 'Behind every powerful app, seamless website..',
    status: 'Active',
  },
   {
    name: 'Benn Beckman',
    designation: 'CEO',
    company: 'Company name',
    description: 'Behind every powerful app, seamless website..',
    status: 'Active',
  },
   {
    name: 'Benn Beckman',
    designation: 'CEO',
    company: '-',
    description: 'Behind every powerful app, seamless website..',
    status: 'Active',
  },
   {
    name: 'Benn Beckman',
    designation: 'CEO',
    company: '-',
    description: 'Behind every powerful app, seamless website..',
    status: 'Active',
  },
   {
    name: 'Benn Beckman',
    designation: 'Project Manager',
    company: '-',
    description: 'Behind every powerful app, seamless website..',
    status: 'Active',
  },
];
onStatusChange(user: any) {
  console.log('Status changed to:', user.status);
}
}
