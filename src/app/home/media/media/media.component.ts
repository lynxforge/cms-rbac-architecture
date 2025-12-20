import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-media',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './media.component.html',
  styleUrl: './media.component.scss'
})
export class MediaComponent {
files = [
  { role: 'Employee' },
  { role: 'Intern' },
  { role: 'Admin' },
  { role: 'HR' },
  { role: 'Manager' },
  { role: 'Employee' },
  { role: 'Employee' }
];
}
