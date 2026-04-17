import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { ClientInsightService } from '../../../apiservice/client-insight.service';

interface ClientInsight {
  _id: string;
  name: string;
  designation: string;
  company: string;
  description: string;
  status: 'Active' | 'Inactive';
  profileImage?: string;
  clientName?: string;
  companyName?: string;
}

interface FilterParams {
  status?: string;
  search?: string;
}

@Component({
  selector: 'app-client-insight',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './client-insight.component.html',
  styleUrl: './client-insight.component.scss'
})
export class ClientInsightComponent implements OnInit {
  
  // Signals for reactive state management
  insights = signal<ClientInsight[]>([]);
  loading = signal(false);
  selectedInsights = signal<Set<string>>(new Set());
  
  // Filters
  activeFilter = signal<'all' | 'active' | 'inactive'>('all');
  searchQuery = signal('');
  
  // Computed values
  filteredInsights = computed(() => {
    const filter = this.activeFilter();
    const search = this.searchQuery().toLowerCase();
    let result = this.insights();

    // Filter by status
    if (filter === 'active') {
      result = result.filter(i => i.status === 'Active');
    } else if (filter === 'inactive') {
      result = result.filter(i => i.status === 'Inactive');
    }

    // Filter by search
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

  totalCount = computed(() => this.insights().length);
  activeCount = computed(() => this.insights().filter(i => i.status === 'Active').length);
  inactiveCount = computed(() => this.insights().filter(i => i.status === 'Inactive').length);
  
  allSelected = computed(() => {
    const filtered = this.filteredInsights();
    const selected = this.selectedInsights();
    return filtered.length > 0 && filtered.every(i => selected.has(i._id));
  });

  // Form controls for individual status changes
  statusControls = new Map<string, FormControl<'Active' | 'Inactive'>>();

  constructor(
    private service: ClientInsightService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadInsights();
  }

  loadInsights(): void {
    this.loading.set(true);

    this.service.getAllInsights().subscribe({
      next: (res: any) => {
        const insightsData = (res.insights || []).map((insight: any) => ({
          ...insight,
          name: insight.clientName || insight.name,
          company: insight.companyName || insight.company || '-'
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

  private initializeStatusControls(insights: ClientInsight[]): void {
    insights.forEach(insight => {
      const control = new FormControl<'Active' | 'Inactive'>(insight.status, { nonNullable: true });
      
      // Subscribe to changes
      control.valueChanges.subscribe(newStatus => {
        this.updateInsightStatus(insight._id, newStatus);
      });
      
      this.statusControls.set(insight._id, control);
    });
  }

  getStatusControl(insightId: string): FormControl<'Active' | 'Inactive'> {
    return this.statusControls.get(insightId) || new FormControl<'Active' | 'Inactive'>('Active', { nonNullable: true });
  }

  setFilter(filter: 'all' | 'active' | 'inactive'): void {
    this.activeFilter.set(filter);
  }

  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  toggleSelectAll(): void {
    const filtered = this.filteredInsights();
    const selected = this.selectedInsights();
    
    if (this.allSelected()) {
      // Deselect all
      const newSelected = new Set(selected);
      filtered.forEach(i => newSelected.delete(i._id));
      this.selectedInsights.set(newSelected);
    } else {
      // Select all
      const newSelected = new Set(selected);
      filtered.forEach(i => newSelected.add(i._id));
      this.selectedInsights.set(newSelected);
    }
  }

  toggleSelectInsight(insightId: string): void {
    const selected = new Set(this.selectedInsights());
    if (selected.has(insightId)) {
      selected.delete(insightId);
    } else {
      selected.add(insightId);
    }
    this.selectedInsights.set(selected);
  }

  isSelected(insightId: string): boolean {
    return this.selectedInsights().has(insightId);
  }

  updateInsightStatus(id: string, newStatus: 'Active' | 'Inactive'): void {
    this.service.updateInsight(id, { status: newStatus }).subscribe({
      next: () => {
        console.log('Status updated successfully');
        // Update local state
        this.insights.update(insights => 
          insights.map(i => i._id === id ? { ...i, status: newStatus } : i)
        );
      },
      error: (err) => {
        console.error('Error updating status:', err);
        alert('Failed to update status. Please try again.');
        // Revert the control value
        const control = this.statusControls.get(id);
        const currentInsight = this.insights().find(i => i._id === id);
        if (control && currentInsight) {
          control.setValue(currentInsight.status, { emitEvent: false });
        }
      }
    });
  }

  viewInsight(insight: ClientInsight): void {
    // Navigate to view page
    this.router.navigate(['/client-insight', insight._id]);
  }

  editInsight(insight: ClientInsight): void {
    // Navigate to edit page
    this.router.navigate(['/client-insight/edit', insight._id]);
  }

  deleteInsight(insight: ClientInsight): void {
    if (!confirm(`Are you sure you want to delete "${insight.name}"? This action cannot be undone.`)) {
      return;
    }

    this.service.deleteInsight(insight._id).subscribe({
      next: () => {
        console.log('Insight deleted successfully');
        alert('Insight deleted successfully');
        this.loadInsights();
      },
      error: (err) => {
        console.error('Error deleting insight:', err);
        alert('Failed to delete insight. Please try again.');
      }
    });
  }

  deleteSelected(): void {
    const selected = Array.from(this.selectedInsights());
    if (selected.length === 0) {
      alert('Please select at least one insight to delete');
      return;
    }

    if (!confirm(`Are you sure you want to delete ${selected.length} insight(s)? This action cannot be undone.`)) {
      return;
    }

    // Delete all selected insights
    let successCount = 0;
    let errorCount = 0;

    selected.forEach((id, index) => {
      this.service.deleteInsight(id).subscribe({
        next: () => {
          successCount++;
          if (index === selected.length - 1) {
            this.handleBulkDeleteComplete(successCount, errorCount);
          }
        },
        error: () => {
          errorCount++;
          if (index === selected.length - 1) {
            this.handleBulkDeleteComplete(successCount, errorCount);
          }
        }
      });
    });
  }

  private handleBulkDeleteComplete(successCount: number, errorCount: number): void {
    if (successCount > 0) {
      alert(`${successCount} insight(s) deleted successfully`);
      this.selectedInsights.set(new Set());
      this.loadInsights();
    }
    if (errorCount > 0) {
      alert(`Failed to delete ${errorCount} insight(s)`);
    }
  }

  navigateToAdd(): void {
    this.router.navigate(['/client-insight/add']);
  }

  exportData(): void {
    // Implement export functionality
    console.log('Export functionality to be implemented');
    alert('Export feature coming soon!');
  }
}