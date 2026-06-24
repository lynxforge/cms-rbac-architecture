import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { DataTableComponent, Column, Action, ActionEvent } from '../../../shared/data-table/data-table.component';
import { DataPageComponent, Tab, PaginationConfig } from '../../../shared/data-page/data-page.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { ViewModalComponent, ViewField } from '../../../shared/view-modal/view-modal.component';
import { HomeRoutingModule } from '../../home-routing.module';
import { Router, RouterLink } from '@angular/router';
import { CommentsService } from '../../../apiservice/comments.service';

export interface CommentData {
  id: string;
  name: string;
  email: string;
  comment: string;
  postTitle: string;
  date: string;
  status: 'Pending' | 'Approved';
  avatar: string;
  tabCategory: string;
}

@Component({
  selector: 'app-comments',
  standalone: true,
  imports: [CommonModule, RouterLink, DataPageComponent, DataTableComponent, ConfirmModalComponent, ViewModalComponent],
  templateUrl: './comments.component.html',
  styleUrl: './comments.component.scss'
})

export class CommentsComponent implements OnInit {

  comments: CommentData[] = [];
  filteredComments: CommentData[] = [];
  isLoading = false;
  errorMsg = '';
  activeTab = 'all';
  currentPage = 1;
  pageSize = 10;
  totalResults = 0;
  deleteTargetId = '';
  selectedIds: string[] = [];
  selectedRows: CommentData[] = [];
  showDeleteModal = false;
  showBulkDeleteModal = false;
  showDeleteAllModal = false;
  selectedComments: CommentData | null = null;
  showViewModal = false;

  tabs: Tab[] = [
    { label: 'All Comments', value: 'all', count: 0 },
    { label: 'Pending', value: 'Pending', count: 0 },
    { label: 'Approved', value: 'Approved', count: 0 },
    { label: 'Mine', value: 'mine', count: 0 }
  ]

  columns: Column<CommentData>[] = [
    { field: 'name', header: 'Name', type: 'avatar', avatarField: 'avatar' },
    { field: 'email', header: 'Email ID' },
    { field: 'comment', header: 'Comments' },
    { field: 'postTitle', header: 'Post' },
    { field: 'date', header: 'Date' },
    { field: 'status', header: 'Status', type: 'status', classMap: { Pending: 'pending', Approved: 'approved' } },
  ];

  actions: Action[] = [
    { iconClass: 'bi bi-eye', action: 'view', label: 'View' },
    { iconClass: 'bi bi-trash', action: 'delete', label: 'Delete', danger: true }
  ];

  viewFields: ViewField[] = [
    { label: 'Name', key: 'name' },
    { label: 'Email', key: 'email' },
    { label: 'Comment', key: 'comment' },
    { label: 'Post', key: 'postTitle' },
    { label: 'Status', key: 'status', type: 'status' },
    { label: 'Date', key: 'date' },
    { label: 'Image', key: 'avatar', type: 'image' }
  ];

  constructor(private comment: CommentsService, private router: Router) { }


  ngOnInit() { this.fetchComments(); }

  fetchComments(): void {
    this.isLoading = true;
    this.comment.getAll().subscribe({

      next: (res: any) => {
        const data = res.comments || res;

        this.comments = data.map((c: any) => ({
          id: c._id,
          name: c.user?.name || 'Anonymous',
          email: c.user?.email || 'N/A',
          comment: c.comment,
          postTitle: c.post?.title || 'Unknown Post',
          status: c.status || 'Pending',
          date: new Date(c.createdAt).toLocaleDateString(),
          avatar: c.user?.avatar || 'assets/avatar-placeholder.png',
          tabCategory: c.status || 'Pending'
        }));

        this.updateTabCounts();
        this.filterComments();
        this.totalResults = this.comments.length;

        this.isLoading = false;
      },

      error: (err) => {
        this.errorMsg = err.error?.message || 'Failed to laod comments';
        this.isLoading = false;
      }
    });
  }

  handleAction(event: ActionEvent<CommentData>): void {

    if (event.action === 'view') {
      this.viewComment(event.row);
    }

    if (event.action === 'delete') {
      this.deleteComment(event.row);
    }
  }

  viewComment(item: CommentData): void {
    this.selectedComments = item;
    this.showViewModal = true;
  }

  deleteComment(item: CommentData): void {
    this.selectedComments = item;
    this.deleteTargetId = item.id;
    this.showDeleteModal = true;
  }

  handleSelectionChange(rows: CommentData[]): void {
    this.selectedRows = rows;
    this.selectedIds = rows.map(row => row.id);
  }

  handleStatusToggle(comment: CommentData): void {

    const status: 'Pending' | 'Approved' = comment.status === 'Pending' ? 'Approved' : 'Pending';
    this.comment.updateStatus(comment.id, status).subscribe({
      next: () => {
        comment.status = status as 'Pending' | 'Approved';
        comment.tabCategory = status;

        this.updateTabCounts();
        this.filterComments();
      },
      error: (err: any) => {
        console.error(err);
      }
    });
  }

  handleTabChange(tab: string): void {
    this.activeTab = tab;
    this.currentPage = 1;
    this.filterComments();
  }

  handlePageChange(page: number): void {
    this.currentPage = page;
  }

  updateTabCounts(): void {

    this.tabs[0].count = this.comments.length;

    this.tabs[1].count = this.comments.filter(c => c.status === 'Pending').length;

    this.tabs[2].count = this.comments.filter(c => c.status === 'Approved').length;
  }

  filterComments(): void {

    if (this.activeTab === 'all') {
      this.filteredComments = [...this.comments];
      return;
    }

    this.filteredComments = this.comments.filter(
      comment => comment.tabCategory === this.activeTab
    );
  }

  confirmDelete(): void {

    if (!this.deleteTargetId) {
      return;
    }

    this.comment.delete(this.deleteTargetId).subscribe({

      next: () => {

        this.showDeleteModal = false;
        this.fetchComments();
      },

      error: (err: any) => {

        this.errorMsg = err.error?.message || 'Delete failed';
      }
    });
  }

  cancelDelete(): void {
    this.deleteTargetId = '';
    this.showDeleteModal = false;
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
      showing: this.filteredComments.length,
      total: this.totalResults,
      pages,
      current: this.currentPage
    };
  }

}