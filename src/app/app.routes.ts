// import { Routes } from '@angular/router';
// import { SettingsLayoutComponent } from './home/settings/settings-layout/settings-layout.component';
// import { ProfileSettingsComponent } from './home/settings/profile-settings/profile-settings.component';
// import { RolesSettingsComponent } from './home/settings/roles-settings/roles-settings.component';
// import { NotificationSettingsComponent } from './home/settings/notification-settings/notification-settings.component';
// import { PasswordSettingsComponent } from './home/settings/password-settings/password-settings.component';
// import { AuthGuard } from './guards/auth.guard';
// import { LayoutComponent } from './layout/layout.component';
// // import { AddAnnouncementComponent } from './home/announcement/add-announcement/add-announcement.component';

// export const routes: Routes = [
//   { path: '', redirectTo: 'login', pathMatch: 'full' },
//   {
//     path: 'forgot-password',
//     loadComponent: () =>
//       import('./authentication/forgot-password/forgot-password.component').then(
//         (m) => m.ForgotPasswordComponent
//       ),
//   },
//   {
//     path: 'login',
//     loadComponent: () =>
//       import('./authentication/login/login.component').then(
//         (m) => m.LoginComponent
//       ),
//   },
//   {
//     path: 'reset-password/:token',
//     loadComponent: () =>
//       import('./authentication/reset-password/reset-password.component').then(
//         (m) => m.ResetPasswordComponent
//       ),
//   },
//   {
//     path: 'sign-up',
//     loadComponent: () =>
//       import('./authentication/sign-up/sign-up.component').then(
//         (m) => m.SignUpComponent
//       ),
//   },
//   {
//     path: 'announcement',
//     loadComponent: () =>
//       import('./home/announcement/announcement/announcement.component')
//         .then(m => m.AnnouncementComponent)
//   },
//   {
//     path: 'addannouncement',
//     loadComponent: () =>
//       import('./home/announcement/add-announcement/add-announcement.component')
//         .then(m => m.AddAnnouncementComponent)
//   },
//   {
//     path: 'announcement/edit/:id',
//     loadComponent: () =>
//       import('./home/announcement/add-announcement/add-announcement.component')
//         .then(m => m.AddAnnouncementComponent)
//   },
//   {
//     path: 'add-announcement',
//     loadComponent: () =>
//       import(
//         './home/announcement/add-announcement/add-announcement.component'
//       ).then((m) => m.AddAnnouncementComponent),
//   },
//   {
//     path: 'add-job-post',
//     loadComponent: () =>
//       import('./home/career/add-job-post/add-job-post.component').then(
//         (m) => m.AddJobPostComponent
//       ),
//   },
//   {
//     path: 'career-grid',
//     loadComponent: () =>
//       import('./home/career/career-grid/career-grid.component').then(
//         (m) => m.CareerGridComponent
//       ),
//   },
//   {
//     path: 'career-list',
//     loadComponent: () =>
//       import('./home/career/career-list/career-list.component')
//         .then(m => m.CareerListComponent)
//   },
//   {
//     path: 'career/edit/:id',
//     loadComponent: () =>
//       import('./home/career/add-job-post/add-job-post.component')
//         .then(m => m.AddJobPostComponent)
//   },
//   {
//     path: 'job-form',
//     loadComponent: () =>
//       import('./home/career/job-form/job-form.component').then(
//         (m) => m.JobFormComponent
//       ),
//   },
//   {
//     path: 'view-job-detail',
//     loadComponent: () =>
//       import('./home/career/view-job-detail/view-job-detail.component').then(
//         (m) => m.ViewJobDetailComponent
//       ),
//   },
//   {
//     path: 'add-new-category',
//     loadComponent: () =>
//       import(
//         './home/category/add-new-category/add-new-category.component'
//       ).then((m) => m.AddNewCategoryComponent),
//   },
//   {
//     path: 'add-sub-subcategory',
//     loadComponent: () =>
//       import(
//         './home/category/add-sub-subcategory/add-sub-subcategory.component'
//       ).then((m) => m.AddSubSubcategoryComponent),
//   },
//   {
//     path: 'add-subcategory',
//     loadComponent: () =>
//       import('./home/category/add-subcategory/add-subcategory.component').then(
//         (m) => m.AddSubcategoryComponent
//       ),
//   },
//   {
//     path: 'post-category',
//     loadComponent: () =>
//       import('./home/category/post-category/post-category.component').then(
//         (m) => m.PostCategoryComponent
//       ),
//   },
//   {
//     path: 'add-insight',
//     loadComponent: () =>
//       import('./home/client-insight/add-insight/add-insight.component').then(
//         (m) => m.AddInsightComponent
//       ),
//   },
//   {
//     path: 'client-insight',
//     loadComponent: () =>
//       import(
//         './home/client-insight/client-insight/client-insight.component'
//       ).then((m) => m.ClientInsightComponent),
//   },
//   {
//     path: 'comments',
//     loadComponent: () =>
//       import('./home/comments/comments/comments.component').then(
//         (m) => m.CommentsComponent
//       ),
//   },
//   {
//     path: 'dashboard',
//     loadComponent: () =>
//       import('./home/dashboard/dashboard/dashboard.component').then(
//         (m) => m.DashboardComponent
//       ), canActivate: [AuthGuard]
//   },
//   {
//     path: 'faqs',
//     loadComponent: () =>
//       import('./home/faqs/faqs/faqs.component').then((m) => m.FaqsComponent),
//   },
//   {
//     path: 'add-faqs',
//     loadComponent: () =>
//       import('./home/faqs/add-faqs/add-faqs.component').then(
//         (m) => m.AddFaqsComponent
//       ),
//   },
//   {
//     path: 'add-forms',
//     loadComponent: () =>
//       import('./home/forms/add-forms/add-forms.component').then(
//         (m) => m.AddFormsComponent
//       ),
//   },
//   // {
//   //   path: 'form-entries',
//   //   loadComponent: () =>
//   //     import('./home/forms/form-entries/form-entries.component').then(
//   //       (m) => m.FormEntriesComponent
//   //     ),
//   // },
//   {
//     path: 'forms',
//     loadComponent: () =>
//       import('./home/forms/forms/forms.component').then(
//         (m) => m.FormsComponent
//       ),
//   },
//   {
//     path: 'job-form-entries',
//     loadComponent: () =>
//       import('./home/forms/job-form-entries/job-form-entries.component').then(
//         (m) => m.JobFormEntriesComponent
//       ),
//   },
//   {
//     path: 'add-image',
//     loadComponent: () =>
//       import('./home/media/add-image/add-image.component').then(
//         (m) => m.AddImageComponent
//       ),
//   },
//   {
//     path: 'media',
//     loadComponent: () =>
//       import('./home/media/media/media.component').then(
//         (m) => m.MediaComponent
//       ),
//   },
//   {
//     path: 'media-two',
//     loadComponent: () =>
//       import('./home/media/media-two/media-two.component').then(
//         (m) => m.MediaTwoComponent
//       ),
//   },
//   {
//     path: 'add-podcast',
//     loadComponent: () =>
//       import('./home/podcast/add-podcast/add-podcast.component').then(
//         (m) => m.AddPodcastComponent
//       ),
//   },
//   {
//     path: 'comment-podcast',
//     loadComponent: () =>
//       import('./home/podcast/comment-podcast/comment-podcast.component').then(
//         (m) => m.CommentPodcastComponent
//       ),
//   },
//   {
//     path: 'podcast',
//     loadComponent: () =>
//       import('./home/podcast/podcast/podcast.component').then(
//         (m) => m.PodcastComponent
//       ),
//   },
//   {
//     path: 'podcast-grid',
//     loadComponent: () =>
//       import('./home/podcast/podcast-grid/podcast-grid.component').then(
//         (m) => m.PodcastGridComponent
//       ),
//   },
//   {
//     path: 'add-new-category-pod',
//     loadComponent: () =>
//       import(
//         './home/podcast-category/add-new-category-pod/add-new-category-pod.component'
//       ).then((m) => m.AddNewCategoryPodComponent),
//   },
//   {
//     path: 'add-sub-category-pod',
//     loadComponent: () =>
//       import(
//         './home/podcast-category/add-sub-category-pod/add-sub-category-pod.component'
//       ).then((m) => m.AddSubCategoryPodComponent),
//   },
//   {
//     path: 'add-sub-subcategory-pod',
//     loadComponent: () =>
//       import(
//         './home/podcast-category/add-sub-subcategory-pod/add-sub-subcategory-pod.component'
//       ).then((m) => m.AddSubSubcategoryPodComponent),
//   },
//   {
//     path: 'pod-category',
//     loadComponent: () =>
//       import(
//         './home/podcast-category/pod-category/pod-category.component'
//       ).then((m) => m.PodCategoryComponent),
//   },
//   {
//     path: 'add-new-tags-pod',
//     loadComponent: () =>
//       import(
//         './home/podcast-tags/add-new-tags-pod/add-new-tags-pod.component'
//       ).then((m) => m.AddNewTagsPodComponent),
//   },
//   {
//     path: 'pod-tags',
//     loadComponent: () =>
//       import('./home/podcast-tags/pod-tags/pod-tags.component').then(
//         (m) => m.PodTagsComponent
//       ),
//   },

