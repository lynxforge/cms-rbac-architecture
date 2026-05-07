import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { DataTableComponent, Column, Action, ActionEvent } from '../../../shared/data-table/data-table.component';
import { DataPageComponent, Tab, PaginationConfig } from '../../../shared/data-page/data-page.component';
import { FormEntryService } from '../../../apiservice/formentry.service';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { ViewModalComponent, ViewField } from '../../../shared/view-modal/view-modal.component';
import { HomeRoutingModule } from '../../home-routing.module';
import { Router } from '@angular/router';

export interface FormEntry {
  id: string;
  formID: number;
  formTitle: string;
  entriesName: string;
  email: string;
  mobile: string;
  message: string;
  submittedon: string;
}

@Component({
  selector: 'app-job-form-entries',
  standalone: true,
  imports: [CommonModule, ViewModalComponent, DataPageComponent, DataTableComponent, ConfirmModalComponent, HomeRoutingModule],
  templateUrl: './job-form-entries.component.html',
  styleUrl: './job-form-entries.component.scss'
})

export class JobFormEntriesComponent implements OnInit {

  platformId = inject(PLATFORM_ID);

  allFormEntry: FormEntry[] = [];
  selectedIds: string[] = [];

  formOptions: any[] = [];
  selectedFormId = 'all';

  currentPage = 1;
  pageSize = 10;
  totalResults = 0;

  activeTab = 'all';

  showDeleteModal = false;
  showBulkDeleteModal = false;
  showViewModal = false;

  selectedFormEntry: FormEntry | null = null;

  constructor(private formentry: FormEntryService, private router: Router) { }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.fetchForms();
      this.fetchAllEntries();
    }
  }

  columns: Column<FormEntry>[] = [
    { field: 'formID', header: 'Entries ID' },
    { field: 'entriesName', header: 'Entries Name' },
    { field: 'email', header: 'Email ID' },
    { field: 'mobile', header: 'Mobile No' },
    { field: 'message', header: 'Message' },
    { field: 'submittedon', header: 'Submitted On' }
  ];

  actions: Action[] = [
    {
      iconClass: 'bi bi-eye',
      action: 'read',
      label: 'Read form',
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
    { label: 'All Form Entries', value: 'all', count: 0 }
  ];

  viewFields: ViewField[] = [
    { label: 'Form Title', key: 'formTitle' },
    { label: 'Name', key: 'entriesName' },
    { label: 'Email', key: 'email' },
    { label: 'Mobile', key: 'mobile' },
    { label: 'Message', key: 'message' },
    { label: 'Submitted On', key: 'submittedon' }
  ]

  fetchForms() {
    this.formentry.getForms().subscribe(res => {

      this.formOptions = res.forms.map((f: any) => ({
        id: f._id,
        title: f.title
      }));
    });
  }

  fetchAllEntries() {
    this.formentry.getAllEntries().subscribe(res => {

      this.allFormEntry = res.formEntries.map((fe: any) => ({
        id: fe._id,
        formId: fe.form?._id || '',
        formTitle: fe.form?.title || 'Untitled Form',
        entriesName: fe.name || '-',
        email: fe.email || '-',
        mobile: fe.phone || '-',
        message: fe.message || '-',
        submittedon: new Date(fe.createdAt).toLocaleDateString()
      }));

      this.totalResults = this.allFormEntry.length;

      this.tabs = [
        {
          label: 'All Form Entries',
          value: 'all',
          count: this.totalResults
        }
      ];

    });
  }

  fetchEntriesByForm(formId: string) {

    if (formId === 'all') {
      this.fetchAllEntries();
      return;
    }

    this.formentry.getEntriesByFormId(formId).subscribe(res => {

      this.allFormEntry = res.data.map((fe: any) => ({
        id: fe._id,
        formId: fe.form?._id || '',
        formTitle: fe.form?.title || 'Untitled Form',
        entriesName: fe.name || '-',
        email: fe.email || '-',
        mobile: fe.phone || '-',
        message: fe.message || '-',
        submittedon: new Date(fe.createdAt).toLocaleDateString()
      }));

      this.totalResults = this.allFormEntry.length;

    });

  }

  handleFormFilterChange(value: string) {
    this.selectedFormId = value;
    this.fetchEntriesByForm(value);
  }

  get filteredFormEntry() {
    return this.allFormEntry;
  }

  get pagination(): PaginationConfig {
    const totalPages = Math.ceil(this.totalResults / this.pageSize);
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return {
      showing: this.allFormEntry.length,
      total: this.totalResults,
      pages,
      current: this.currentPage
    };
  }

  openViewFromRow(row: FormEntry) {
    this.selectedFormEntry = row;
    this.showViewModal = true;
  }

  handlePageChange(page: number) {
    this.currentPage = page;
  }

  handleAction(event: ActionEvent<FormEntry>) {

    if (event.action === 'read') {
      this.selectedFormEntry = event.row;
      this.showViewModal = true;
    }

    if (event.action === 'delete') {
      this.selectedFormEntry = event.row;
      this.showDeleteModal = true;
    }
  }

  confirmDelete() {
    if (!this.selectedFormEntry) return;

    this.formentry.deleteEntry(String(this.selectedFormEntry.id)).subscribe(() => {
      this.fetchEntriesByForm(this.selectedFormId);
      this.showDeleteModal = false;
      this.selectedFormEntry = null;
    });
  }

  handleSelectionChange(selected: FormEntry[]) {
    this.selectedIds = selected.map(fe => String(fe.id));
  }

  confirmBulkDelete() {
    const requests = this.selectedIds.map(id =>
      this.formentry.deleteEntry(id)
    );
    Promise.all(requests.map(r => r.toPromise())).then(() => {
      this.fetchEntriesByForm(this.selectedFormId);
      this.selectedIds = [];
      this.showBulkDeleteModal = false;
    });
  }
}