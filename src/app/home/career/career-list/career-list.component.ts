import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CareerService } from '../../../apiservice/career.service';
import { ApplicationService } from '../../../apiservice/application.service';
import { ApplicationComponent } from '../application/application.component';
import { DataTableComponent, Column, Action, ActionEvent, HasId } from '../../../shared/data-table/data-table.component';
import { DataPageComponent, Tab, PaginationConfig } from '../../../shared/data-page/data-page.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { ViewModalComponent, ViewField } from '../../../shared/view-modal/view-modal.component';
import { HomeRoutingModule } from '../../home-routing.module';

export interface Career extends HasId {
  id: string;
  title: string;
  jobtype: string;
  location: string;
  experience: string;
  salary: string;
  openings: number;
  applicantsCount: number;
  status: string;
}

@Component({
  selector: 'app-career-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    DataPageComponent,
    DataTableComponent,
    ViewModalComponent,
    ConfirmModalComponent,
    HomeRoutingModule,
    ApplicationComponent
  ],

  templateUrl: './career-list.component.html',
  styleUrl: './career-list.component.scss'
})

export class CareerListComponent implements OnInit {

  careers: Career[] = [];
  filteredCareers: Career[] = [];
  isLoading = false;
  errorMsg = '';
  activeTab = 'all';
  currentPage = 1;
  pageSize = 10;
  totalResults = 0;
  deleteTargetId = '';
  selectedIds: string[] = [];
  selectedRows: Career[] = [];
  showDeleteModal = false;
  showBulkDeleteModal = false;
  showDeleteAllModal = false;
  showViewModal = false;
  selectedCareer: Career | null = null;
  selectedCareerId: string = '';
  showApplicationsModal = false;

  tabs: Tab[] = [
    { label: 'All Careers', value: 'all', count: 0 },
    { label: 'Open', value: 'Open', count: 0 },
    { label: 'Closed', value: 'Closed', count: 0 },
    { label: 'Scheduled', value: 'Scheduled', count: 0 }
  ];

  columns: Column<Career>[] = [
    { field: 'title', header: 'Title' },
    { field: 'jobtype', header: 'Job Type' },
    { field: 'location', header: 'Location' },
    { field: 'experience', header: 'Experience' },
    { field: 'salary', header: 'Salary' },
    { field: 'openings', header: 'Openings' },
    { field: 'applicantsCount', header: 'Applications', type: 'applications' },
    { field: 'status', header: 'Status', type: 'status', classMap: { Open: 'open', Closed: 'closed', Scheduled: 'scheduled' } }
  ];

  actions: Action[] = [
    { iconClass: 'bi bi-eye', action: 'view', label: 'View' },
    { iconClass: 'bi bi-pencil-square', action: 'edit', label: 'Edit' },
    { iconClass: 'bi bi-trash', action: 'delete', label: 'Delete', danger: true }
  ];

  viewFields: ViewField[] = [
    { label: 'Title', key: 'title' },
    { label: 'Job Type', key: 'jobtype' },
    { label: 'Location', key: 'location' },
    { label: 'Experience', key: 'experience' },
    { label: 'Salary', key: 'salary' },
    { label: 'Openings', key: 'openings' },
    { label: 'Applications', key: 'applications' },
    { label: 'Status', key: 'status', type: 'status' }
  ];

  constructor(
    private service: CareerService,
    private router: Router,
    private applicationservice: ApplicationService
  ) { }

  ngOnInit() { this.load(); }


  load(): void {
    this.isLoading = true;
    this.service.getAll().subscribe({

      next: (res: any) => {
        const careers = res.careers || res;

        this.careers = (res.careers || res).map((career: any) => ({

          id: career._id,
          title: career.title,
          jobtype: career.jobType,
          location: `${career.city}, ${career.state}`,
          experience: career.experienceLevel,
          salary: career.hideSalary
            ? 'Hidden'
            : `${career.minCTC}k - ${career.maxCTC}k`,
          openings: career.openings,
          applicantsCount: 0,
          status: career.status
        }));
      
        this.careers.forEach((career: Career) => {
          this.applicationservice.getCount(career.id).subscribe({
            next: (countRes: any) => {
              career.applicantsCount = countRes.count || 0;
            },
            error: () => {
              career.applicantsCount = 0;
            }
          });
        });

        this.totalResults = this.careers.length;
        this.updateTabs();
        this.applyTabFilter();
        this.isLoading = false;
      },

      error: (err: any) => {

        this.errorMsg =
          err.error?.message ||
          'Failed to load careers';
        this.isLoading = false;
      }
    });
  }

  updateTabs(): void {
    this.tabs[0].count = this.careers.length;
    this.tabs[1].count = this.careers.filter(career => career.status === 'Open').length;
    this.tabs[2].count = this.careers.filter(career => career.status === 'Closed').length;
    this.tabs[3].count = this.careers.filter(career => career.status === 'Scheduled').length;
  }

  applyTabFilter(): void {
    if (this.activeTab === 'all') {
      this.filteredCareers = [...this.careers];
      return;
    }

    this.filteredCareers = this.careers.filter(career => career.status === this.activeTab);
  }

  handleTabChange(tab: string): void {
    this.activeTab = tab;
    this.currentPage = 1;
    this.applyTabFilter();
  }

  handlePageChange(page: number): void {
    this.currentPage = page;
  }

  handleSelectionChange(rows: Career[]): void {
    this.selectedIds = rows.map(row => row.id);
  }

  handleAction(event: ActionEvent<Career>): void {
    if (event.action === 'view') {
      this.selectedCareer = event.row;
      this.showViewModal = true;
    }

    if (event.action === 'edit') {
      this.router.navigate(['/career/edit', event.row.id]);
    }

    if (event.action === 'delete') {
      this.openDeleteModal(event.row.id);
    }
  }

  handleCellClick(event: any): void {
    if(event.column === 'applicantsCount') {
      this.viewApplications(event.row.id);
    }
  }

  viewApplications(id: string): void {
    this.selectedCareerId = id;
    this.showApplicationsModal = true;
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
    this.service.delete(this.deleteTargetId).subscribe(() => {
      this.load();
      this.showDeleteModal = false;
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
    this.service.bulkDelete(this.selectedIds).subscribe(() => {
      this.load();
      this.selectedIds = [];
      this.showBulkDeleteModal = false;
    });
  }

  openDeleteAllModal(): void {
    this.showDeleteAllModal = true;
  }

  calcelDeleteAll(): void {
    this.showDeleteModal = false;
  }

  confirmDeleteAll(): void {
    this.service.deleteAll().subscribe(() => {
      this.load();
      this.showDeleteAllModal = false;
    });
  }

  get pagination(): PaginationConfig {

    const totalPages = Math.ceil(this.totalResults / this.pageSize);

    return {
      showing: this.filteredCareers.length,
      total: this.totalResults,
      pages: Array.from({ length: totalPages }, (_, i) => i + 1),
      current: this.currentPage
    };
  }
}