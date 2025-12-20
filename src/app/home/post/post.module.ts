// import { NgModule } from '@angular/core';
// import { CommonModule } from '@angular/common';

// @NgModule({
//   declarations: [],
//   imports: [
//     CommonModule
//   ]
// })
// export class PostModule { }

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';

import { AddPostComponent } from './add-post/add-post.component';
import { AllPostListComponent } from './all-post-list/all-post-list.component';

const routes: Routes = [
  {
    path: 'all-post-list',
    component: AllPostListComponent,
  },
  {
    path: 'add-post',
    component: AddPostComponent,
  },
  {
    path: 'edit-post/:id',
    component: AddPostComponent,
  },
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes), // 👈 VERY IMPORTANT
  ],
})
export class PostModule {}
