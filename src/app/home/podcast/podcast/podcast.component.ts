import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatMenuModule } from '@angular/material/menu';


@Component({
  selector: 'app-podcast',
  standalone: true,
  imports: [
  CommonModule,
  MatTableModule,
  MatCheckboxModule,
  MatIconModule,
  MatButtonModule,
  MatTabsModule,
  MatMenuModule
  ],
  templateUrl: './podcast.component.html',
  styleUrl: './podcast.component.scss'
})
export class PodcastComponent {

  displayedColumns = [
    'select',
    'title',
    'author',
    'category',
    'tag',
    'url',
    'date',
    'actions'
  ];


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
      tag: '-',
      url: 'https://www.podcast title',
      status: 'Publish',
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
      tag: 'Tag xyz',
      url: 'https://www.podcast title',
      status: 'Publish',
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
      status: 'Scheduled',
      date: '2024/10/15 at 10:24 am'
    },
    {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tag: '-',
      url: 'https://www.podcast title',
      status: 'Scheduled',
      date: '2024/10/15 at 10:24 am'
    }
  ];
}


