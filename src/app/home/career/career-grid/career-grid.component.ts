import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CareerService } from '../../../apiservice/career.service';
import { ApplicationService } from '../../../apiservice/application.service';
import { DataPageComponent, Tab, PaginationConfig } from '../../../shared/data-page/data-page.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { ApplicationComponent } from '../application/application.component';

export interface CareerGridData {
  _id: string;
  title: string;
  jobType: string;
  workLocationType: string;
  city: string;
  state: string;
  experienceLevel: string;
  minCTC: number;
  maxCTC: number;
  openings: number;
  hideSalary: boolean;
  status: 'Open' | 'Closed' | 'Scheduled';
  publishDate: string;
  expiryDate: string;
  applicantsCount?: number;
}

@Component({
  selector: 'app-career-grid',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    DataPageComponent,
    ConfirmModalComponent,
    ApplicationComponent
  ],
  templateUrl: './career-grid.component.html',
  styleUrl: './career-grid.component.scss'
})

export class CareerGridComponent implements OnInit {

  careers: CareerGridData[] = [];
  filteredCareers: CareerGridData[] = [];
  isLoading = false;
  errorMsg = '';
  activeTab = 'all';
  currentPage = 1;
  pagesize = 9;
  totalResults = 0;
  selectedCareerId = '';
  selectedIds: string[] = [];
  showApplicationsModal = false;
  showDeleteModal = false;
  showBulkDeleteModal = false;
  deleteTargetId = '';

  tabs: Tab[] = [
    {
      label: 'All Careers',
      value: 'all',
      count: 0
    },
    {
      label: 'Open',
      value: 'Open',
      count: 0
    },
    {
      label: 'Closed',
      value: 'Closed',
      count: 0
    },
    {
      label: 'Scheduled',
      value: 'Scheduled',
      count: 0
    }
  ];

  constructor(
    private service: CareerService,
    private applicationservice: ApplicationService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.load();
  }

  load(): void {

    this.isLoading = true;

    this.service.getAll().subscribe({

      next: (res: any) => {

        const data = res.careers || res;

        this.careers = data.map((career: any) => ({
          _id: career._id,
          title: career.title,
          jobType: career.jobType,
          workLocationType: career.workLocationType,
          city: career.city,
          state: career.state,
          experienceLevel: career.experienceLevel,
          minCTC: career.minCTC,
          maxCTC: career.maxCTC,
          openings: career.openings,
          hideSalary: career.hideSalary,
          status: career.status,
          publishDate: career.publishDate,
          expiryDate: career.expiryDate,
          applicantsCount: 0
        }));

        this.totalResults = this.careers.length;
        this.updateTabs();
        this.setTab(this.activeTab);
        this.loadApplicationsCount();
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

  loadApplicationsCount(): void {

    this.careers.forEach((career) => {

      this.applicationservice
        .getCount(career._id)
        .subscribe({

          next: (res: any) => {

            career.applicantsCount = res.count || 0;
          },

          error: () => {

            career.applicantsCount = 0;
          }
        });
    });
  }

  updateTabs(): void {

    this.tabs[0].count = this.careers.length;

    this.tabs[1].count =
      this.careers.filter(
        c => c.status === 'Open'
      ).length;

    this.tabs[2].count =
      this.careers.filter(
        c => c.status === 'Closed'
      ).length;

    this.tabs[3].count =
      this.careers.filter(
        c => c.status === 'Scheduled'
      ).length;
  }

  setTab(tab: string): void {
    this.activeTab = tab;

    if (tab === 'all') {
      this.filteredCareers = [...this.careers];
      return;
    }

    this.filteredCareers =
      this.careers.filter(
        career => career.status === tab
      );
  }

  handleTabChange(tab: string): void {
    this.currentPage = 1;
    this.setTab(tab);
  }

  handlePageChange(page: number): void {
    this.currentPage = page;
  }

  viewApplications(id: string): void {
    this.selectedCareerId = id;
    this.showApplicationsModal = true;
  }

  edit(id: string): void {
    this.router.navigate(['/career/edit', id]);
  }

  openDeleteModal(id: string): void {
    this.deleteTargetId = id;
    this.showDeleteModal = true;
  }


  openBulkDeleteModal(): void {
    if (!this.selectedIds.length)
      return;
    this.showBulkDeleteModal = true;
  }


  cancelDelete(): void {
    this.deleteTargetId = '';
    this.showDeleteModal = false;
  }

  confirmDelete(): void {

    if (!this.deleteTargetId)
      return;

    this.service.delete(
      this.deleteTargetId
    ).subscribe({

      next: () => {
        this.showDeleteModal = false;
        this.deleteTargetId = '';
        this.load();
      },

      error: (err: any) => {

        this.errorMsg =
          err.error?.message ||
          'Delete failed';

        this.showDeleteModal = false;
      }
    });
  }

  get pagination(): PaginationConfig {

    const totalPages =
      Math.ceil(this.totalResults / this.pagesize);

    const pages =
      Array.from(
        { length: totalPages },
        (_, i) => i + 1
      );

    return {
      showing: this.filteredCareers.length,
      total: this.totalResults,
      pages,
      current: this.currentPage
    };
  }
}