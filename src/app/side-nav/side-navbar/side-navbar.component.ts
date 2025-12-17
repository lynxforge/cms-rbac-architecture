import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-side-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatIconModule,
    MatListModule
  ],
  templateUrl: './side-navbar.component.html',
  styleUrl: './side-navbar.component.scss'
})
export class SideNavbarComponent {

  sidenavWidth = 5;

  increase() {
    this.sidenavWidth = 15;
  }

  decrease() {
    this.sidenavWidth = 5;
  }

  toggle(item: any) {
    item.expanded = !item.expanded;
  }

  navItems = [
    {
      label: 'Dashboard',
      icon: 'space_dashboard',
      link: '/project'
    },
    {
      label: 'Post',
      icon: 'article',
      expanded: true,
      children: [
        { label: 'All Post', link: '/post/all' },
        { label: 'Add Post', link: '/post/add' },
        { label: 'Category', link: '/post/category' },
        { label: 'Tags', link: '/post/tags' }
      ]
    },
    {
      label: 'Services',
      icon: 'layers',
      children: [
        { label: 'All services', link: '/services' },
        { label: 'FAQs', link: '/faqs' },
        { label: 'Category', link: '/post-category' },
        { label: 'Tags', link: '/post/tags' }
      ]
    },
    {
      label: 'Career',
      icon: 'work',
      link: '/career'
    },
    {
      label: 'Podcast',
     icon: 'mic',
      children: [
        { label: 'All Podcast', link: '/podcast' },
        { label: 'Add Podcast', link: '/add-podcast' },
        { label: 'Category', link: '/pod-category' },
        { label: 'Tags', link: '/podcast/tags' }
      ]
    },
    {
      label: 'Client Insight',
      icon: 'insights',
      link: '/client-insight'
    },
    {
      label: 'Forms',
      icon: 'description',
      children: [
        { label: 'All Forms', link: '/forms' },
        { label: 'form Entries', link: '/form-entries' },
      ]
    },
    {
      label: 'Announcement',
      icon: 'campaign',
      link: '/announcement'
    },
    {
      label: 'Comments',
      icon: 'chat_bubble_outline',
      link: '/comments'
    },
    {
      label: 'Media',
      icon: 'image',
      link: '/media'
    },
    {
      label: 'Users',
      icon: 'group',
      link: '/users'
    }
  ];
}
