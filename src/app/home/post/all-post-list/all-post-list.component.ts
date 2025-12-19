import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { SelectionModel } from '@angular/cdk/collections';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

interface PostData {
  title: string;
  author: string;
  category: string;
  tags: string;
  comments: number;
  status: string;
  date: string;
}

@Component({
  selector: 'app-all-post-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatCheckboxModule,
    MatButtonModule,
    RouterModule,
    MatIconModule,
  ],
  templateUrl: './all-post-list.component.html',
  styleUrls: ['./all-post-list.component.scss'],
})
export class AllPostListComponent {
  displayedColumns: string[] = [
    'select',
    'title',
    'author',
    'category',
    'tags',
    'comments',
    'date',
    'actions',
  ];

  allPosts: PostData[] = [
    {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tags: 'Tag xyz',
      comments: 6,
      status: 'Scheduled',
      date: '2024/10/15 at 10:24 am',
    },
    {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tags: '-',
      comments: 2,
      status: 'Pending Review',
      date: '2024/10/15 at 10:24 am',
    },
    {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tags: 'Tag xyz',
      comments: 6,
      status: 'Scheduled',
      date: '2024/10/15 at 10:24 am',
    },
    {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tags: '-',
      comments: 2,
      status: 'Pending Review',
      date: '2024/10/15 at 10:24 am',
    },
    {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tags: 'Tag xyz',
      comments: 6,
      status: 'Scheduled',
      date: '2024/10/15 at 10:24 am',
    },
    {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tags: '-',
      comments: 2,
      status: 'Pending Review',
      date: '2024/10/15 at 10:24 am',
    },
    {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tags: 'Tag xyz',
      comments: 6,
      status: 'Scheduled',
      date: '2024/10/15 at 10:24 am',
    },
    {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tags: '-',
      comments: 2,
      status: 'Pending Review',
      date: '2024/10/15 at 10:24 am',
    },
    {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tags: 'Tag xyz',
      comments: 6,
      status: 'Scheduled',
      date: '2024/10/15 at 10:24 am',
    },
    {
      title: '5 Reasons Responsive Web..',
      author: 'Benn Beckman',
      category: 'Category xyz',
      tags: '-',
      comments: 2,
      status: 'Pending Review',
      date: '2024/10/15 at 10:24 am',
    },
  ];

  dataSource: PostData[] = [...this.allPosts];
  selection = new SelectionModel<PostData>(true, []);

  tabs = [
    { label: 'All Post', count: 34 },
    { label: 'Published', count: 21 },
    { label: 'Scheduled', count: 4 },
    { label: 'Draft', count: 3 },
    { label: 'Pending Review', count: 3 },
  ];

  activeTab = 'All Post';

  currentPage = 1;
  pageNumbers = [1, 2, 3];
  totalResults = 125;
  showingNumber = 10;

  setTab(tab: string) {
    this.activeTab = tab;

    if (tab === 'All Post') {
      this.dataSource = [...this.allPosts];
    } else {
      this.dataSource = this.allPosts.filter((post) => post.status === tab);
    }
  }

  isAllSelected() {
    return this.selection.selected.length === this.dataSource.length;
  }

  toggleAllRows() {
    this.isAllSelected()
      ? this.selection.clear()
      : this.selection.select(...this.dataSource);
  }

  toggleRow(row: PostData) {
    this.selection.toggle(row);
  }
}
