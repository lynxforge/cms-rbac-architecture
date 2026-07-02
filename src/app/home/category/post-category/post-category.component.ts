import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CategoryService } from '../../../apiservice/category.service';
import { DataTableComponent, Column, Action, ActionEvent, HasId } from '../../../shared/data-table/data-table.component';
import { DataPageComponent, PaginationConfig, Tab } from '../../../shared/data-page/data-page.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { ViewModalComponent, ViewField } from '../../../shared/view-modal/view-modal.component';

export interface CategoryRow extends HasId {
  id: string;
  name: string;
  slug: string;
  description: string;
  parent?: string;
  level: number;
  status: string;
  createdAt: string;
  count: number;
  hasChildren: boolean;
  expanded: boolean;
  visible: boolean;
  isLastChild?: boolean;
  treePath?: number[];
  parentName?: string;
  childrenCount?: number;
}

@Component({
  selector: 'app-post-category',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    DataPageComponent,
    DataTableComponent,
    ConfirmModalComponent,
    ViewModalComponent
  ],
  templateUrl: './post-category.component.html',
  styleUrls: ['./post-category.component.scss']
})

export class PostCategoryComponent implements OnInit {

  constructor(
    private categoryService: CategoryService,
    private router: Router
  ) { }

  categories: CategoryRow[] = [];
  filteredCategories: CategoryRow[] = [];
  displayedCategories: CategoryRow[] = [];
  selectedRows: CategoryRow[] = [];
  selectedIds: string[] = [];
  selectedCategory: CategoryRow | null = null;
  search = '';
  activeTab = 'All';
  isLoading = false;
  errorMsg = '';
  currentPage = 1;
  pageSize = 10;
  totalResults = 0;
  deleteTargetId = '';
  showDeleteModal = false;
  showBulkDeleteModal = false;
  showDeleteAllModal = false;
  showViewModal = false;

  columns: Column<CategoryRow>[] = [
    { field: 'name', header: 'Category', type: 'tree' },
    { field: 'description', header: 'Description' },
    { field: 'count', header: 'Count' },
    { field: 'status', header: 'Status', type: 'status', classMap: { Active: 'published', Inactive: 'draft' } }
  ];

  actions: Action[] = [
    { action: 'add-child', iconClass: 'bi bi-plus-lg', label: 'Add Child' },
    { action: 'edit', iconClass: 'bi bi-pencil' },
    { action: 'delete', iconClass: 'bi bi-trash', danger: true }
  ];

  tabs: Tab[] = [
    { label: 'All', value: 'All', count: 0 },
    { label: 'Active', value: 'Active', count: 0 },
    { label: 'Inactive', value: 'Inactive', count: 0 }
  ];

  viewFields: ViewField[] = [
    { label: 'Category', key: 'name' },
    { label: 'Description', key: 'description' },
    { label: 'Slug', key: 'slug' },
    { label: 'Status', key: 'status', type: 'status' },
    { label: 'Created', key: 'createdAt' }
  ];

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.isLoading = true;
    this.errorMsg = '';

