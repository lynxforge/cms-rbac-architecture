import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-pod-category',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pod-category.component.html',
  styleUrl: './pod-category.component.scss'
})
export class PodCategoryComponent {

 
  categories = [
    {
      name: 'Category Name',
      description: 'Behind every powerful app, seamless website..',
      count: 10,
      status: 'Inactive',
      level: 0,
      expandable: true,
      expanded: true,
      showAdd: true
    },
    {
      name: 'Sub Category Name',
      description: 'Behind every powerful app, seamless website..',
      count: 10,
      status: 'Inactive',
      level: 1,
      expandable: true,
      expanded: true,
      showAdd: true
    },
    {
      name: 'Sub-subcategory Name',
      description: 'Behind every powerful app, seamless website..',
      count: 10,
      status: 'Inactive',
      level: 2,
      expandable: false,
      showAdd: false
    },
    {
      name: 'Sub Category Name',
      description: 'Behind every powerful app, seamless website..',
      count: 10,
      status: 'Inactive',
      level: 1,
      expandable: false,
      showAdd: true
    },
    {
      name: 'Category Name',
      description: 'Behind every powerful app, seamless website..',
      count: 10,
      status: 'Active',
      level: 0,
      expandable: true,
      expanded: false,
      showAdd: true
    }
  ];
}
