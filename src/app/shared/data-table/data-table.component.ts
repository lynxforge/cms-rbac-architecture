import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges, inject } from '@angular/core';
import { PermissionService } from '../../core/permissions/permission.service';
import { Permission } from '../../core/permissions/permissions';

export type ColumnType = 'text' | 'status' | 'avatar' | 'avatars' | 'applications' | 'date' | 'badge' | 'tags' | 'link' | 'truncate' | 'tree';

export interface Column<T = unknown> {
  field: keyof T;
  header: string;
  type?: ColumnType;
  avatarField?: keyof T;
  classMap?: Record<string, string>;
}

export interface Action {
  iconClass: string;
  action: string;
  label?: string;
  danger?: boolean;
  permission?: Permission;
}

export interface ActionEvent<T = unknown> {
  action: string;
  row: T;
}

export interface HasId {
  id: number | string;
}

export interface HasTree {
  level?: number;
  hasChildren?: boolean;
  expanded?: boolean;
  name?: string;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss']
})
export class DataTableComponent<T extends HasId & Partial<HasTree>> implements OnChanges {

  private readonly permissionService = inject(PermissionService);

  @Input() data: T[] = [];
  @Input() columns: Column<T>[] = [];
  @Input() actions: Action[] = [];

  @Output() actionClick = new EventEmitter<ActionEvent<T>>();
  @Output() rowClick = new EventEmitter<T>();
  @Output() statusToggle = new EventEmitter<T>();
  @Output() selectionChange = new EventEmitter<T[]>();
  @Output() cellClick = new EventEmitter<{ column: keyof T; row: T }>();
  @Output() treeToggle = new EventEmitter<T>();

  readonly selected = new Set<number | string>();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data']) {
      this.syncSelection();
    }
  }

  canUseAction(action: Action): boolean {
    if (!action.permission) {
      return true;
    }

    return this.permissionService.has(action.permission);
  }

  trackByRow = (index: number, row: T): number | string => row.id ?? index;

  toggleSelection(row: T): void {
    if (this.selected.has(row.id)) {
      this.selected.delete(row.id);
    } else {
      this.selected.add(row.id);
    }

    this.emitSelection();
  }

  toggleTree(row: T, event: Event): void {
    event.stopPropagation();
    row.expanded = !row.expanded;
    this.treeToggle.emit(row);
  }

  isSelected(row: T): boolean {
    return this.selected.has(row.id);
  }

  isAllSelected(): boolean {
    return this.data.length > 0 && this.selected.size === this.data.length;
  }

  isIndeterminate(): boolean {
    return this.selected.size > 0 && this.selected.size < this.data.length;
  }

  statusClick(row: T): void {
    this.statusToggle.emit(row);
  }

  toggleAll(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;;
    this.selected.clear();

    if (checked) {
      this.data.forEach(row => this.selected.add(row.id));
    }
    this.emitSelection();
  }

  getCellValue<K extends keyof T>(row: T, field: K): any {
    const value = row[field];

    return value === null || value === undefined || value === '' ? '-' : value;
  }

  getCellClass(column: Column<T>, value: unknown): string {
    return column.classMap?.[String(value)]?.toLowerCase() ?? '';
  }

  getInitials(value: unknown): string {
    if (value == null) {
      return '?';
    }

    const name = String(value).trim();

    if (!name) {
      return '?';
    }

    return name.split(' ').slice(0, 2).map(part => part.charAt(0)).join('').toUpperCase();
  }

  onImageLoad(event: Event): void {
    const img = event.target as HTMLImageElement;
    const fallback = img.nextElementSibling as HTMLElement;

    if (fallback) {
      fallback.style.display = 'none';
    }
    img.style.display = 'block';
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
    const fallback = img.nextElementSibling as HTMLElement;

    if (fallback) {
      fallback.style.display = 'flex';
    }
  }

  handleAction(action: string, row: T, event?: Event): void {
    event?.stopPropagation();

    this.actionClick.emit({ action, row });
  }

  handleCellClick(column: keyof T, row: T, event: Event): void {
    event.stopPropagation();

    this.cellClick.emit({ column, row });
  }

  private syncSelection(): void {
    const validIds = new Set(this.data.map(row => row.id));

    Array.from(this.selected).forEach(id => {
      if (!validIds.has(id)) {
        this.selected.delete(id);
      }
    });
    this.emitSelection();
  }

  private emitSelection(): void {
    this.selectionChange.emit(this.data.filter(row => this.selected.has(row.id)));
  }
}