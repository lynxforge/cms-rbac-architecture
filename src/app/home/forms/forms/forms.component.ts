import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { DataTableComponent, Column, Action, ActionEvent } from '../../../shared/data-table/data-table.component';
import { DataPageComponent, Tab, PaginationConfig } from '../../../shared/data-page/data-page.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { ViewModalComponent, ViewField } from '../../../shared/view-modal/view-modal.component';
import { HomeRoutingModule } from '../../home-routing.module';
import { Router } from '@angular/router';
import { FormsService } from '../../../apiservice/forms.service';

export interface Form {
  id: string;
  title: string;
  entries: number;
  description: string;
  date: string;
}

@Component({
  selector: 'app-forms',
  templateUrl: './forms.component.html',
  styleUrls: ['./forms.component.scss'],
  standalone: true,
  imports: [CommonModule, DataPageComponent, DataTableComponent, ConfirmModalComponent, ViewModalComponent, HomeRoutingModule]
})

export class FormsComponent implements OnInit {

  platformId = inject(PLATFORM_ID);

  allForms: Form[] = [];
  selectedIds: string[] = [];
  loading = false;
  errorMsg = '';
  currentPage = 1;
  pageSize = 10;
  totalResults = 0;

  activeTab = 'all';
  showDeleteModal = false;
  showBulkDeleteModal = false;
  showViewModal = false;

  selectedForm: Form | null = null;


  constructor(private form: FormsService, private router: Router) { }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.fetchForms();
    }
  }

  columns: Column<Form>[] = [
    {
      field: 'title',
      header: 'Form Title',
    },
    { field: 'entries', header: 'Entries' },
    { field: 'description', header: 'Description' },
    { field: 'date', header: 'Date' }
  ];

  actions: Action[] = [
    {
      iconClass: 'bi bi-code-slash',
      action: 'code',
      label: 'Read code',
      danger: false
    },
    {
      iconClass: 'bi bi-eye',
      action: 'read',
      label: 'Read form',
      danger: false
    },
    {
      iconClass: 'bi bi-pencil-square',
      action: 'edit',
      label: 'Edit form',
      danger: false
    },
    {
      iconClass: 'bi bi-trash',
      action: 'delete',
      label: 'Delete form',
      danger: true
    }
  ];

  tabs: Tab[] = [
    { label: 'All Forms', value: 'all', count: 0 }
  ];

  viewFields: ViewField[] = [
    {
      label: 'Title',
      key: 'title'
    },
    {
      label: 'Slug',
      key: 'slug'
    },
    {
      label: 'URL',
      key: 'url'
    },
    {
      label: 'Description',
      key: 'description'
    },
    {
      label: 'Status',
      key: 'status',
      type: 'status'
    },
    {
      label: 'Feature Image',
      key: 'featureImage',
      type: 'image'
    }
  ];

  fetchForms(): void {
    this.loading = true;

    this.form.getForms({ page: this.currentPage, limit: this.pageSize }).subscribe({
      next: (res) => {
        this.allForms = res.forms.map((f: any) => ({
          id: f._id,
          title: f.title,
          entries: f.entriesCount || 0,
          description: f.description || '-',
          date: new Date(f.createdAt).toLocaleDateString(),
          status: f.status,
          url: f.url,
          slug: f.slug,
          featureImage: f.featureImage
        }));

        this.totalResults = res.total;

        this.tabs = [
          {
            label: 'All Forms',
            value: 'all',
            count: res.total
          }
        ];
        this.loading = false;
      },
      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to load categories';
        this.loading = false;
      }
    });
  }

  get filteredForms() {
    return this.allForms;
  }

  get pagination(): PaginationConfig {
    const totalPages = Math.ceil(this.totalResults / this.pageSize);
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return {
      showing: this.allForms.length,
      total: this.totalResults,
      pages,
      current: this.currentPage
    };
  }

  openViewFromRow(row: Form) {
    this.selectedForm = row;
    this.showViewModal = true;
  }

  handlePageChange(page: number) {
    this.currentPage = page;
    this.fetchForms();
  }

  handleAction(event: ActionEvent<Form>) {

    if (event.action === 'code') {
      this.selectedForm = event.row;
      this.showViewModal = true;
    }

    if (event.action === 'read') {
      this.selectedForm = event.row;
      this.showViewModal = true;
    }

    if (event.action === 'edit') {
      this.router.navigate(['/add-forms/edit', event.row.id]);
    }

    if (event.action === 'delete') {
      this.selectedForm = event.row;
      this.showDeleteModal = true;
    }
  }

  confirmDelete() {
    if (!this.selectedForm) return;

    this.form.deleteForm(String(this.selectedForm.id)).subscribe(() => {
      this.fetchForms();
      this.showDeleteModal = false;
      this.selectedForm = null;
    });
  }

  handleSelectionChange(selected: Form[]) {
    this.selectedIds = selected.map(f => String(f.id));
  }

  openBulkDelete() {
    if (!this.selectedIds.length) return;
    this.showBulkDeleteModal = true;
  }

  confirmBulkDelete() {
    this.form.bulkDelete(this.selectedIds.map(id => String(id))).subscribe(() => {
      this.fetchForms();
      this.selectedIds = [];
      this.showBulkDeleteModal = false;
    });
  }
}
