import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Tab {
  label: string;
  value: string;
  count: number;
}

export interface PaginationConfig {
  showing: number;
  total: number;
  pages: number[];
  current: number;
}

@Component({
  selector: 'app-data-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data-page.component.html',
  styleUrls: ['./data-page.component.scss']
})
export class DataPageComponent {

  @Input() title = '';

  @Input() showHeader = true;
  @Input() showTabs = false;
  @Input() showPagination = false;

  @Input() tabs: Tab[] = [];

  @Input() activeTab = '';

  @Input() pagination: PaginationConfig | null = null;

  @Output() readonly tabChange = new EventEmitter<string>();

  @Output() readonly pageChange = new EventEmitter<number>();

  onTabClick(value: string): void {
    this.tabChange.emit(value);
  }

  onPageClick(page: number): void {
    if (!this.pagination) {
      return;
    }

    if (page < 1 || page > this.pagination.pages.length) {
      return;
    }

    if (page === this.pagination.current) {
      return;
    }

    this.pageChange.emit(page);
  }
}