import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { AddNewCategoryComponent } from '../add-new-category/add-new-category.component';
import { AddSubcategoryComponent } from '../add-subcategory/add-subcategory.component';
import { AddSubSubcategoryComponent } from '../add-sub-subcategory/add-sub-subcategory.component';

import { CategoryService } from '../../../apiservice/category.service';

@Component({
  selector: 'app-post-category',
  standalone: true,
  imports: [CommonModule,
    MatCheckboxModule],
  templateUrl: './post-category.component.html',
  styleUrl: './post-category.component.scss'
})
export class PostCategoryComponent implements OnInit {

  categories: any[] = [];

  constructor(
    private dialog: MatDialog,
    private categoryService: CategoryService
  ) { }

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.categoryService.getAll().subscribe({
      next: (res: any) => {
        this.categories = res;
      }
    });
  }

  openAddCategory() {
    const ref = this.dialog.open(AddNewCategoryComponent, {
      width: '420px',
      height: '100vh',
      position: { right: '0', top: '0' },
      panelClass: 'right-side-dialog',
      disableClose: true
    });

    ref.afterClosed().subscribe(res => {
      if (res) this.loadCategories();
    });
  }

  openEditCategory(item: any) {
    const ref = this.dialog.open(AddNewCategoryComponent, {
      width: '420px',
      height: '100vh',
      position: { right: '0', top: '0' },
      panelClass: 'right-side-dailog',
      disableClose: true,
      data: {
        mode: 'edit',
        category: item
      }
    });

    ref.afterClosed().subscribe(res => {
      if (res) this.loadCategories();
    });
  }

  openAddSubCategory(item: any) {
    const ref = this.dialog.open(AddSubcategoryComponent, {
      width: '420px',
      height: '100vh',
      position: { right: '0', top: '0' },
      panelClass: 'right-side-dialog',
      disableClose: true,
      data: {
        category: item
      }
    });

    ref.afterClosed().subscribe(res => {
      if (res) this.loadCategories();
    });
  }

  openAddSubSubCategory(item: any) {
    const ref = this.dialog.open(AddSubSubcategoryComponent, {
      width: '420px',
      height: '100vh',
      position: { right: '0', top: '0' },
      panelClass: 'right-side-dialog',
      disableClose: true,
      data: {
        category: item.parent,
        subCategory: item
      }
    });

    ref.afterClosed().subscribe(res => {
      if (res) this.loadCategories();
    });
  }

  delete(id: string) {
    this.categoryService.delete(id).subscribe(() => {
      this.loadCategories();
    });
  }
}