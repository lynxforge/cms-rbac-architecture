import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { DataTableComponent, Column, Action, ActionEvent } from '../../../shared/data-table/data-table.component';
import { DataPageComponent, Tab, PaginationConfig } from '../../../shared/data-page/data-page.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { ViewModalComponent, ViewField } from '../../../shared/view-modal/view-modal.component';
import { HomeRoutingModule } from '../../home-routing.module';
import { Router, RouterLink } from '@angular/router';
import { FaqsService } from '../../../apiservice/faqs.service';
// import { faqsService } from '../../../apiservice/faqs.service';

export interface FAQs {
  id: string;
  question: string;
  answer: string;
  page: string;
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-faqs',
  standalone: true,
  imports: [CommonModule, RouterLink, DataPageComponent, DataTableComponent, ConfirmModalComponent, ViewModalComponent],
  templateUrl: './faqs.component.html',
  styleUrl: './faqs.component.scss'
})

export class FaqsComponent implements OnInit {

  faqs: FAQs[] = [];
  filteredFaqs: FAQs[] = [];
  isLoading = false;
  errorMsg = '';
  activeTab = 'all';
  currentPage = 1;
  pageSize = 10;
  totalResults = 0;
  deleteTargetId = '';
  selectedIds: string[] = [];
  selectedRows: FAQs[] = [];
  showDeleteModal = false;
  showBulkDeleteModal = false;
  showDeleteAllModal = false;
  selectedFaqs: FAQs | null = null;
  showViewModal = false;


  columns: Column<FAQs>[] = [
    { field: 'question', header: 'Questions' },
    { field: 'answer', header: 'Answers' },
    { field: 'page', header: 'Page' },
    { field: 'status', header: 'Status', type: 'status', classMap: { Active: 'active', Inactive: 'inactive' } },
  ];

  actions: Action[] = [
    { iconClass: 'bi bi-eye', action: 'view', label: 'View' },
    { iconClass: 'bi bi-pencil', action: 'edit', label: 'Edit' },
    { iconClass: 'bi bi-trash', action: 'delete', label: 'Delete', danger: true }
  ];

  viewFields: ViewField[] = [
    { label: 'Question', key: 'question' },
    { label: 'Answer', key: 'answer' },
    { label: 'Page', key: 'page' },
    { label: 'Status', key: 'status', type: 'status' },
  ];

  constructor(private FAQs: FaqsService, private router: Router) { }


  ngOnInit() { this.fetchFAQs(); }

  fetchFAQs(): void {

    this.isLoading = true;

    this.FAQs.getAll().subscribe({

      next: (res: any) => {

        const data = res.faqs || res;

        this.faqs = data.map((faq: any) => ({

          id: faq._id,
          question: faq.question,
          answer: faq.answer,
          page: faq.page || 'General',
          status: faq.status || 'Active'
        }));

        this.filteredFaqs = [...this.faqs];
        this.totalResults = this.faqs.length;
        this.isLoading = false;
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to load FAQs';
        this.isLoading = false;
      }
    });
  }

  handleSelectionChange(rows: FAQs[]): void {
    this.selectedRows = rows;
    this.selectedIds = rows.map(row => row.id);
  }

  handleAction(event: ActionEvent<FAQs>): void {
    switch (event.action) {

      case 'view':
        this.viewFaq(event.row);
        break;

      case 'edit':
        this.editFaq(event.row);
        break;

      case 'delete':
        this.deleteFaq(event.row);
        break;
    }
  }

  handlePageChange(page: number): void {
    this.currentPage = page;
  }

  viewFaq(item: FAQs): void {
    this.selectedFaqs = item;
    this.showViewModal = true;
  }

  editFaq(item: FAQs): void {
    this.router.navigate(['/faqs/edit', item.id]);
  }

  deleteFaq(item: FAQs): void {
    this.selectedFaqs = item;
    this.deleteTargetId = item.id;
    this.showDeleteModal = true;
  }

  cancelDelete(): void {
    this.deleteTargetId = '';
    this.showDeleteModal = false;
  }

  confirmDelete(): void {

    if (!this.deleteTargetId) return;

    this.FAQs.delete(this.deleteTargetId).subscribe({

      next: () => {
        this.showDeleteModal = false;
        this.fetchFAQs();
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Delete failed';
      }
    });
  }

  cancelBulkDelete(): void {
    this.showBulkDeleteModal = false;
  }

  cancelDeleteAll(): void {
    this.showDeleteAllModal = false;
  }

  confirmBulkDelete(): void {

    this.FAQs.bulkDelete(this.selectedIds).subscribe({

      next: () => {
        this.showBulkDeleteModal = false;
        this.fetchFAQs();
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Bulk delete failed';
      }
    });
  }

  confirmDeleteAll(): void {

    this.FAQs.deleteAll().subscribe({

      next: () => {
        this.showDeleteAllModal = false;
        this.fetchFAQs;
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Delete all failed';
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
      showing: this.filteredFaqs.length,
      total: this.totalResults,
      pages,
      current: this.currentPage
    };
  }
}