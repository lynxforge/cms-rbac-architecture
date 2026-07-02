import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PostCategoryComponent } from './post-category/post-category.component';
import { AddNewCategoryComponent } from './add-new-category/add-new-category.component';
import { AddSubcategoryComponent } from './add-subcategory/add-subcategory.component';
import { AddSubSubcategoryComponent } from './add-sub-subcategory/add-sub-subcategory.component';
import { DataTableComponent } from '../../shared/data-table/data-table.component';
import { DataPageComponent } from '../../shared/data-page/data-page.component';
import { ConfirmModalComponent } from '../../shared/confirm-modal/confirm-modal.component';
import { ViewModalComponent } from '../../shared/view-modal/view-modal.component';

@NgModule({
  declarations: [
    PostCategoryComponent,
    AddNewCategoryComponent,
    AddSubcategoryComponent,
    AddSubSubcategoryComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,

    DataTableComponent,
    DataPageComponent,
    ConfirmModalComponent,
    ViewModalComponent
  ],
  exports: [
    PostCategoryComponent
  ]
})
export class CategoryModule { }