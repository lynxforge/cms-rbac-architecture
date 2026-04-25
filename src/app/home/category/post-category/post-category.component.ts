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
  expandedIds: Set<string> = new Set<string>();
  activeTab: string = 'All';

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

  setTab(tab: string) {
    this.activeTab = tab;
  }

  toggleExpand(item: any) {
    if (this.expandedIds.has(item._id)) {
      this.expandedIds.delete(item._id);
    } else {
      this.expandedIds.add(item._id);
    }
  }

  isExpanded(item: any): boolean {
    return this.expandedIds.has(item._id);
  }

  private getParentId(item: any): string | null {
    const p = item.parentId || item.parent;
    if (!p) return null;
    return typeof p === 'string' ? p : (p._id || p.id || null);
  }

  isVisible(item: any): boolean {
    // 1. Status Filter (Only if not in 'All' tab)
    if (this.activeTab === 'Active' && item.status !== 'Active') return false;
    if (this.activeTab === 'Inactive' && item.status !== 'Inactive') return false;

    // 2. Hierarchy Filter (Apply globally for consistent 'click effect')
    if (item.level === 1) return true;
    
    const parentId = this.getParentId(item);
    if (!parentId) return false;

    const parent = this.categories.find(c => c._id === parentId);
    if (!parent) return false;

    // A child is visible only if its direct parent is expanded.
    // Note: We recursively check the parent's hierarchical visibility 
    // BUT we ignore the parent's status filter to allow matching children of non-matching parents.
    return this.isExpanded(parent) && this.isHierarchicallyVisible(parent);
  }

  // Helper to check if item is visible in the tree (ignoring status tabs)
  private isHierarchicallyVisible(item: any): boolean {
    if (item.level === 1) return true;
    const parentId = this.getParentId(item);
    if (!parentId) return false;
    const parent = this.categories.find(c => c._id === parentId);
    if (!parent) return false;
    return this.isExpanded(parent) && this.isHierarchicallyVisible(parent);
  }

  toggleStatus(item: any) {
    const newStatus = item.status === 'Active' ? 'Inactive' : 'Active';
    
    // Optimistic update
    const oldStatus = item.status;
    item.status = newStatus;

    this.categoryService.update(item._id, { status: newStatus }).subscribe({
      error: () => {
        // Revert on error
        item.status = oldStatus;
        alert('Failed to update status');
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

  get totalCount(): number {
    return this.categories.length;
  }

  get activeCount(): number {
    return this.categories.filter(c => c.status === 'Active').length;
  }

  get inactiveCount(): number {
    return this.categories.filter(c => c.status === 'Inactive').length;
  }
}