import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AnnouncementService } from '../../../apiservice/announcement.service';
import { DataTableComponent, Column, Action, ActionEvent, HasId } from '../../../shared/data-table/data-table.component';
import { DataPageComponent, Tab, PaginationConfig } from '../../../shared/data-page/data-page.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { ViewField, ViewModalComponent } from '../../../shared/view-modal/view-modal.component';
import { HomeRoutingModule } from '../../home-routing.module';

export interface AnnouncementData extends HasId {
  id: string;
  image: string;
  title: string;
  author: string;
  category: string;
  mode: string;
  status: string;
  date: string;
  tabCategory: string;
}

@Component({
  selector: 'app-announcement',
  standalone: true,
  imports: [CommonModule, RouterLink, DataPageComponent, DataTableComponent, ConfirmModalComponent, ViewModalComponent],
  templateUrl: './announcement.component.html',
  styleUrl: './announcement.component.scss'
})

export class AnnouncementComponent implements OnInit {

  announcements: AnnouncementData[] = [];
  filteredAnnouncements: AnnouncementData[] = [];
  isLoading = false;
  errorMsg = '';
  activeTab = 'all';
  currentPage = 1;
  pageSize = 10;
  totalResults = 0;
  deleteTargetId = '';
  selectedIds: string[] = [];
  selectedRows: AnnouncementData[] = [];
  showDeleteModal = false;
  showBulkDeleteModal = false;
  showDeleteAllModal = false;
  selectedAnnouncement: AnnouncementData | null = null;
  showViewModal = false;

  tabs: Tab[] = [
    { label: 'All', value: 'all', count: 0 },
    { label: 'Published', value: 'Published', count: 0 },
    { label: 'Draft', value: 'Draft', count: 0 },
    { label: 'Scheduled', value: 'Scheduled', count: 0 },
  ];

  columns: Column<AnnouncementData>[] = [
    { field: 'title', header: 'Title', type: 'avatar', avatarField: 'image' },
    { field: 'author', header: 'Author' },
    { field: 'category', header: 'Category' },
    { field: 'mode', header: 'Mode' },
    { field: 'status', header: 'Status', type: 'status', classMap: { Published: 'published', Draft: 'draft', Scheduled: 'scheduled' } },
    { field: 'date', header: 'Date' }
  ];

  actions: Action[] = [
    { iconClass: 'bi bi-eye', action: 'view', label: 'View' },
    { iconClass: 'bi bi-pencil-square', action: 'edit', label: 'Edit' },
    { iconClass: 'bi bi-trash', action: 'delete', label: 'Delete', danger: true }
  ];

  viewFields: ViewField[] = [
    { label: 'Title', key: 'title' },
    { label: 'Author', key: 'author' },
    { label: 'Category', key: 'category' },
    { label: 'Mode', key: 'mode' },
    { label: 'Category', key: 'category' },
    { label: 'Mode', key: 'mode' },
    { label: 'Status', key: 'status', type: 'status' },
    { label: 'Date', key: 'date' },
    { label: 'Image', key: 'image', type: 'image' }
  ];

  constructor(private service: AnnouncementService, private router: Router) { }

  ngOnInit() { this.load(); }

  load(): void {
    this.isLoading = true;
    this.service.getAll().subscribe({

      next: (res: any) => {
        const data = res.announcements || res;
        this.announcements = data.map((item: any) => ({
          id: item._id,
          title: item.title,
          author: item.createdBy?.name || item.createdBy || '—',
          category: item.category?.name || '—',
          mode: item.mode || '-',
          status: item.status || 'Draft',
          date: new Date(item.createdAt).toLocaleDateString(),
          image: item.featureImage || 'assets/placeholder.png',
          tabCategory: item.status || 'Draft'
        }));

        this.totalResults = this.announcements.length;
        this.updateTabCounts();
        this.filterAnnouncements();
        this.isLoading = false;
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to load announcements';
        this.isLoading = false;
      }
    });
  }

  updateTabCounts(): void {

    this.tabs[0].count = this.announcements.length;

    this.tabs[1].count = this.announcements.filter(a => a.status === 'Published').length;

    this.tabs[2].count = this.announcements.filter(a => a.status === 'Draft').length;

    this.tabs[3].count = this.announcements.filter(a => a.status === 'Scheduled').length;
  }

  filterAnnouncements(): void {

    if (this.activeTab === 'all') {

      this.filteredAnnouncements = [...this.announcements];
      return;
    }

    this.filteredAnnouncements =
      this.announcements.filter(a => a.tabCategory === this.activeTab);
  }

  handleTabChange(tab: string): void {
    this.activeTab = tab;
    this.currentPage = 1;
    this.filterAnnouncements();
  }

  handlePageChange(page: number): void {
    this.currentPage = page;
  }

  handleSelectionChange(rows: AnnouncementData[]): void {
    this.selectedIds =
      rows.map(row => row.id);
  }

  handleAction(event: ActionEvent<AnnouncementData>): void {
    if (event.action === 'view') {
      this.viewAnnouncement(event.row);
    }

    if (event.action === 'edit') {
      this.editAnnouncement(event.row);
    }

    if (event.action === 'delete') {
      this.deleteAnnouncement(event.row);
    }
  }

  viewAnnouncement(item: AnnouncementData): void {
    this.selectedAnnouncement = item;
    this.showViewModal = true;
  }

  editAnnouncement(item: AnnouncementData): void {
    this.router.navigate(['/announcement/edit', item.id]);
  }

  deleteAnnouncement(item: AnnouncementData): void {
    this.selectedAnnouncement = item;
    this.deleteTargetId = item.id;
    this.showDeleteModal = true;
  }

  openDeleteModal(id: string): void {
    this.deleteTargetId = id;
    this.showDeleteModal = true;
  }

  cancelDelete(): void {
    this.deleteTargetId = '';
    this.showDeleteModal = false;
  }

  confirmDelete(): void {
    if (!this.deleteTargetId)
      return;

    this.service.delete(this.deleteTargetId).subscribe({

      next: () => {
        this.showDeleteModal = false;
        this.load();
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Delete failed';
        this.showDeleteModal = false;
      }
    });
  }

  openBulkDeleteModal(): void {
    if (!this.selectedIds.length)
      return;

    this.showBulkDeleteModal = true;
  }

  cancelBulkDelete(): void {
    this.showBulkDeleteModal = false;
  }

  confirmBulkDelete(): void {

    this.service.bulkDelete(this.selectedIds).subscribe({
      next: () => {
        this.showBulkDeleteModal = false;
        this.load();
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Bulk delete failed';
        this.showBulkDeleteModal = false;
      }
    });
  }

  openDeleteAllModal(): void {
    this.showDeleteAllModal = true;
  }

  cancelDeleteAll(): void {
    this.showDeleteAllModal = false;
  }

  confirmDeleteAll(): void {
    this.service.deleteAll().subscribe({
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
      showing:
        this.filteredAnnouncements.length,

      total:
        this.totalResults, pages,

      current:
        this.currentPage
    };
  }
}