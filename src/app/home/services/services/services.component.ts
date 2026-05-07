import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { DataTableComponent, Column, Action, ActionEvent } from '../../../shared/data-table/data-table.component';
import { DataPageComponent, Tab, PaginationConfig } from '../../../shared/data-page/data-page.component';
import { ServicesService } from '../../../apiservice/services.service';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { ViewModalComponent, ViewField } from '../../../shared/view-modal/view-modal.component';
import { HomeRoutingModule } from "../../home-routing.module";
import { Router } from '@angular/router';

export interface Service {
  id: string;
  title: string;
  desc: string;
  slug: string;
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, DataPageComponent, DataTableComponent, ConfirmModalComponent, ViewModalComponent, HomeRoutingModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})

export class ServicesComponent implements OnInit {

  platformId = inject(PLATFORM_ID);

  services: Service[] = [];
  selectedIds: string[] = [];

  currentPage = 1;
  pageSize = 10;
  totalResults = 0;

  activeTab = 'all';

  showDeleteModal = false;
  showBulkDeleteModal = false;
  showViewModal = false;

  allServices: Service[] = [];

  selectedService: Service | null = null;

  constructor(private service: ServicesService, private router: Router) { }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.fetchServices();
    }
  }

  columns: Column<Service>[] = [
    {
      field: 'title',
      header: 'Title',
    },
    { field: 'desc', header: 'Short Description' },
    { field: 'slug', header: 'Slug' },
    {
      field: 'status',
      header: 'Status',
      type: 'status',
      classMap: {
        Active: 'active',
        Inactive: 'inactive'
      }
    }
  ];

  actions: Action[] = [
    {
      iconClass: 'bi bi-eye',
      action: 'read',
      label: 'Read service',
      danger: false
    },
    {
      iconClass: 'bi bi-pencil-square',
      action: 'edit',
      label: 'Edit service',
      danger: false
    },
    {
      iconClass: 'bi bi-trash',
      action: 'delete',
      label: 'Delete service',
      danger: true
    }
  ];

  tabs: Tab[] = [
    { label: 'All services', value: 'all', count: 0 },
    { label: 'Active', value: 'active', count: 0 },
    { label: 'Inactive', value: 'inactive', count: 0 }
  ];

  viewFields: ViewField[] = [
    { label: 'Slug', key: 'slug' },
    { label: 'Short Description', key: 'shortDescription' },
    { label: 'Status', key: 'status', type: 'status' }
  ]

  fetchServices() {
    const params: any = {
      page: this.currentPage,
      limit: this.pageSize
    };

    if (this.activeTab !== 'all') {
      params.status = this.activeTab === 'active' ? 'Active' : 'Inactive';
    }

    this.service.getServices(params).subscribe(res => {
      this.services = res.services.map((s: any) => ({
        id: s._id,
        title: s.title,
        desc: s.shortDescription,
        slug: s.slug,
        status: s.status
      }));
      this.totalResults = res.total;
    });

    this.service.getServices({ page: 1, limit: 1000 }).subscribe(res => {
      this.allServices = res.services.map((s: any) => ({
        id: s._id,
        title: s.title,
        desc: s.shortDescription,
        slug: s.slug,
        status: s.status
      }));
      const active = this.allServices.filter(s => s.status === 'Active').length;
      const inactive = this.allServices.filter(s => s.status === 'Inactive').length;
      const all = this.allServices.length;

      this.tabs = [
        { label: 'All services', value: 'all', count: all },
        { label: 'Active', value: 'active', count: active },
        { label: 'Inactive', value: 'inactive', count: inactive }
      ];

    });
  }

  get filteredServices() {
    return this.services;
  }

  get pagination(): PaginationConfig {
    const totalPages = Math.ceil(this.totalResults / this.pageSize);
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return {
      showing: this.services.length,
      total: this.totalResults,
      pages,
      current: this.currentPage
    };
  }

  openViewFromRow(row: Service) {
    this.selectedService = row;
    this.showViewModal = true;
  }

  toggleStatus(row: Service) {
    const updatedStatus = row.status === 'Active' ? 'Inactive' : 'Active';

    const formData = new FormData();
    formData.append('status', updatedStatus);

    this.service.updatedService(row.id, formData).subscribe(() => {
      this.fetchServices();
    });
  }

  handleTabChange(tab: string) {
    this.activeTab = tab;
    this.currentPage = 1;
    this.fetchServices();
  }

  handlePageChange(page: number) {
    this.currentPage = page;
    this.fetchServices();
  }

  handleAction(event: ActionEvent<Service>) {

    if (event.action === 'read') {
      this.selectedService = event.row;
      this.showViewModal = true;
    }

    if (event.action === 'edit') {
      this.router.navigate(['/add-services/edit', event.row.id]);
    }

    if (event.action === 'delete') {
      this.selectedService = event.row;
      this.showDeleteModal = true;
    }
  }

  confirmDelete() {
    if (!this.selectedService) return;

    this.service.deleteService(String(this.selectedService.id)).subscribe(() => {
      this.fetchServices();
      this.showDeleteModal = false;
      this.selectedService = null;
    });
  }

  handleSelectionChange(selected: Service[]) {
    this.selectedIds = selected.map(s => String(s.id));
  }

  openBulkDelete() {
    if (!this.selectedIds.length) return;
    this.showBulkDeleteModal = true;
  }

  confirmBulkDelete() {
    this.service.bulkDelete(this.selectedIds.map(id => String(id))).subscribe(() => {
      this.fetchServices();
      this.selectedIds = [];
      this.showBulkDeleteModal = false;
    })
  }
}