//   {
//     path: 'add-post',
//     loadComponent: () =>
//       import('./home/post/add-post/add-post.component').then(
//         (m) => m.AddPostComponent
//       ),
//   },
//   {
//     path: 'all-post-grid',
//     loadComponent: () =>
//       import('./home/post/all-post-grid/all-post-grid.component').then(
//         (m) => m.AllPostGridComponent
//       ),
//   },
//   {
//     path: 'all-post-list',
//     loadComponent: () =>
//       import('./home/post/all-post-list/all-post-list.component').then(
//         (m) => m.AllPostListComponent
//       ),
//   },
//   {
//     path: 'comments-post',
//     loadComponent: () =>
//       import('./home/post/comments-post/comments-post.component').then(
//         (m) => m.CommentsPostComponent
//       ),
//   },
//   {
//     path: 'pending-post-list',
//     loadComponent: () =>
//       import('./home/post/pending-post-list/pending-post-list.component').then(
//         (m) => m.PendingPostListComponent
//       ),
//   },
//   {
//     path: 'add-project',
//     loadComponent: () =>
//       import('./home/services/add-project/add-project.component').then(
//         (m) => m.AddProjectComponent
//       ),
//   },
//   {
//     path: 'add-services',
//     loadComponent: () =>
//       import('./home/services/add-services/add-services.component').then(
//         (m) => m.AddServicesComponent
//       ),
//   },
//   {
//     path: 'services',
//     loadComponent: () =>
//       import('./home/services/services/services.component').then(
//         (m) => m.ServicesComponent
//       ),
//   },
//   {
//     path: 'settings-layout',
//     loadComponent: () =>
//       import('./home/settings/settings-layout/settings-layout.component').then(
//         (m) => m.SettingsLayoutComponent
//       ),
//   },
//   {
//     path: 'settings',
//     component: SettingsLayoutComponent,
//     children: [
//       { path: '', redirectTo: 'details', pathMatch: 'full' },

