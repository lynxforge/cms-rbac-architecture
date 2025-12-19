import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { SelectionModel } from '@angular/cdk/collections';

@Component({
  selector: 'app-all-post-grid',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatCheckboxModule,
    MatButtonModule,
    RouterModule,
  ],
  templateUrl: './all-post-grid.component.html',
  styleUrl: './all-post-grid.component.scss',
})
export class AllPostGridComponent {
  selection = new SelectionModel<any>(true, []);

  posts = [
    {
      image: 'assets/card-top-img.png',
      category: 'Category',
      comments: 12,
      title: '5 Reasons Responsive Web Design is Essential for Business Growth',
      description:
        'Behind every powerful app, seamless website, or innovative digital solution lies a team of skilled professionals',
      author: 'Benn Beckman',
      authorImage: 'assets/card-image.png',
      date: '15/10/2025 at 10:24 am',
    },
    {
      image: 'assets/card-top-img.png',
      category: 'Category',
      comments: 12,
      title: '5 Reasons Responsive Web Design is Essential for Business Growth',
      description:
        'Behind every powerful app, seamless website, or innovative digital solution lies a team of skilled professionals',
      author: 'Benn Beckman',
      authorImage: 'assets/card-image.png',
      date: '15/10/2025 at 10:24 am',
    },
    {
      image: 'assets/card-top-img.png',
      category: 'Category',
      comments: 12,
      title: '5 Reasons Responsive Web Design is Essential for Business Growth',
      description:
        'Behind every powerful app, seamless website, or innovative digital solution lies a team of skilled professionals',
      author: 'Benn Beckman',
      authorImage: 'assets/card-image.png',
      date: '15/10/2025 at 10:24 am',
    },
    {
      image: 'assets/card-top-img.png',
      category: 'Category',
      comments: 12,
      title: '5 Reasons Responsive Web Design is Essential for Business Growth',
      description:
        'Behind every powerful app, seamless website, or innovative digital solution lies a team of skilled professionals',
      author: 'Benn Beckman',
      authorImage: 'assets/card-image.png',
      date: '15/10/2025 at 10:24 am',
    },
    {
      image: 'assets/card-top-img.png',
      category: 'Category',
      comments: 12,
      title: '5 Reasons Responsive Web Design is Essential for Business Growth',
      description:
        'Behind every powerful app, seamless website, or innovative digital solution lies a team of skilled professionals',
      author: 'Benn Beckman',
      authorImage: 'assets/card-image.png',
      date: '15/10/2025 at 10:24 am',
    },
    {
      image: 'assets/card-top-img.png',
      category: 'Category',
      comments: 12,
      title: '5 Reasons Responsive Web Design is Essential for Business Growth',
      description:
        'Behind every powerful app, seamless website, or innovative digital solution lies a team of skilled professionals',
      author: 'Benn Beckman',
      authorImage: 'assets/card-image.png',
      date: '15/10/2025 at 10:24 am',
    },
  ];
}
