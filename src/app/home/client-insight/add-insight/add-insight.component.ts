import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-insight',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './add-insight.component.html',
  styleUrl: './add-insight.component.scss'
})
export class AddInsightComponent {
projects = [
    { id: 1, name: 'Website Development' },
    { id: 2, name: 'Mobile App Design' },
    { id: 3, name: 'CRM Dashboard' },
    { id: 4, name: 'E-commerce Platform' }
  ];

  selectedProject = '';
  publishDate = '';
  showMenu = false;

toggleMenu() {
  this.showMenu = !this.showMenu;
}
}

