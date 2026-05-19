import { CommonModule } from '@angular/common';
import { Component, computed, OnInit, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClientInsightService } from '../../../apiservice/client-insight.service';
import { DataTableComponent, Column, Action, ActionEvent, HasId } from '../../../shared/data-table/data-table.component';
import { DataPageComponent, PaginationConfig, Tab } from '../../../shared/data-page/data-page.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { ViewModalComponent, ViewField } from '../../../shared/view-modal/view-modal.component';

interface ClientInsight extends HasId {
  id: string;
  name: string;
  designation: string;
  company: string;
  description: string;
  status: 'Draft' | 'Published' | 'Scheduled';
  profileImage?: string;
  clientName?: string;
  companyName?: string;
}

@Component({
  selector: 'app-client-insight',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DataTableComponent, DataPageComponent, ConfirmModalComponent, ViewModalComponent],
  templateUrl: './client-insight.component.html',
  styleUrl: './client-insight.component.scss'
})

export class ClientInsightComponent implements OnInit {

  // STATE
  insights: ClientInsight[] = [];
  filteredInsights: ClientInsight[] = []
  loading = false;
  activeTab = 'all';
  currentPage = 1;
  selectedRows: ClientInsight[] = [];
  selectedInsight: ClientInsight | null = null;
  deleteId = '';
  showDeleteModal = false;
  showBulkDeleteModal = false;
  showViewModal = false;

  selectedInsights = signal<Set<string>>(new Set());

  // FILTERS
  activeFilter = signal<'all' | 'draft' | 'published' | 'scheduled'>('all');
  searchQuery = signal('');

  tabs: Tab[] = [
    { label: 'All Insight', value: 'all', count: 0 },
    { label: 'Publsihed', value: 'Published', count: 0 },
    { label: 'Draft', value: 'Draft', count: 0 },
    { label: 'Scheduled', value: 'Scheduled', count: 0 }
  ];

  columns: Column<ClientInsight>[] = [
    { field: 'name', header: 'Client', type: 'avatar', avatarField: 'profileImage' },
    { field: 'designation', header: 'Designation' },
    { field: 'company', header: 'Company' },
    { field: 'description', header: 'Description' },
    {
      field: 'status', header: 'Status', type: 'status',
      classMap: { Draft: 'draft', Published: 'published', Scheduled: 'scheduled' }
    }
  ];

  actions: Action[] = [
    { iconClass: 'bi bi-eye', action: 'view' },
    { iconClass: 'bi bi-pencil', action: 'edit' },
    { iconClass: 'bi bi-trash', action: 'delete', danger: true }
  ];

  viewField: ViewField[] = [
    { label: 'Client', key: 'name' },
    { label: 'Designation', key: 'designation' },
    { label: 'Company', key: 'company' },
    { label: 'Description', key: 'description' },
    { label: 'Status', key: 'status', type: 'status' },
    { label: 'Profile', key: 'profileImage', type: 'image' }
  ];

  constructor(
    private service: ClientInsightService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadInsights();
  }

  // LOAD DATA
  loadInsights(): void {
    this.loading = true;

    this.service.getAllInsights().subscribe({
      next: (res: any) => {
        const insightsData = (res.insights || []).map((insight: any) => ({
          id: insight._id,
          name: insight.clientName,
          designation: insight.designation,
          company: insight.companyName || '-',
          description: insight.description,
          status: insight.status,
          profileImage: insight.profileImage
            ? `http://localhost:5000${insight.profileImage}`
            : ''
        }));

        this.insights = insightsData;
        this.updateCounts();
        this.setTab(this.activeTab);
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  updateCounts(): void {
    this.tabs[0].count =
      this.insights.length;

    this.tabs[1].count =
      this.insights.filter(
        i => i.status === 'Published'
      ).length;

    this.tabs[2].count =
      this.insights.filter(
        i => i.status === 'Draft'
      ).length;

    this.tabs[3].count =
      this.insights.filter(
        i => i.status === 'Scheduled'
      ).length;
  }

  setTab(tab: string): void {
    this.activeTab = tab;

    if (tab === 'all') {
      this.filteredInsights =
        [...this.insights];

      return;
    }

    this.filteredInsights =
      this.insights.filter(
        item => item.status === tab
      );
  }

  handleTabChange(tab: string): void {
    this.currentPage = 1;
    this.setTab(tab);
  }

  handlePageChange(page: number): void {
    this.currentPage = page;
  }

  handleSelectionChange(rows: ClientInsight[]): void {
    this.selectedRows = rows;
  }

  handleAction(event: ActionEvent<any>): void {
    if (event.action === 'view') {
      this.viewInsight(event.row);
    }

    if (event.action === 'edit') {
      this.editInsight(event.row);
    }

    if (event.action === 'delete') {
      this.deleteInsight(event.row);
    }
  }

  viewInsight(insight: ClientInsight): void {
    this.selectedInsight = insight;
    this.showViewModal = true;
  }

  editInsight(insight: ClientInsight): void {
    this.router.navigate(['/client-insight/edit', insight.id]);
  }

  deleteInsight(insight: ClientInsight): void {
    this.selectedInsight = insight;
    this.deleteId = insight.id;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    this.service.deleteInsight(this.deleteId).subscribe(() => {
      this.loadInsights();
      this.showDeleteModal = false;
    })
  }

  openBulkDelete(): void {
    if (!this.selectedRows.length)
      return;

    this.showBulkDeleteModal = true;
  }

  confirmBulkDelete(): void {
    const ids =
      this.selectedRows.map(r => r.id);

    this.service.bulkDelete(ids).subscribe(() => {
      this.loadInsights();
      this.selectedRows = [];
      this.showBulkDeleteModal = false;
    });
  }

  // NAVIGATION
  navigateToAdd(): void {
    this.router.navigate(['/add-insight']);
  }

  get pagination(): PaginationConfig {
    const totalPages = Math.ceil(this.filteredInsights.length / 10);
    return {
      showing: this.filteredInsights.length,
      total: this.filteredInsights.length,

      pages: Array.from({ length: totalPages }, (_, i) => i + 1),
      current: this.currentPage
    };
  }
}