//       { path: 'profile-settings', component: ProfileSettingsComponent },

//       { path: 'roles-settings', component: RolesSettingsComponent },

//       { path: 'notification-settings', component: NotificationSettingsComponent },

//       { path: 'password-settings', component: PasswordSettingsComponent },
//     ]
//   },

//   {
//     path: 'notification-settings',
//     loadComponent: () =>
//       import(
//         './home/settings/notification-settings/notification-settings.component'
//       ).then((m) => m.NotificationSettingsComponent),
//   },
//   {
//     path: 'password-settings',
//     loadComponent: () =>
//       import(
//         './home/settings/password-settings/password-settings.component'
//       ).then((m) => m.PasswordSettingsComponent),
//   },
//   {
//     path: 'profile-settings',
//     loadComponent: () =>
//       import(
//         './home/settings/profile-settings/profile-settings.component'
//       ).then((m) => m.ProfileSettingsComponent),
//   },
//   {
//     path: 'roles-settings',
//     loadComponent: () =>
//       import('./home/settings/roles-settings/roles-settings.component').then(
//         (m) => m.RolesSettingsComponent
//       ),
//   },

//   //  {
//   //   path: 'settings-layout',
//   //   loadComponent: () =>
//   //     import('./home/settings/settings-layout/settings-layout.component').then(
//   //       (m) => m.SettingsLayoutComponent
//   //     ),
//   // },
//   //  {
//   //       path: '',
//   //       redirectTo: 'profile',
//   //       pathMatch: 'full'
//   //     },
//   {
//     path: 'add-new-tags',
//     loadComponent: () =>
//       import('./home/tags/add-new-tags/add-new-tags.component').then(
//         (m) => m.AddNewTagsComponent
//       ),
//   },
//   {
//     path: 'post-tags',
//     loadComponent: () =>
//       import('./home/tags/post-tags/post-tags.component').then(
//         (m) => m.PostTagsComponent
//       ),
//   },
//   {
//     path: 'add-users',
//     loadComponent: () =>
//       import('./home/users/add-users/add-users.component').then(
//         (m) => m.AddUsersComponent
//       ),
//   },
//   {
//     path: 'all-users',
//     loadComponent: () =>
//       import('./home/users/all-users/all-users.component').then(
//         (m) => m.AllUsersComponent
//       ),
//   },

//   // {
//   //   path: 'nav-bar-ankhub',
//   //   loadComponent: () =>
//   //     import('./nav-bar/nav-bar-ankhub/nav-bar-ankhub.component').then(
//   //       (m) => m.NavBarAnkhubComponent
//   //     ),
//   // },

