import { Component, EventEmitter, Output, OnInit, OnDestroy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { Subscription } from 'rxjs';
import { AuthService } from '../../apiservice/auth.service';
import { PermissionService } from '../../core/permissions/permission.service';
import { PERMISSIONS, Permission } from '../../core/permissions/permissions';

interface NavChild {
  label: string;
  link: string;
  permission?: Permission;
}

interface NavItem {
  label: string;
  icon: string;
  link?: string;
  expanded?: boolean;
  permission?: Permission;
  adminOnly?: boolean;
  children?: NavChild[];
}

@Component({
  selector: 'app-side-navbar',
  standalone: true,
  imports: [RouterModule, MatIconModule, MatListModule],
  templateUrl: './side-navbar.component.html',
  styleUrl: './side-navbar.component.scss'
})
export class SideNavbarComponent implements OnInit, OnDestroy {

  @Output() hoverChange = new EventEmitter<boolean>();

  expanded = false;

  private userSub!: Subscription;

  constructor(
    private auth: AuthService,
    readonly permissionService: PermissionService
  ) { }

  ngOnInit(): void {
    this.userSub = this.auth.currentUser$.subscribe();
  }

  ngOnDestroy(): void {
    this.userSub.unsubscribe();
  }

  onMouseEnter(): void {
    this.expanded = true;
    this.hoverChange.emit(true);
  }

  onMouseLeave(): void {
    this.expanded = false;
    this.hoverChange.emit(false);
  }

  toggle(item: NavItem): void {
    item.expanded = !item.expanded;
  }

  canSeeItem(item: NavItem): boolean {
    if (this.permissionService.isAdmin()) return true;
    if (item.adminOnly) return false;
    if (!item.permission) return true;
    return this.permissionService.has(item.permission);
  }

  canSeeChild(child: NavChild): boolean {
    if (this.permissionService.isAdmin()) return true;
    if (!child.permission) return true;
    return this.permissionService.has(child.permission);
  }

  hasVisibleChildren(item: NavItem): boolean {
    if (!item.children) return false;
    return item.children.some(c => this.canSeeChild(c));
  }

  readonly navItems: NavItem[] = [
    {
      label: 'Dashboard',
      icon: 'space_dashboard',
      link: '/dashboard',
      permission: PERMISSIONS.DASHBOARD_VIEW
    },
    {
      label: 'Media',
      icon: 'image',
      link: '/media',
      permission: PERMISSIONS.MEDIA_VIEW
    },
    {
      label: 'Post',
      icon: 'article',
      expanded: false,
      permission: PERMISSIONS.POSTS_VIEW,
      children: [
        { label: 'All Posts', link: '/all-post-list', permission: PERMISSIONS.POSTS_VIEW },
        { label: 'Add Post', link: '/add-post', permission: PERMISSIONS.POSTS_CREATE },
        { label: 'Category', link: '/post-category', permission: PERMISSIONS.CATEGORIES_VIEW },
        { label: 'Tags', link: '/post-tags', permission: PERMISSIONS.TAGS_VIEW }
      ]
    },
    {
      label: 'Comments',
      icon: 'chat_bubble_outline',
      link: '/comments',
      permission: PERMISSIONS.COMMENTS_VIEW
    },
    {
      label: 'Services',
      icon: 'layers',
      permission: PERMISSIONS.SERVICES_VIEW,
      expanded: false,
      children: [
        { label: 'All Services', link: '/services', permission: PERMISSIONS.SERVICES_VIEW },
        { label: 'FAQs', link: '/faqs', permission: PERMISSIONS.FAQS_VIEW }
      ]
    },
    {
      label: 'Career',
      icon: 'work',
      link: '/career-list',
      permission: PERMISSIONS.CAREERS_VIEW
    },
    {
      label: 'Podcast',
      icon: 'mic',
      permission: PERMISSIONS.PODCASTS_VIEW,
      expanded: false,
      children: [
        { label: 'All Podcasts', link: '/podcast', permission: PERMISSIONS.PODCASTS_VIEW },
        { label: 'Add Podcast', link: '/add-podcast', permission: PERMISSIONS.PODCASTS_CREATE }
        // { label: 'Category', link: '/pod-category' },
        // { label: 'Tags', link: '/pod-tags' }
      ]
    },
    {
      label: 'Client Insight',
      icon: 'insights',
      link: '/client-insight',
      permission: PERMISSIONS.CLIENTINSIGHT_VIEW
    },
    {
      label: 'Forms',
      icon: 'description',
      permission: PERMISSIONS.FORMS_VIEW,
      expanded: false,
      children: [
        { label: 'All Forms', link: '/forms', permission: PERMISSIONS.FORMS_VIEW },
        { label: 'Form Entries', link: '/job-form-entries', permission: PERMISSIONS.FORMS_VIEW }
      ]
    },
    {
      label: 'Announcement',
      icon: 'campaign',
      link: '/announcement',
      permission: PERMISSIONS.ANNOUNCEMENTS_VIEW
    },
    {
      label: 'Users',
      icon: 'group',
      link: '/all-users',
      permission: PERMISSIONS.USERS_VIEW
    },
    {
      label: 'Settings',
      icon: 'settings',
      link: '/settings/profile-settings',
      permission: PERMISSIONS.SETTINGS_VIEW,
      expanded: false,
      children: [
        {
          label: 'Profile',
          link: '/settings/profile-settings',
          permission: PERMISSIONS.SETTINGS_VIEW
        },
        {
          label: 'Roles',
          link: '/settings/roles-settings',
          permission: PERMISSIONS.ROLES_VIEW
        },
        {
          label: 'Notifications',
          link: '/settings/notification-settings',
          permission: PERMISSIONS.SETTINGS_VIEW
        },
        {
          label: 'Password',
          link: '/settings/password-settings',
          permission: PERMISSIONS.SETTINGS_VIEW
        }
      ]
    }
  ];
}