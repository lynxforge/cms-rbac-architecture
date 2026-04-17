import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AnnouncementComponent } from './announcement/announcement.component';
import { AddAnnouncementComponent } from './add-announcement/add-announcement.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

const routes: Routes = [
  { path: '', component: AnnouncementComponent },
  { path: 'add', component: AddAnnouncementComponent }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes),
    AnnouncementComponent,
    AddAnnouncementComponent
  ]
})
export class AnnouncementModule { }