import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { DataTableComponent, Column, Action, ActionEvent, HasId } from '../../../shared/data-table/data-table.component';
import { DataPageComponent, Tab, PaginationConfig } from '../../../shared/data-page/data-page.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { ViewModalComponent, ViewField } from '../../../shared/view-modal/view-modal.component';
import { PodcastService } from '../../../apiservice/podcast.service';

export interface Podcast extends HasId {
  id: string;
  thumbnail: string;
  title: string;
  author: string;
  category: string;
  tags: string;
  url: string;
  status: string;
  date: string;
  tabCategory: string;
}

@Component({
  selector: 'app-podcast',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    DataPageComponent,
    DataTableComponent,
    ConfirmModalComponent,
    ViewModalComponent
  ],
  templateUrl: './podcast.component.html',
  styleUrl: './podcast.component.scss'
})
export class PodcastComponent implements OnInit {

  podcasts: Podcast[] = [];
  filteredPodcasts: Podcast[] = [];
  selectedRows: Podcast[] = [];
  selectedIds: string[] = [];
  isLoading = false;
  errorMsg = '';
  activeTab = 'all';
  currentPage = 1;
  pageSize = 10;
  totalResults = 0;
  deleteTargetId = '';
  selectedPodcast: Podcast | null = null;
  showDeleteModal = false;
  showBulkDeleteModal = false;
  showDeleteAllModal = false;
  showViewModal = false;

  tabs: Tab[] = [
    { label: 'All', value: 'all', count: 0 },
    { label: 'Published', value: 'Published', count: 0 },
    { label: 'Draft', value: 'Draft', count: 0 },
    { label: 'Scheduled', value: 'Scheduled', count: 0 }
  ];

  columns: Column<Podcast>[] = [
    { field: 'title', header: 'Title', type: 'avatar', avatarField: 'thumbnail' },
    { field: 'author', header: 'Author' },
    { field: 'category', header: 'Category' },
    { field: 'tags', header: 'Tags' },
    { field: 'url', header: 'Video URL' },
    { field: 'status', header: 'Status', type: 'status', classMap: { Published: 'published', Draft: 'draft', Scheduled: 'scheduled' } },
    { field: 'date', header: 'Created' }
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
    { label: 'Tags', key: 'tags' },
    { label: 'Video URL', key: 'url' },
    { label: 'Status', key: 'status', type: 'status' },
    { label: 'Created', key: 'date' },
    { label: 'Thumbnail', key: 'thumbnail', type: 'image' }
  ];

  // editingPodcast: Podcast | null = null;
  // viewingPodcast: Podcast | null = null;
  // deletingId: string | null = null;
  // isDeleting = false;

  constructor(
    private podcastService: PodcastService,
    private router: Router
  ) { }

  ngOnInit(): void { this.loadPodcasts(); }

  loadPodcasts(): void {
    this.isLoading = true;
    this.errorMsg = '';
    this.podcastService.getAll().subscribe({

      next: (res: any) => {
        const data = res.podcasts || res.data || res || [];
        this.podcasts = data.map((item: any) => ({
          id: item._id,
          title: item.title || '-',
          author: item.author?.name || item.author || 'Unknown',
          category: item.category?.name || item.category || '-',
          tags: Array.isArray(item.tags) ? item.tags.join(', ') : (item.tags || '-'),
          url: item.videoUrl || item.url || '-',
          thumbnail: item.thumbnail || item.featureImage || 'assets/images/placeholder.png',
          status: item.status || 'Draft',
          date: new Date(item.createdAt).toLocaleDateString(),
          tabCategory: item.status || 'Draft'
        }));

        this.totalResults = this.podcasts.length;
        this.updateTabCounts();
        this.filterPodcasts();
        this.isLoading = false;
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to load podcasts';
        this.isLoading = false;
      }
    });
  }

  updateTabCounts(): void {
    this.tabs[0].count = this.podcasts.length;
    this.tabs[1].count = this.podcasts.filter(podcast => podcast.status === 'Published').length;
    this.tabs[2].count = this.podcasts.filter(podcast => podcast.status === 'Draft').length;
    this.tabs[3].count = this.podcasts.filter(podcast => podcast.status === 'Scheduled').length;
  }

  filterPodcasts(): void {
    if (this.activeTab === 'all') {
      this.filteredPodcasts = [...this.podcasts];
      return;
    }

    this.filteredPodcasts = this.podcasts.filter(podcast => podcast.status === this.activeTab);
  }

  handleTabChange(tab: string): void {
    this.activeTab = tab;
    this.currentPage = 1;
    this.filterPodcasts();
  }

  handlePageChange(page: number): void {
    this.currentPage = page;
  }

  handleSelectionChange(rows: Podcast[]): void {
    this.selectedRows = rows;
    this.selectedIds = rows.map(row => row.id);
  }

  handleAction(event: ActionEvent<Podcast>): void {

    switch (event.action) {
      case 'view': this.viewPodcast(event.row);
        break;

      case 'edit':
        this.editPodcast(event.row);
        break;

      case 'delete':
        this.deletePodcast(event.row);
        break;

    }
  }

  viewPodcast(podcast: Podcast): void {
    this.selectedPodcast = podcast;
    this.showViewModal = true;
  }

  editPodcast(podcast: Podcast): void {
    this.router.navigate(['/add-podcast', podcast.id]);
  }

  deletePodcast(podcast: Podcast): void {
    this.selectedPodcast = podcast;
    this.deleteTargetId = podcast.id;
    this.showDeleteModal = true;
  }

  cancelDelete(): void {
    this.deleteTargetId = '';
    this.showDeleteModal = false;
  }

  confirmDelete(): void {
    if (!this.deleteTargetId) {
      return;
    }

    this.podcastService.delete(this.deleteTargetId).subscribe({
      next: () => {
        this.showDeleteModal = false;
        this.loadPodcasts();
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Delete failed';
        this.showDeleteModal = false;
      }
    });
  }

  openBulkDeleteModal(): void {
    if (!this.selectedIds.length) {
      return;
    }
    this.showBulkDeleteModal = true;
  }

  cancelBulkDelete(): void {
    this.showBulkDeleteModal = false;
  }

  confirmBulkDelete(): void {
    this.podcastService.bulkDelete(this.selectedIds).subscribe({
      next: () => {
        this.showBulkDeleteModal = false;
        this.loadPodcasts();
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
    if (!this.selectedIds.length) {
      return;
    }

    this.podcastService.bulkDelete(this.selectedIds).subscribe({
      next: () => {
        this.showDeleteAllModal = false;
        this.loadPodcasts();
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
      showing: this.filteredPodcasts.length,
      total: this.totalResults,
      pages,
      current: this.currentPage
    };
  }
}
