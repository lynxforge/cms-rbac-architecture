import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
// import { LayoutService } from '../../layout.service';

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

  @Output() hoverChange = new EventEmitter<boolean>();

  expanded = false;

  // constructor(private layoutService: LayoutService) {
  //   this.layoutService.sidenavExpanded$
  //     .subscribe(val => this.expanded = val);
  // }

  onMouseEnter(): void {
    this.expanded = true;
    this.hoverChange.emit(true);
  }

  onMouseLeave(): void {
    this.expanded = false;
    this.hoverChange.emit(false);
  }

  toggle(item: any): void {
    item.expanded = !item.expanded;
  }

  navItems = [
    {
      label: 'Dashboard',
      icon: 'space_dashboard',
      link: '/dashboard'
    },
    {
      label: 'Post',
      icon: 'article',
      expanded: true,
      children: [
        { label: 'All Post', link: '/all-post-list' },
        { label: 'Add Post', link: '/add-post' },
        { label: 'Category', link: '/post-category' },
        { label: 'Tags', link: '/post-tags' }
      ]
    },
    {
      label: 'Comments',
      icon: 'chat_bubble_outline',
      link: '/comments'
    },
    {
      label: 'Services',
      icon: 'layers',
      children: [
        { label: 'All services', link: '/services' },
        { label: 'FAQs', link: '/faqs' },
      ]
    },
    {
      label: 'Career',
      icon: 'work',
      link: '/career-list'
    },
    {
      label: 'Podcast',
      icon: 'mic',
      children: [
        { label: 'All Podcast', link: '/podcast' },
        { label: 'Add Podcast', link: '/add-podcast' },
        { label: 'Category', link: '/pod-category' },
        { label: 'Tags', link: '/pod-tags' }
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
        { label: 'Form Entries', link: '/job-form-entries' }
      ]
    },
    {
      label: 'Announcement',
      icon: 'campaign',
      link: '/announcement'
    },
    {
      label: 'Media',
      icon: 'image',
      link: '/media'
    },
    {
      label: 'Users',
      icon: 'group',
      link: '/all-users'
    },
    {
      label: 'Settings',
      icon: 'group',
      link: '/settings/profile-settings'
    }
  ];
}
