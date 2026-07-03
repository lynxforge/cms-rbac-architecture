import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { permissionGuard } from './guards/permission.guard';
import { LayoutComponent } from './layout/layout.component';
import { SettingsLayoutComponent } from './home/settings/settings-layout/settings-layout.component';
import { ProfileSettingsComponent } from './home/settings/profile-settings/profile-settings.component';
import { RolesSettingsComponent } from './home/settings/roles-settings/roles-settings.component';
import { NotificationSettingsComponent } from './home/settings/notification-settings/notification-settings.component';
import { PasswordSettingsComponent } from './home/settings/password-settings/password-settings.component';


export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () =>
      import('./authentication/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'sign-up',
    loadComponent: () =>
      import('./authentication/sign-up/sign-up.component').then(m => m.SignUpComponent)
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./authentication/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent)
  },
  {
    path: 'reset-password/:token',
    loadComponent: () =>
      import('./authentication/reset-password/reset-password.component').then(m => m.ResetPasswordComponent)
  },

  // Protected Layout

  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [

      // Dashboard
      { path: 'dashboard', loadComponent: () => import('./home/dashboard/dashboard/dashboard.component').then(m => m.DashboardComponent), canActivate: [permissionGuard], data: { permission: 'dashboard.view' } },

      // Announcements
      { path: 'announcement', loadComponent: () => import('./home/announcement/announcement/announcement.component').then(m => m.AnnouncementComponent), canActivate: [permissionGuard], data: { permission: 'announcements.view' } },
      { path: 'addannouncement', loadComponent: () => import('./home/announcement/add-announcement/add-announcement.component').then(m => m.AddAnnouncementComponent), canActivate: [permissionGuard], data: { permission: 'announcements.create' } },
      { path: 'announcement/edit/:id', loadComponent: () => import('./home/announcement/add-announcement/add-announcement.component').then(m => m.AddAnnouncementComponent), canActivate: [permissionGuard], data: { permission: 'announcements.edit' } },
      { path: 'add-announcement', loadComponent: () => import('./home/announcement/add-announcement/add-announcement.component').then(m => m.AddAnnouncementComponent), canActivate: [permissionGuard], data: { permission: 'announcements.create' } },

      // Careers
      { path: 'career-list', loadComponent: () => import('./home/career/career-list/career-list.component').then(m => m.CareerListComponent), canActivate: [permissionGuard], data: { permission: 'careers.view' } },
      { path: 'career-grid', loadComponent: () => import('./home/career/career-grid/career-grid.component').then(m => m.CareerGridComponent), canActivate: [permissionGuard], data: { permission: 'careers.view' } },
      { path: 'add-job-post', loadComponent: () => import('./home/career/add-job-post/add-job-post.component').then(m => m.AddJobPostComponent), canActivate: [permissionGuard], data: { permission: 'careers.create' } },
      { path: 'career/edit/:id', loadComponent: () => import('./home/career/add-job-post/add-job-post.component').then(m => m.AddJobPostComponent), canActivate: [permissionGuard], data: { permission: 'careers.edit' } },
      { path: 'job-form', loadComponent: () => import('./home/career/job-form/job-form.component').then(m => m.JobFormComponent), canActivate: [permissionGuard], data: { permission: 'careers.view' } },
      { path: 'view-job-detail', loadComponent: () => import('./home/career/view-job-detail/view-job-detail.component').then(m => m.ViewJobDetailComponent), canActivate: [permissionGuard], data: { permission: 'careers.view' } },

      // Categories
      { path: 'post-category', loadComponent: () => import('./home/category/post-category/post-category.component').then(m => m.PostCategoryComponent), canActivate: [permissionGuard], data: { permission: 'categories.view' } },
      { path: 'add-new-category', loadComponent: () => import('./home/category/add-new-category/add-new-category.component').then(m => m.AddNewCategoryComponent), canActivate: [permissionGuard], data: { permission: 'categories.create' } },
      { path: 'add-subcategory', loadComponent: () => import('./home/category/add-subcategory/add-subcategory.component').then(m => m.AddSubcategoryComponent), canActivate: [permissionGuard], data: { permission: 'categories.create' } },
      { path: 'add-sub-subcategory', loadComponent: () => import('./home/category/add-sub-subcategory/add-sub-subcategory.component').then(m => m.AddSubSubcategoryComponent), canActivate: [permissionGuard], data: { permission: 'categories.create' } },

      // Client Insight
      { path: 'client-insight', loadComponent: () => import('./home/client-insight/client-insight/client-insight.component').then(m => m.ClientInsightComponent), canActivate: [permissionGuard], data: { permission: 'client-insights.view' } },
      { path: 'add-insight', loadComponent: () => import('./home/client-insight/add-insight/add-insight.component').then(m => m.AddInsightComponent), canActivate: [permissionGuard], data: { permission: 'client-insights.create' } },
      { path: 'client-insight/edit/:id', loadComponent: () => import('./home/client-insight/add-insight/add-insight.component').then(m => m.AddInsightComponent), canActivate: [permissionGuard], data: { permission: 'client-insights.edit' } },

      // Comments
      { path: 'comments', loadComponent: () => import('./home/comments/comments/comments.component').then(m => m.CommentsComponent), canActivate: [permissionGuard], data: { permission: 'comments.view' } },

      // FAQs
      { path: 'faqs', loadComponent: () => import('./home/faqs/faqs/faqs.component').then(m => m.FaqsComponent), canActivate: [permissionGuard], data: { permission: 'faqs.view' } },
      { path: 'add-faqs', loadComponent: () => import('./home/faqs/add-faqs/add-faqs.component').then(m => m.AddFaqsComponent), canActivate: [permissionGuard], data: { permission: 'faqs.create' } },

      // Forms
      { path: 'forms', loadComponent: () => import('./home/forms/forms/forms.component').then(m => m.FormsComponent), canActivate: [permissionGuard], data: { permission: 'forms.view' } },
      { path: 'add-forms', loadComponent: () => import('./home/forms/add-forms/add-forms.component').then(m => m.AddFormsComponent), canActivate: [permissionGuard], data: { permission: 'forms.create' } },
      { path: 'add-forms/edit/:id', loadComponent: () => import('./home/forms/add-forms/add-forms.component').then(m => m.AddFormsComponent), canActivate: [permissionGuard], data: { permission: 'forms.edit' } },
      { path: 'job-form-entries', loadComponent: () => import('./home/forms/job-form-entries/job-form-entries.component').then(m => m.JobFormEntriesComponent), canActivate: [permissionGuard], data: { permission: 'forms.view' } },

      // Media
      { path: 'media', loadComponent: () => import('./home/media/media/media.component').then(m => m.MediaComponent), canActivate: [permissionGuard], data: { permission: 'media.view' } },
      { path: 'add-image', loadComponent: () => import('./home/media/add-image/add-image.component').then(m => m.AddImageComponent), canActivate: [permissionGuard], data: { permission: 'media.upload' } },

      // Podcast
      { path: 'podcast', loadComponent: () => import('./home/podcast/podcast/podcast.component').then(m => m.PodcastComponent), canActivate: [permissionGuard], data: { permission: 'podcasts.view' } },
      { path: 'podcast-grid', loadComponent: () => import('./home/podcast/podcast-grid/podcast-grid.component').then(m => m.PodcastGridComponent), canActivate: [permissionGuard], data: { permission: 'podcasts.view' } },
      { path: 'add-podcast', loadComponent: () => import('./home/podcast/add-podcast/add-podcast.component').then(m => m.AddPodcastComponent), canActivate: [permissionGuard], data: { permission: 'podcasts.create' } },
      { path: 'comment-podcast', loadComponent: () => import('./home/podcast/comment-podcast/comment-podcast.component').then(m => m.CommentPodcastComponent), canActivate: [permissionGuard], data: { permission: 'podcasts.view' } },

      // Podcast Categories (no backend RBAC permission yet)
      { path: 'pod-category', loadComponent: () => import('./home/podcast-category/pod-category/pod-category.component').then(m => m.PodCategoryComponent), canActivate: [permissionGuard], data: { permission: 'podcasts.view' } },
      { path: 'add-new-category-pod', loadComponent: () => import('./home/podcast-category/add-new-category-pod/add-new-category-pod.component').then(m => m.AddNewCategoryPodComponent), canActivate: [permissionGuard], data: { permission: 'podcasts.view' } },
      { path: 'add-sub-category-pod', loadComponent: () => import('./home/podcast-category/add-sub-category-pod/add-sub-category-pod.component').then(m => m.AddSubCategoryPodComponent), canActivate: [permissionGuard], data: { permission: 'podcasts.view' } },
      { path: 'add-sub-subcategory-pod', loadComponent: () => import('./home/podcast-category/add-sub-subcategory-pod/add-sub-subcategory-pod.component').then(m => m.AddSubSubcategoryPodComponent), canActivate: [permissionGuard], data: { permission: 'podcasts.view' } },

      // Podcast Tags (no backend RBAC permission yet)
      { path: 'pod-tags', loadComponent: () => import('./home/podcast-tags/pod-tags/pod-tags.component').then(m => m.PodTagsComponent), canActivate: [permissionGuard], data: { permission: 'podcasts.view' } },
      { path: 'add-new-tags-pod', loadComponent: () => import('./home/podcast-tags/add-new-tags-pod/add-new-tags-pod.component').then(m => m.AddNewTagsPodComponent), canActivate: [permissionGuard], data: { permission: 'podcasts.view' } },

      // Posts
      { path: 'all-post-list', loadComponent: () => import('./home/post/all-post-list/all-post-list.component').then(m => m.AllPostListComponent), canActivate: [permissionGuard], data: { permission: 'posts.view' } },
      { path: 'all-post-grid', loadComponent: () => import('./home/post/all-post-grid/all-post-grid.component').then(m => m.AllPostGridComponent), canActivate: [permissionGuard], data: { permission: 'posts.view' } },
      { path: 'pending-post-list', loadComponent: () => import('./home/post/pending-post-list/pending-post-list.component').then(m => m.PendingPostListComponent), canActivate: [permissionGuard], data: { permission: 'posts.view' } },
      { path: 'comments-post', loadComponent: () => import('./home/post/comments-post/comments-post.component').then(m => m.CommentsPostComponent), canActivate: [permissionGuard], data: { permission: 'posts.view' } },
      { path: 'add-post', loadComponent: () => import('./home/post/add-post/add-post.component').then(m => m.AddPostComponent), canActivate: [permissionGuard], data: { permission: 'posts.create' } },
      { path: 'post/edit/:id', loadComponent: () => import('./home/post/add-post/add-post.component').then(m => m.AddPostComponent), canActivate: [permissionGuard], data: { permission: 'posts.edit' } },

      // Services
      { path: 'services', loadComponent: () => import('./home/services/services/services.component').then(m => m.ServicesComponent), canActivate: [permissionGuard], data: { permission: 'services.view' } },
      { path: 'add-services', loadComponent: () => import('./home/services/add-services/add-services.component').then(m => m.AddServicesComponent), canActivate: [permissionGuard], data: { permission: 'services.create' } },
      { path: 'add-services/edit/:id', loadComponent: () => import('./home/services/add-services/add-services.component').then(m => m.AddServicesComponent), canActivate: [permissionGuard], data: { permission: 'services.edit' } },
      { path: 'add-project', loadComponent: () => import('./home/services/add-project/add-project.component').then(m => m.AddProjectComponent), canActivate: [permissionGuard], data: { permission: 'projects.create' } },

      // Settings
      {
        path: 'settings',
        component: SettingsLayoutComponent,
        children: [
          { path: '', redirectTo: 'profile-settings', pathMatch: 'full' },
          { path: 'profile-settings', component: ProfileSettingsComponent },
          { path: 'roles-settings', component: RolesSettingsComponent, canActivate: [permissionGuard], data: { permission: 'roles.view' } },
          { path: 'notification-settings', component: NotificationSettingsComponent },
          { path: 'password-settings', component: PasswordSettingsComponent },
        ]
      },

      // Tags
      { path: 'post-tags', loadComponent: () => import('./home/tags/post-tags/post-tags.component').then(m => m.PostTagsComponent), canActivate: [permissionGuard], data: { permission: 'tags.view' } },
      { path: 'add-new-tags', loadComponent: () => import('./home/tags/add-new-tags/add-new-tags.component').then(m => m.AddNewTagsComponent), canActivate: [permissionGuard], data: { permission: 'tags.create' } },

      // Users
      { path: 'all-users', loadComponent: () => import('./home/users/all-users/all-users.component').then(m => m.AllUsersComponent), canActivate: [permissionGuard], data: { permission: 'users.view' } },
      { path: 'add-users', loadComponent: () => import('./home/users/add-users/add-users.component').then(m => m.AddUsersComponent), canActivate: [permissionGuard], data: { permission: 'users.create' } },
      { path: 'users/edit/:id', loadComponent: () => import('./home/users/add-users/add-users.component').then(m => m.AddUsersComponent), canActivate: [permissionGuard], data: { permission: 'users.edit' } },
      { path: 'notification', loadComponent: () => import('./nav-bar/notification/notification.component').then(m => m.NotificationComponent) },

    ]
  }
];