//   // {
//   //   path: 'side-navbar',
//   //   loadComponent: () =>
//   //     import('./side-nav/side-navbar/side-navbar.component').then(
//   //       (m) => m.SideNavbarComponent
//   //     ),
//   // },
//   {
//     path: 'notification',
//     loadComponent: () =>
//       import('./nav-bar/notification/notification.component').then(
//         (m) => m.NotificationComponent
//       ),
//   },
// ];

import { Routes } from '@angular/router';
import { SettingsLayoutComponent } from './home/settings/settings-layout/settings-layout.component';
import { ProfileSettingsComponent } from './home/settings/profile-settings/profile-settings.component';
import { RolesSettingsComponent } from './home/settings/roles-settings/roles-settings.component';
import { NotificationSettingsComponent } from './home/settings/notification-settings/notification-settings.component';
import { PasswordSettingsComponent } from './home/settings/password-settings/password-settings.component';
import { AuthGuard } from './guards/auth.guard';
import { LayoutComponent } from './layout/layout.component';

export const routes: Routes = [

  // ✅ AUTH ROUTES (NO LAYOUT)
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

  // ✅ PROTECTED ROUTES (WITH LAYOUT)
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [

      { path: 'dashboard', loadComponent: () => import('./home/dashboard/dashboard/dashboard.component').then(m => m.DashboardComponent) },

      { path: 'announcement', loadComponent: () => import('./home/announcement/announcement/announcement.component').then(m => m.AnnouncementComponent) },
      { path: 'addannouncement', loadComponent: () => import('./home/announcement/add-announcement/add-announcement.component').then(m => m.AddAnnouncementComponent) },
      { path: 'announcement/edit/:id', loadComponent: () => import('./home/announcement/add-announcement/add-announcement.component').then(m => m.AddAnnouncementComponent) },
      { path: 'add-announcement', loadComponent: () => import('./home/announcement/add-announcement/add-announcement.component').then(m => m.AddAnnouncementComponent) },

      { path: 'add-job-post', loadComponent: () => import('./home/career/add-job-post/add-job-post.component').then(m => m.AddJobPostComponent) },
      { path: 'career-grid', loadComponent: () => import('./home/career/career-grid/career-grid.component').then(m => m.CareerGridComponent) },
      { path: 'career-list', loadComponent: () => import('./home/career/career-list/career-list.component').then(m => m.CareerListComponent) },
      { path: 'career/edit/:id', loadComponent: () => import('./home/career/add-job-post/add-job-post.component').then(m => m.AddJobPostComponent) },
      { path: 'job-form', loadComponent: () => import('./home/career/job-form/job-form.component').then(m => m.JobFormComponent) },
      { path: 'view-job-detail', loadComponent: () => import('./home/career/view-job-detail/view-job-detail.component').then(m => m.ViewJobDetailComponent) },

      { path: 'add-new-category', loadComponent: () => import('./home/category/add-new-category/add-new-category.component').then(m => m.AddNewCategoryComponent) },
      { path: 'add-sub-subcategory', loadComponent: () => import('./home/category/add-sub-subcategory/add-sub-subcategory.component').then(m => m.AddSubSubcategoryComponent) },
      { path: 'add-subcategory', loadComponent: () => import('./home/category/add-subcategory/add-subcategory.component').then(m => m.AddSubcategoryComponent) },
      { path: 'post-category', loadComponent: () => import('./home/category/post-category/post-category.component').then(m => m.PostCategoryComponent) },

      { path: 'add-insight', loadComponent: () => import('./home/client-insight/add-insight/add-insight.component').then(m => m.AddInsightComponent) },
      { path: 'client-insight', loadComponent: () => import('./home/client-insight/client-insight/client-insight.component').then(m => m.ClientInsightComponent) },

      { path: 'comments', loadComponent: () => import('./home/comments/comments/comments.component').then(m => m.CommentsComponent) },

      { path: 'faqs', loadComponent: () => import('./home/faqs/faqs/faqs.component').then(m => m.FaqsComponent) },
      { path: 'add-faqs', loadComponent: () => import('./home/faqs/add-faqs/add-faqs.component').then(m => m.AddFaqsComponent) },

      { path: 'add-forms', loadComponent: () => import('./home/forms/add-forms/add-forms.component').then(m => m.AddFormsComponent) },
      { path: 'forms', loadComponent: () => import('./home/forms/forms/forms.component').then(m => m.FormsComponent) },
      { path: 'job-form-entries', loadComponent: () => import('./home/forms/job-form-entries/job-form-entries.component').then(m => m.JobFormEntriesComponent) },

      { path: 'add-image', loadComponent: () => import('./home/media/add-image/add-image.component').then(m => m.AddImageComponent) },
      { path: 'media', loadComponent: () => import('./home/media/media/media.component').then(m => m.MediaComponent) },
      { path: 'media-two', loadComponent: () => import('./home/media/media-two/media-two.component').then(m => m.MediaTwoComponent) },

      { path: 'add-podcast', loadComponent: () => import('./home/podcast/add-podcast/add-podcast.component').then(m => m.AddPodcastComponent) },
      { path: 'comment-podcast', loadComponent: () => import('./home/podcast/comment-podcast/comment-podcast.component').then(m => m.CommentPodcastComponent) },
      { path: 'podcast', loadComponent: () => import('./home/podcast/podcast/podcast.component').then(m => m.PodcastComponent) },
      { path: 'podcast-grid', loadComponent: () => import('./home/podcast/podcast-grid/podcast-grid.component').then(m => m.PodcastGridComponent) },

      { path: 'add-new-category-pod', loadComponent: () => import('./home/podcast-category/add-new-category-pod/add-new-category-pod.component').then(m => m.AddNewCategoryPodComponent) },
      { path: 'add-sub-category-pod', loadComponent: () => import('./home/podcast-category/add-sub-category-pod/add-sub-category-pod.component').then(m => m.AddSubCategoryPodComponent) },
      { path: 'add-sub-subcategory-pod', loadComponent: () => import('./home/podcast-category/add-sub-subcategory-pod/add-sub-subcategory-pod.component').then(m => m.AddSubSubcategoryPodComponent) },
      { path: 'pod-category', loadComponent: () => import('./home/podcast-category/pod-category/pod-category.component').then(m => m.PodCategoryComponent) },

      { path: 'add-new-tags-pod', loadComponent: () => import('./home/podcast-tags/add-new-tags-pod/add-new-tags-pod.component').then(m => m.AddNewTagsPodComponent) },
      { path: 'pod-tags', loadComponent: () => import('./home/podcast-tags/pod-tags/pod-tags.component').then(m => m.PodTagsComponent) },

      { path: 'add-post', loadComponent: () => import('./home/post/add-post/add-post.component').then(m => m.AddPostComponent) },
      { path: 'post/edit/:id', loadComponent: () => import('./home/post/add-post/add-post.component').then(m => m.AddPostComponent) },
      { path: 'all-post-grid', loadComponent: () => import('./home/post/all-post-grid/all-post-grid.component').then(m => m.AllPostGridComponent) },
      { path: 'all-post-list', loadComponent: () => import('./home/post/all-post-list/all-post-list.component').then(m => m.AllPostListComponent) },
      { path: 'comments-post', loadComponent: () => import('./home/post/comments-post/comments-post.component').then(m => m.CommentsPostComponent) },
      { path: 'pending-post-list', loadComponent: () => import('./home/post/pending-post-list/pending-post-list.component').then(m => m.PendingPostListComponent) },

      { path: 'add-project', loadComponent: () => import('./home/services/add-project/add-project.component').then(m => m.AddProjectComponent) },
      { path: 'add-services', loadComponent: () => import('./home/services/add-services/add-services.component').then(m => m.AddServicesComponent) },
      { path: 'services', loadComponent: () => import('./home/services/services/services.component').then(m => m.ServicesComponent) },

      {
        path: 'settings',
        component: SettingsLayoutComponent,
        children: [
          { path: '', redirectTo: 'profile-settings', pathMatch: 'full' },
          { path: 'profile-settings', component: ProfileSettingsComponent },
          { path: 'roles-settings', component: RolesSettingsComponent },
          { path: 'notification-settings', component: NotificationSettingsComponent },
          { path: 'password-settings', component: PasswordSettingsComponent },
        ]
      },

      { path: 'add-new-tags', loadComponent: () => import('./home/tags/add-new-tags/add-new-tags.component').then(m => m.AddNewTagsComponent) },
      { path: 'post-tags', loadComponent: () => import('./home/tags/post-tags/post-tags.component').then(m => m.PostTagsComponent) },

      { path: 'add-users', loadComponent: () => import('./home/users/add-users/add-users.component').then(m => m.AddUsersComponent) },
      { path: 'all-users', loadComponent: () => import('./home/users/all-users/all-users.component').then(m => m.AllUsersComponent) },

      { path: 'notification', loadComponent: () => import('./nav-bar/notification/notification.component').then(m => m.NotificationComponent) },

    ]
  }
];
