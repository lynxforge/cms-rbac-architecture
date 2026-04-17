import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AnnouncementService } from '../../../apiservice/announcement.service';

@Component({
  selector: 'app-announcement',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './announcement.component.html',
  styleUrl: './announcement.component.scss'
})
export class AnnouncementComponent implements OnInit {

  announcements: any[] = [];
  isLoading = false;
  errorMsg = '';

  showDeleteModal = false;
  deleteTargetId = '';

  selectedIds: Set<string> = new Set();
  showBulkDeleteModal = false;
  showDeleteAllModal = false;

  constructor(private service: AnnouncementService, private router: Router) {}

  ngOnInit() { this.load(); }

  load() {
    this.isLoading = true;
    this.selectedIds.clear();
    this.service.getAll().subscribe({
      next: (res: any) => {
        this.announcements = res.announcements || res;
        this.isLoading = false;
      },
      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to load announcements';
        this.isLoading = false;
      }
    });
  }

  get isAllSelected(): boolean {
    return this.announcements.length > 0 &&
           this.selectedIds.size === this.announcements.length;
  }

  get isIndeterminate(): boolean {
    return this.selectedIds.size > 0 &&
           this.selectedIds.size < this.announcements.length;
  }

  toggleAll(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      this.announcements.forEach(a => this.selectedIds.add(a._id));
    } else {
      this.selectedIds.clear();
    }
  }

  toggleOne(id: string, event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    checked ? this.selectedIds.add(id) : this.selectedIds.delete(id);
  }

  isSelected(id: string): boolean {
    return this.selectedIds.has(id);
  }

  view(id: string) { this.router.navigate(['/announcement/view', id]); }
  edit(id: string) { this.router.navigate(['/announcement/edit', id]); }

  openDeleteModal(id: string) {
    this.deleteTargetId = id;
    this.showDeleteModal = true;
  }

  cancelDelete() {
    this.deleteTargetId = '';
    this.showDeleteModal = false;
  }

  confirmDelete() {
    if (!this.deleteTargetId) return;
    this.service.delete(this.deleteTargetId).subscribe({
      next: () => { this.showDeleteModal = false; this.deleteTargetId = ''; this.load(); },
      error: (err: any) => { this.errorMsg = err.error?.message || 'Delete failed.'; this.showDeleteModal = false; }
    });
  }

  openBulkDeleteModal() {
    if (this.selectedIds.size === 0) return;
    this.showBulkDeleteModal = true;
  }

  cancelBulkDelete() { this.showBulkDeleteModal = false; }

  confirmBulkDelete() {
    const ids = Array.from(this.selectedIds);
    this.service.bulkDelete(ids).subscribe({
      next: () => { this.showBulkDeleteModal = false; this.load(); },
      error: (err: any) => { this.errorMsg = err.error?.message || 'Bulk delete failed.'; this.showBulkDeleteModal = false; }
    });
  }

  openDeleteAllModal() { this.showDeleteAllModal = true; }
  cancelDeleteAll() { this.showDeleteAllModal = false; }

  confirmDeleteAll() {
    this.service.deleteAll().subscribe({
      next: () => { this.showDeleteAllModal = false; this.load(); },
      error: (err: any) => { this.errorMsg = err.error?.message || 'Delete all failed.'; this.showDeleteAllModal = false; }
    });
  }
}