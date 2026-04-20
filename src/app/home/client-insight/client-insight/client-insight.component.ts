import { CommonModule } from '@angular/common';
import { Component, computed, OnInit, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClientInsightService } from '../../../apiservice/client-insight.service';


interface ClientInsight {
  _id: string;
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
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './client-insight.component.html',
  styleUrl: './client-insight.component.scss'
})
export class ClientInsightComponent implements OnInit {

  // STATE
  insights = signal<ClientInsight[]>([]);
  loading = signal(false);
  selectedInsights = signal<Set<string>>(new Set());

  // FILTERS
  activeFilter = signal<'all' | 'draft' | 'published' | 'scheduled'>('all');
  searchQuery = signal('');

  // COMPUTED FILTERED DATA
  filteredInsights = computed(() => {
    const filter = this.activeFilter();
    const search = this.searchQuery().toLowerCase();
    let result = this.insights();

    // Status filter
    if (filter === 'draft') {
      result = result.filter(i => i.status === 'Draft');
    } else if (filter === 'published') {
      result = result.filter(i => i.status === 'Published');
    } else if (filter === 'scheduled') {
      result = result.filter(i => i.status === 'Scheduled');
    }

    // Search filter
    if (search) {
      result = result.filter(i =>
        i.name?.toLowerCase().includes(search) ||
        i.clientName?.toLowerCase().includes(search) ||
        i.designation?.toLowerCase().includes(search) ||
        i.company?.toLowerCase().includes(search) ||
        i.companyName?.toLowerCase().includes(search)
      );
    }

    return result;
  });

  // COUNTS
  totalCount = computed(() => this.insights().length);
  draftCount = computed(() => this.insights().filter(i => i.status === 'Draft').length);
  publishedCount = computed(() => this.insights().filter(i => i.status === 'Published').length);
  scheduledCount = computed(() => this.insights().filter(i => i.status === 'Scheduled').length);

  // SELECT ALL CHECK
  allSelected = computed(() => {
    const filtered = this.filteredInsights();
    const selected = this.selectedInsights();
    return filtered.length > 0 && filtered.every(i => selected.has(i._id));
  });

  // STATUS CONTROLS
  statusControls = new Map<string, FormControl<'Draft' | 'Published' | 'Scheduled'>>();

  constructor(
    private service: ClientInsightService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadInsights();
  }

  // LOAD DATA
  loadInsights(): void {
    this.loading.set(true);

    this.service.getAllInsights().subscribe({
      next: (res: any) => {
        const insightsData = (res.insights || []).map((insight: any) => ({
          ...insight,
          name: insight.clientName,
          company: insight.companyName || '-'
        }));

        this.insights.set(insightsData);
        this.initializeStatusControls(insightsData);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading insights:', err);
        alert('Failed to load insights. Please try again.');
        this.loading.set(false);
      }
    });
  }

  // INIT STATUS CONTROLS
  private initializeStatusControls(insights: ClientInsight[]): void {
    this.statusControls.clear();

    insights.forEach(insight => {
      const control = new FormControl<'Draft' | 'Published' | 'Scheduled'>(
        insight.status,
        { nonNullable: true }
      );

      control.valueChanges.subscribe(newStatus => {
        this.updateInsightStatus(insight._id, newStatus);
      });

      this.statusControls.set(insight._id, control);
    });
  }

  getStatusControl(insightId: string): FormControl<'Draft' | 'Published' | 'Scheduled'> {
    return this.statusControls.get(insightId)
      || new FormControl<'Draft'>('Draft', { nonNullable: true });
  }

  // FILTER
  setFilter(filter: 'all' | 'draft' | 'published' | 'scheduled'): void {
    this.activeFilter.set(filter);
  }

  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  // SELECT LOGIC
  toggleSelectAll(): void {
    const filtered = this.filteredInsights();
    const selected = new Set(this.selectedInsights());

    if (this.allSelected()) {
      filtered.forEach(i => selected.delete(i._id));
    } else {
      filtered.forEach(i => selected.add(i._id));
    }

    this.selectedInsights.set(selected);
  }

  toggleSelectInsight(id: string): void {
    const selected = new Set(this.selectedInsights());

    if (selected.has(id)) selected.delete(id);
    else selected.add(id);

    this.selectedInsights.set(selected);
  }

  isSelected(id: string): boolean {
    return this.selectedInsights().has(id);
  }

  // UPDATE STATUS
  updateInsightStatus(id: string, newStatus: 'Draft' | 'Published' | 'Scheduled'): void {
    this.service.updateInsight(id, { status: newStatus }).subscribe({
      next: () => {
        this.insights.update(insights =>
          insights.map(i => i._id === id ? { ...i, status: newStatus } : i)
        );
      },
      error: (err) => {
        console.error('Error updating status:', err);
        alert('Failed to update status');

        const control = this.statusControls.get(id);
        const original = this.insights().find(i => i._id === id);

        if (control && original) {
          control.setValue(original.status, { emitEvent: false });
        }
      }
    });
  }

  // VIEW / EDIT
  viewInsight(insight: ClientInsight): void {
    this.router.navigate(['/client-insight', insight._id]);
  }

  editInsight(insight: ClientInsight): void {
    this.router.navigate(['/client-insight/edit', insight._id]);
  }

  // DELETE SINGLE
  deleteInsight(insight: ClientInsight): void {
    if (!confirm(`Delete "${insight.name}"?`)) return;

    this.service.deleteInsight(insight._id).subscribe({
      next: () => {
        alert('Deleted successfully');
        this.loadInsights();
      },
      error: (err) => {
        console.error(err);
        alert('Delete failed');
      }
    });
  }

  // DELETE MULTIPLE (BULK)
  deleteSelected(): void {
    const selected = Array.from(this.selectedInsights());

    if (selected.length === 0) {
      alert('Please select at least one insight');
      return;
    }

    if (!confirm(`Delete ${selected.length} insights?`)) return;

    this.service.bulkDelete(selected).subscribe({
      next: () => {
        alert(`${selected.length} insights deleted`);
        this.selectedInsights.set(new Set());
        this.loadInsights();
      },
      error: (err: any) => {
        console.error(err);
        alert('Bulk delete failed');
      }
    });
  }

  // NAVIGATION
  navigateToAdd(): void {
    this.router.navigate(['/add-insight']);
  }

  exportData(): void {
    alert('Export coming soon!');
  }
}
