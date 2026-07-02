import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { PermissionService } from '../../core/permissions/permission.service';
import { Permission } from '../../core/permissions/permissions';

export type ColumnType = 'text' | 'status' | 'avatar' | 'applications' | 'date' | 'badge' | 'tags' | 'link' | 'truncate' | 'tree';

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
export class DataTableComponent<T extends HasId & Partial<HasTree>> {

  @Input() data: T[] = [];
  @Input() columns: Column<T>[] = [];
  @Input() actions: Action[] = [];

  @Output() actionClick = new EventEmitter<ActionEvent<T>>();
  @Output() rowClick = new EventEmitter<T>();
  @Output() statusToggle = new EventEmitter<T>();
  @Output() selectionChange = new EventEmitter<T[]>();
  @Output() cellClick = new EventEmitter<{ column: keyof T; row: T }>();
  @Output() treeToggle = new EventEmitter<T>();

  selected = new Set<number | string>();

  constructor(private permissionService: PermissionService) { }
  get visibleActions(): Action[] {
    return this.actions.filter(
      a => !a.permission || this.permissionService.has(a.permission)
    );
  }

  toggleSelection(row: T): void {
    this.selected.has(row.id)
      ? this.selected.delete(row.id)
      : this.selected.add(row.id);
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
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      this.data.forEach(r => this.selected.add(r.id));
    } else {
      this.selected.clear();
    }
    this.emitSelection();
  }

  getCellValue<K extends keyof T>(row: T, field: K): T[K] {
    return row[field];
  }

  getCellClass(col: Column<T>, value: unknown): string {
    const key = String(value);
    return col.classMap?.[key]?.toLowerCase() ?? '';
  }

  getInitials(value: unknown): string {
    if (value === null || value === undefined) {
      return '?';
    }

    const name = String(value).trim();

    if (!name) {
      return '?';
    }

    return name
      .split(' ')
      .slice(0, 2)
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase();
  }

  handleAction(action: string, row: T, event?: Event): void {
    event?.stopPropagation();
    this.actionClick.emit({ action, row });
  }

  handleCellClick(column: keyof T, row: T, event: Event): void {
    event.stopPropagation();
    this.cellClick.emit({ column, row });
  }

  private emitSelection(): void {
    this.selectionChange.emit(this.data.filter(r => this.selected.has(r.id)));
  }
}