    this.categoryService.getCategoriesWithFilters({
      page: this.currentPage,
      limit: this.pageSize,
      search: this.search,
      status: this.activeTab === 'All' ? '' : this.activeTab,
      module: 'post'
    }).subscribe({
      next: (res: any) => {
        const data = res.categories || [];

        this.categories = [];
        this.buildHierarchy(data);
        this.updateTabs();

        this.filteredCategories = [...this.categories];
        this.updateDisplayedCategories();

        this.totalResults = res.total ?? this.filteredCategories.length;
        this.isLoading = false;
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to load categories';
        this.isLoading = false;
      }
    });
  }

  private buildHierarchy(data: any[], parent: string | null = null, level = 0): void {

    const children = data.filter(item => {
      const parentId = item.parent?._id || item.parent || null;
      return parentId === parent;
    });

    children.forEach(category => {

      this.categories.push({
        id: category._id,
        name: category.name,
        description: category.description ?? '-',
        slug: category.slug,
        parent: category.parent?._id || category.parent,
        parentName: category.parent?.name ?? '',
        level,
        status: category.status ?? 'Active',
        createdAt: new Date(category.createdAt).toLocaleDateString(),
        count: category.postCount ?? 0,
        childrenCount: data.filter(x => {
          const pid = x.parent?._id || x.parent;
          return pid === category.id;
        }).length,
        hasChildren: data.some(x => {
          const pid = x.parent?._id || x.parent;
          return pid === category._id;
        }),
        expanded: true,
        visible: true,
        treePath: [],
      });

      this.buildHierarchy(data, category._id, level + 1);
    });
  }

  toggleTree(row: CategoryRow): void {

    row.expanded = !row.expanded;
    const start = this.categories.indexOf(row);

    for (let i = start + 1; i < this.categories.length; i++) {
      const current = this.categories[i];

      if (current.level <= row.level) {
        break;
      }

      if (!row.expanded) {
        current.visible = false;
      } else {
        if (current.level === row.level + 1) {
          current.visible = true;
        }
      }
    }

    this.updateDisplayedCategories();
  }

  getAddChildLabel(row: CategoryRow): string {
    if (row.level === 0) {
      return 'Add Subcategory';
    }

    if (row.level === 1) {
      return 'Add Sub-subcategory';
    }

    return '';
  }

  canAddChild(row: CategoryRow): boolean {
    return row.level < 2;
  }

  isParent(row: CategoryRow): boolean {
    return row.level === 0;
  }

  isSubCategory(row: CategoryRow): boolean {
    return row.level === 1;
  }

  isSubSubCatgeoryw(row: CategoryRow): boolean {
    return row.level === 2;
  }

  updateTabs(): void {
    this.tabs[0].count = this.categories.length;
    this.tabs[1].count = this.categories.filter(c => c.status === 'Active').length;
    this.tabs[2].count = this.categories.filter(c => c.status === 'Inactive').length;
  }

  onSearch(value: string): void {
    this.search = value.trim().toLowerCase();
    this.applyFilters();
  }

  handleTabChange(tab: string): void {
    this.activeTab = tab;
    this.currentPage = 1;
    this.applyFilters();
  }

  applyFilters(): void {

    let data = [...this.categories];

    if (this.activeTab !== 'All') {
      data = data.filter(
        c => c.status === this.activeTab
      );
    }

    if (this.search.trim()) {

      const keyword = this.search.toLowerCase();

      data = data.filter(c =>
        c.name.toLowerCase().includes(keyword) ||
        c.description.toLowerCase().includes(keyword) ||
        c.slug.toLowerCase().includes(keyword)
      );

    }

    this.filteredCategories = data;
    this.updateDisplayedCategories();
    this.totalResults = data.length;
  }
  handlePageChange(page: number) {
    this.currentPage = page;
    this.updateDisplayedCategories();
  }

  handleSelectionChange(rows: CategoryRow[]): void {
    this.selectedRows = rows;
    this.selectedIds = rows.map(row => row.id);
  }

  exportCategories(): void {

    const rows = [
      ['Category', 'Description', 'Status', 'Created']
    ];

    this.filteredCategories.forEach(item => {
      rows.push([
        item.name,
        item.description,
        item.status,
        item.createdAt
      ]);
    });

    const csv = rows
      .map(row => row.join(','))
      .join('\n');

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8;'
    });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');

    a.href = url;
    a.download = 'podcast-categories.csv';

    a.click();

    window.URL.revokeObjectURL(url);
  }

  get pagination(): PaginationConfig {

    const totalPages = Math.ceil(this.totalResults / this.pageSize);

    let start = Math.max(1, this.currentPage - 1);
    let end = Math.min(totalPages, start + 2);

    if (end - start < 2) {
      start = Math.max(1, end - 2);
    }

    const pages: number[] = [];

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return {
      showing: this.displayedCategories.length,
      total: this.totalResults,
      pages,
      current: this.currentPage
    };
  }

  handleAction(event: ActionEvent<CategoryRow>): void {
    switch (event.action) {
      case 'view':
        this.viewCategory(event.row);
        break;

      case 'edit':
        this.editCategory(event.row);
        break;

      case 'add-child':
        this.addChild(event.row);
        break;

      case 'delete':
        this.deleteCategory(event.row);
        break;
    }
  }

  viewCategory(category: CategoryRow): void {
    this.selectedCategory = category;
    this.showViewModal = true;
  }

  editCategory(category: CategoryRow): void {

    switch (category.level) {

      case 0:
        this.router.navigate(
          ['/podcast/category/add-new-category'],
          {
            queryParams: {
              id: category.id,
              mode: 'edit'
            }
          }
        );
        break;

      case 1:
        this.router.navigate(
          ['/podcast/category/add-subcategory'],
          {
            queryParams: {
              id: category.id,
              mode: 'edit'
            }
          }
        );
        break;

      default:
        this.router.navigate(
          ['/podcast/category/add-sub-subcategory'],
          {
            queryParams: {
              id: category.id,
              mode: 'edit'
            }
          }
        );
        break;
    }
  }

  addChild(category: CategoryRow): void {

    if (category.level === 0) {

      this.router.navigate(
        ['/podcast/category/add-subcategory'],
        {
          queryParams: {
            parent: category.id
          }
        }
      );

      return;
    }

    this.router.navigate(
      ['/podcast/category/add-sub-subcategory'],
      {
        queryParams: {
          parent: category.id
        }
      }
    );
  }

  deleteCategory(category: CategoryRow): void {
    this.deleteTargetId = category.id;
    this.showDeleteModal = true;
  }

  toggleStatus(category: CategoryRow): void {

    const status =
      category.status === 'Active'
        ? 'Inactive'
        : 'Active';

    this.categoryService
      .update(category.id, { status })
      .subscribe({

        next: () => {
          category.status = status;
          this.filteredCategories = [...this.filteredCategories];
        },

        error: (err: any) => {
          this.errorMsg =
            err.error?.message ||
            'Failed to update status';
        }

      });
  }

  openAddCategory(): void {
    this.router.navigate(['/podcast-category/add-new-category']);
  }

  openBulkDeleteModal(): void {

    if (!this.selectedIds.length) {
      return;
    }

    this.showBulkDeleteModal = true;
  }

  closeViewModal(): void {
    this.showViewModal = false;
    this.selectedCategory = null;
  }

  openDeleteAllModal(): void {
    if (!this.categories.length) {
      return;
    }

    this.showDeleteAllModal = true;
  }

  cancelDelete(): void {
    this.showDeleteModal = false;
    this.deleteTargetId = '';
  }

  confirmDelete(): void {

    if (!this.deleteTargetId) {
      return;
    }

    this.categoryService.delete(this.deleteTargetId).subscribe({

      next: () => {
        this.showDeleteModal = false;
        this.deleteTargetId = '';
        this.load();
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Delete failed';
        this.showDeleteModal = false;
      }
    });
  }

  cancelBulkDelete(): void {
    this.showBulkDeleteModal = false;
  }

  confirmBulkDelete(): void {

    if (!this.selectedIds.length) {
      return;
    }

    this.categoryService.bulkDelete(this.selectedIds).subscribe({

      next: () => {
        this.showBulkDeleteModal = false;
        this.selectedIds = [];
        this.selectedRows = [];
        this.load();
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Bulk delete failed';
        this.showBulkDeleteModal = false;
      }
    });
  }

  cancelDeleteAll(): void {
    this.showDeleteAllModal = false;
  }

  confirmDeleteAll(): void {
    const ids = this.categories.map(item => item.id);
    if (!ids.length) {
      return;
    }

    this.categoryService.bulkDelete(ids).subscribe({
      next: () => {
        this.showDeleteAllModal = false;
        this.load();
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Delete all failed';
        this.showDeleteAllModal = false;
      }
    });
  }

  updateDisplayedCategories(): void {
    const visibleRows = this.filteredCategories.filter(x => x.visible);
    const start = (this.currentPage - 1) * this.pageSize;
    this.displayedCategories = visibleRows.slice(start, start + this.pageSize);
  }

  refresh(): void {
    this.currentPage = 1;
    this.load();
  }

  get activeCount(): number {
    return this.categories.filter(item => item.status === 'Active').length;
  }

  get inactiveCount(): number {
    return this.categories.filter(item => item.status === 'Inactive').length;
  }

  get totalCount(): number {
    return this.categories.length;
  }

  trackById(index: number, row: CategoryRow): string {
    return row.id;
  }
}
