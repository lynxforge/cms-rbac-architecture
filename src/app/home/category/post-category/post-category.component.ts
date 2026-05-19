import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';

import {
  DataTableComponent,
  Column,
  Action,
  ActionEvent,
  HasId
} from '../../../shared/data-table/data-table.component';

import {
  DataPageComponent,
  Tab,
  PaginationConfig
} from '../../../shared/data-page/data-page.component';

import { CategoryService } from '../../../apiservice/category.service';

import { AddNewCategoryComponent } from '../add-new-category/add-new-category.component';
import { AddSubcategoryComponent } from '../add-subcategory/add-subcategory.component';
import { AddSubSubcategoryComponent } from '../add-sub-subcategory/add-sub-subcategory.component';

export interface Category extends HasId {
  _id: string;
  categoryName: string;
  slug: string;
  status: 'Active' | 'Inactive';
  level: number;
  parent?: any;
  createdAt?: string;
}

@Component({
  selector: 'app-post-category',
  standalone: true,
  imports: [CommonModule, DataPageComponent, DataTableComponent],
  templateUrl: './post-category.component.html',
  styleUrl: './post-category.component.scss'
})

export class PostCategoryComponent implements OnInit {

  categories: Category[] = [];
  isLoading = false;
  errorMsg = '';
  activeTab = 'all';
  currentPage = 1;
  pageSize = 10;
  totalResults = 0;

  columns: Column<Category>[] = [

    {
      field: 'categoryName',
      header: 'Category Name'
    },

    {
      field: 'slug',
      header: 'Slug'
    },

    {
      field: 'level',
      header: 'Level'
    },

    {
      field: 'status',
      header: 'Status',
      type: 'status',

      classMap: {
        Active: 'active',
        Inactive: 'inactive'
      }
    }
  ];

  actions: Action[] = [

    {
      iconClass: 'bi bi-plus-circle',
      action: 'sub-category',
      label: 'Add Sub Category'
    },

    {
      iconClass: 'bi bi-diagram-3',
      action: 'sub-sub-category',
      label: 'Add Sub Sub Category'
    },

    {
      iconClass: 'bi bi-pencil-square',
      action: 'edit',
      label: 'Edit Category'
    },

    {
      iconClass: 'bi bi-trash',
      action: 'delete',
      label: 'Delete Category',
      danger: true
    }
  ];

  tabs: Tab[] = [];

  constructor(
    private categoryService: CategoryService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {

    this.isLoading = true;
    this.categoryService.getAll().subscribe({

      next: (res: any) => {
        this.categories = res.categories || res;
        this.totalResults = this.categories.length;
        this.generateTabs();
        this.isLoading = false;
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to load categories';
        this.isLoading = false;
      }
    });
  }

  generateTabs(): void {

    this.tabs = [

      {
        label: 'All',
        value: 'all',
        count: this.categories.length
      },

      {
        label: 'Active',
        value: 'Active',
        count: this.categories.filter(
          c => c.status === 'Active'
        ).length
      },

      {
        label: 'Inactive',
        value: 'Inactive',
        count: this.categories.filter(
          c => c.status === 'Inactive'
        ).length
      }
    ];
  }

  get filteredCategories(): Category[] {

    if (this.activeTab === 'all') {
      return this.categories;
    }

    return this.categories.filter(
      category => category.status === this.activeTab
    );
  }

  get pagination(): PaginationConfig {

    const totalPages = Math.ceil(
      this.totalResults / this.pageSize
    );

    let start = Math.max(
      1,
      this.currentPage - 1
    );

    let end = Math.min(
      totalPages,
      start + 2
    );

    if (end - start < 2) {

      start = Math.max(
        1,
        end - 2
      );
    }

    const pages = [];

    for (let i = start; i <= end; i++) {

      pages.push(i);
    }

    return {

      showing: this.pageSize,

      total: this.totalResults,

      pages,

      current: this.currentPage
    };
  }

  handleTabChange(tab: string): void {

    this.activeTab = tab;

    this.currentPage = 1;
  }

  handlePageChange(page: number): void {

    this.currentPage = page;
  }

  handleSelectionChange(selected: Category[]): void {

    console.log('Selected Categories:', selected);
  }

  handleAction(event: ActionEvent<Category>): void {

    switch (event.action) {

      case 'edit':

        this.openEditCategory(event.row);

        break;

      case 'delete':

        this.deleteCategory(event.row._id);

        break;

      case 'sub-category':

        this.openAddSubCategory(event.row);

        break;

      case 'sub-sub-category':

        this.openAddSubSubCategory(event.row);

        break;
    }
  }

  openAddCategory(): void {

    const ref = this.dialog.open(
      AddNewCategoryComponent,
      {
        width: '420px',
        height: '100vh',
        position: {
          right: '0',
          top: '0'
        },
        panelClass: 'right-side-dialog',
        disableClose: true
      }
    );

    ref.afterClosed().subscribe(res => {

      if (res) {

        this.loadCategories();
      }
    });
  }

  openEditCategory(category: Category): void {

    const ref = this.dialog.open(
      AddNewCategoryComponent,
      {
        width: '420px',
        height: '100vh',
        position: {
          right: '0',
          top: '0'
        },
        panelClass: 'right-side-dialog',
        disableClose: true,

        data: {
          mode: 'edit',
          category
        }
      }
    );

    ref.afterClosed().subscribe(res => {

      if (res) {

        this.loadCategories();
      }
    });
  }

  openAddSubCategory(category: Category): void {

    const ref = this.dialog.open(
      AddSubcategoryComponent,
      {
        width: '420px',
        height: '100vh',
        position: {
          right: '0',
          top: '0'
        },
        panelClass: 'right-side-dialog',
        disableClose: true,

        data: {
          category
        }
      }
    );

    ref.afterClosed().subscribe(res => {

      if (res) {

        this.loadCategories();
      }
    });
  }

  openAddSubSubCategory(category: Category): void {

    const ref = this.dialog.open(
      AddSubSubcategoryComponent,
      {
        width: '420px',
        height: '100vh',
        position: {
          right: '0',
          top: '0'
        },
        panelClass: 'right-side-dialog',
        disableClose: true,

        data: {
          category
        }
      }
    );

    ref.afterClosed().subscribe(res => {

      if (res) {

        this.loadCategories();
      }
    });
  }

  deleteCategory(id: string): void {

    this.categoryService.delete(id)
      .subscribe({

        next: () => {

          this.loadCategories();
        }
      });
  }
}