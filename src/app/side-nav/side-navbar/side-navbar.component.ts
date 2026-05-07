import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { AuthService } from '../../apiservice/auth.service';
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

  constructor(private auth: AuthService) {
    const role = (this.auth.getRole() || '').toLowerCase();
    const permissions = this.auth.getPermissions();
    
    // 1. If Custom Permissions exist, use them
    if (permissions.length > 0) {
      this.navItems = this.navItems.filter(item => this.hasPermission(item, permissions));
    } 
    // 2. Otherwise, fall back to Role-based defaults
    else if (['author', 'contributor'].includes(role)) {
      this.navItems = this.navItems.filter(item => 
        ['Dashboard', 'Post', 'Media'].includes(item.label)
      );
    } else if (role === 'user') {
       this.navItems = this.navItems.filter(item => item.label === 'Dashboard');
    }
    // Admin, Editor, Manager see all items by default
  }

  hasPermission(item: any, permissions: string[]): boolean {
    const keyMap: any = {
      'Dashboard': 'dashboard',
      'Post': ['posts', 'categories', 'tags'],
      'Comments': 'comments',
      'Services': ['services', 'faqs'],
      'Career': 'careers',
      'Podcast': 'podcasts',
      'Client Insight': 'clientInsight',
      'Forms': 'forms',
      'Announcement': 'announcements',
      'Media': 'media',
      'Users': 'users',
      'Settings': 'settings'
    };

    const key = keyMap[item.label];
    if (!key) return true; // Default show if no key defined

    if (Array.isArray(key)) {
      return key.some(k => permissions.includes(k));
    }

    return permissions.includes(key);
  }

  navItems = [
    {
      label: 'Dashboard',
      icon: 'space_dashboard',
      link: '/dashboard'
    },
    {
      label: 'Media',
      icon: 'image',
      link: '/media'
    },
    {
      label: 'Post',
      icon: 'article',
      expanded: false,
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
      label: 'Users',
      icon: 'group',
      link: '/all-users'
    },
    {
      label: 'Settings',
      icon: 'settings',
      link: '/settings/profile-settings'
    }
  ];
}
