import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule,
    FormsModule,
  ],
  templateUrl: './announcement.component.html',
  styleUrl: './announcement.component.scss'
})
export class AnnouncementComponent {

  posts = [
    {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tag: 'Tag xyz',
      url: 'https://www.podcast title',
      status: 'Scheduled',
      date: '2024/10/15 at 10:24 am'
    },
    {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tag: '-',
      url: 'https://www.podcast title',
      status: 'Pending Review',
      date: '2024/10/15 at 10:24 am'
    },
    {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tag: '-',
      url: 'https://www.podcast title',
      status: 'Draft',
      date: '2024/10/15 at 10:24 am'
    },
    {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tag: 'Tag xyz',
      url: 'https://www.podcast title',
      status: 'Publish',
      date: '2024/10/15 at 10:24 am'
    },
     {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tag: '-',
      url: 'https://www.podcast title',
      status: 'Pending Review',
      date: '2024/10/15 at 10:24 am'
    },
     {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tag: '-',
      url: 'https://www.podcast title',
      status: 'Pending Review',
      date: '2024/10/15 at 10:24 am'
    },
     {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tag: '-',
      url: 'https://www.podcast title',
      status: 'Pending Review',
      date: '2024/10/15 at 10:24 am'
    },
     {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tag: '-',
      url: 'https://www.podcast title',
      status: 'Pending Review',
      date: '2024/10/15 at 10:24 am'
    },
     {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tag: '-',
      url: 'https://www.podcast title',
      status: 'Pending Review',
      date: '2024/10/15 at 10:24 am'
    },
     {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tag: '-',
      url: 'https://www.podcast title',
      status: 'Pending Review',
      date: '2024/10/15 at 10:24 am'
    },
  ];
}


