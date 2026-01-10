import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { AddNewCategoryPodComponent } from '../add-new-category-pod/add-new-category-pod.component';
import { AddSubCategoryPodComponent } from '../add-sub-category-pod/add-sub-category-pod.component';
import { AddSubSubcategoryPodComponent } from '../add-sub-subcategory-pod/add-sub-subcategory-pod.component';

@Component({
  selector: 'app-pod-category',
  standalone: true,
  imports: [
    CommonModule,
    MatCheckboxModule
  ],
  templateUrl: './pod-category.component.html',
  styleUrls: ['./pod-category.component.scss'] 
})
export class PodCategoryComponent {

  categories = [
    { name: 'Category Name', level: 0, expandable: true, status: 'Inactive', addText: 'Add Subcategory' },
    { name: 'Sub Category Name', level: 1, expandable: true, status: 'Inactive', addText: 'Add Sub-subcategory' },
    { name: 'Sub-subcategory Name', level: 2, expandable: false, status: 'Inactive' },
    { name: 'Sub Category Name', level: 1, expandable: false, status: 'Inactive', addText: 'Add Sub-subcategory' },
    { name: 'Category Name', level: 0, expandable: true, status: 'Inactive', addText: 'Add Subcategory' },
    { name: 'Category Name', level: 0, expandable: true, status: 'Active', addText: 'Add Subcategory' },
    { name: 'Category Name', level: 0, expandable: false, status: 'Active', addText: 'Add Subcategory' },
    { name: 'Category Name', level: 0, expandable: false, status: 'Active', addText: 'Add Subcategory' },
    { name: 'Category Name', level: 0, expandable: false, status: 'Active', addText: 'Add Subcategory' },
    { name: 'Category Name', level: 0, expandable: false, status: 'Active', addText: 'Add Subcategory' }
  ];
item: any;

openAddCategory() {
  this.dialog.open(AddNewCategoryPodComponent, {
    width: '420px',
    height: '100vh',
    position: { right: '0', top: '0' },
    panelClass: 'right-side-dialog',
    disableClose: true
  })
}
openEditCategory(item: any) {
  this.dialog.open(AddNewCategoryPodComponent, {
    width: '420px',
    height: '100vh',
    position: { right: '0', top: '0' },
    panelClass: 'right-side-dialog',
    disableClose: true,
    data: {
      mode: 'edit',
      category: item
    }
  });
}
openAddSubCategory(item: any) {
  this.dialog.open(AddSubCategoryPodComponent, {
    width: '420px',
    height: '100vh',
    position: { right: '0', top: '0' },
    panelClass: 'right-side-dialog',
    disableClose: true,
    data: {
      parentCategory: item
    }
  });
}

  constructor(private dialog: MatDialog) {}

  openAddSubSubCategory(item: any): void {
    this.dialog.open(AddSubSubcategoryPodComponent, {
      width: '420px',
      height: '100vh',
      position: { right: '0' },   
      panelClass: 'right-side-dialog',
      data: {
        category: item.parentCategoryName,
        subCategory: item.name
      }
    });
  }
}