import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { SelectionModel } from '@angular/cdk/collections';

@Component({
  selector: 'app-podcast-grid',
  standalone: true,
  imports: [   
    CommonModule,
    MatTableModule,
    MatCheckboxModule,
    MatButtonModule,
    RouterModule,],
  templateUrl: './podcast-grid.component.html',
  styleUrl: './podcast-grid.component.scss'
})
export class PodcastGridComponent {
selection = new SelectionModel<any>(true, []);

  posts = [
    {
      image: 'assets/thumbnail1.png',
      category: 'Category',
      comments: 12,
      title: '5 Reasons Responsive Web Design is Essential for Business Growth',
      author: 'Benn Beckman',
      authorImage: 'assets/card-image.png',
      date: '15/10/2025 at 10:24 am',
    },
    {
      image: 'assets/thumbnail2.png',
      category: 'Category',
      comments: 12,
      title: '5 Reasons Responsive Web Design is Essential for Business Growth',
      author: 'Benn Beckman',
      authorImage: 'assets/card-image.png',
      date: '15/10/2025 at 10:24 am',
    },
    {
      image: 'assets/thumbnail3.png',
      category: 'Category',
      comments: 12,
      title: '5 Reasons Responsive Web Design is Essential for Business Growth',
      author: 'Benn Beckman',
      authorImage: 'assets/card-image.png',
      date: '15/10/2025 at 10:24 am',
    },
    {
      image: 'assets/thumbnail4.png',
      category: 'Category',
      comments: 12,
      title: '5 Reasons Responsive Web Design is Essential for Business Growth',
      author: 'Benn Beckman',
      authorImage: 'assets/card-image.png',
      date: '15/10/2025 at 10:24 am',
    },
    {
      image: 'assets/thumbnail5.png', 
      category: 'Category',
      comments: 12,
      title: '5 Reasons Responsive Web Design is Essential for Business Growth',
      author: 'Benn Beckman',
      authorImage: 'assets/card-image.png',
      date: '15/10/2025 at 10:24 am',
    },
    {
      image: 'assets/thumbnail6.png',
      category: 'Category',
      comments: 12,
      title: '5 Reasons Responsive Web Design is Essential for Business Growth',
      author: 'Benn Beckman',
      authorImage: 'assets/card-image.png',
      date: '15/10/2025 at 10:24 am',
    },
  ];
  
}
