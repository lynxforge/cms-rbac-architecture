import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CareerService } from '../../../apiservice/career.service';
import { ApplicationService } from '../../../apiservice/application.service';
import { ApplicationComponent } from '../application/application.component';

@Component({
  selector: 'app-career-list',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, ApplicationComponent],
  templateUrl: './career-list.component.html',
  styleUrl: './career-list.component.scss'
})
export class CareerListComponent implements OnInit {

  careers: any[] = [];
  isLoading = false;
  errorMsg = '';

  showApplicationsModal: boolean = false;
  selectedCareerId: string = '';

  showDeleteModal = false;
  deleteTargetId = '';

  selectedIds: Set<string> = new Set();
  showBulkDeleteModal = false;
  showDeleteAllModal = false;

  selectedStatus: string = '';

  constructor(
    private service: CareerService,
    private router: Router,
    private applicationservice: ApplicationService
  ) { }

  ngOnInit() { this.load(); }

  viewApplications(id: string) {
    this.selectedCareerId = id;
    this.showApplicationsModal = true;
  }

  load() {
    this.isLoading = true;
    this.selectedIds.clear();

    this.service.getAll().subscribe({
      next: (res: any) => {
        this.careers = res.careers || res;

        this.careers.forEach((career: any) => {
          this.applicationservice.getCount(career._id)
            .subscribe({
              next: (countRes: any) => {
                career.applicantsCount = countRes.count;
              },
              error: () => career.applicantsCount = 0
            });
        });

        this.isLoading = false;
      },
      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to load careers';
        this.isLoading = false;
      }
    });
  }

  onStatusFilterChange(event: any) {
    this.selectedStatus = event.target.value;
  }

  get filteredCareers() {
    if (!this.selectedStatus) return this.careers;
    return this.careers.filter(c => c.status === this.selectedStatus);
  }

  get isAllSelected(): boolean {
    return this.careers.length > 0 &&
      this.selectedIds.size === this.careers.length;
  }

  get isIndeterminate(): boolean {
    return this.selectedIds.size > 0 &&
      this.selectedIds.size < this.careers.length;
  }

  toggleAll(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    checked
      ? this.careers.forEach(c => this.selectedIds.add(c._id))
      : this.selectedIds.clear();
  }

  toggleOne(id: string, event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    checked ? this.selectedIds.add(id) : this.selectedIds.delete(id);
  }

  isSelected(id: string): boolean {
    return this.selectedIds.has(id);
  }

  edit(id: string) { this.router.navigate(['/career/edit', id]); }

  openDeleteModal(id: string) {
    this.deleteTargetId = id;
    this.showDeleteModal = true;
  }

  cancelDelete() {
    this.deleteTargetId = '';
    this.showDeleteModal = false;
  }

  confirmDelete() {
    this.service.delete(this.deleteTargetId).subscribe(() => this.load());
    this.showDeleteModal = false;
  }

  openBulkDeleteModal() { this.showBulkDeleteModal = true; }
  cancelBulkDelete() { this.showBulkDeleteModal = false; }

  confirmBulkDelete() {
    this.service.bulkDelete(Array.from(this.selectedIds))
      .subscribe(() => this.load());
    this.showBulkDeleteModal = false;
  }

  openDeleteAllModal() { this.showDeleteAllModal = true; }
  cancelDeleteAll() { this.showDeleteAllModal = false; }

  confirmDeleteAll() {
    this.service.deleteAll().subscribe(() => this.load());
    this.showDeleteAllModal = false;
  }
}