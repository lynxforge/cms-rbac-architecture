import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Permission, RbacModule } from '../../core/permissions/permissions';

@Component({
  selector: 'app-permission-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './permission-table.component.html',
  styleUrl: './permission-table.component.scss',
})
export class PermissionTableComponent implements OnChanges {

  @Input() modules: RbacModule[] = [];
  @Input() selected: Permission[] = [];
  @Output() selectionChange = new EventEmitter<Permission[]>();

  selectedPermissions = new Set<Permission>();

  private static readonly ACTION_ALIASES: Record<string, string[]> = {
    create: ['create', 'upload'],
    upload: ['upload', 'create']
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selected']) {
      this.selectedPermissions = new Set(this.selected);
    }
  }

  hasAction(permissions: Permission[], action: string): boolean {
    const suffixes = PermissionTableComponent.ACTION_ALIASES[action] ?? [action];
    return permissions.some(p => suffixes.some(s => p.endsWith(`.${s}`)));
  }

  getPermission(permissions: Permission[], action: string): Permission | null {
    const suffixes = PermissionTableComponent.ACTION_ALIASES[action] ?? [action];

    return (permissions.find(p =>
      suffixes.some(s => p.endsWith(`.${s}`))) ?? null
    );
  }

  isChecked(permission: Permission | null): boolean {
    if (!permission) {
      return false;
    }

    return this.selectedPermissions.has(permission);
  }

  isModuleSelected(module: RbacModule): boolean {
    return module.permissions.every(p => this.selectedPermissions.has(p));
  }

  isModuleIndeterminate(module: RbacModule): boolean {
    const checked = module.permissions.filter(p => this.selectedPermissions.has(p)).length;
    return checked > 0 && checked < module.permissions.length;
  }

  togglePermission(permission: Permission | null, checked: boolean): void {
    if (!permission) {
      return;
    }
    checked
      ? this.selectedPermissions.add(permission)
      : this.selectedPermissions.delete(permission);
    this.emit();
  }

  toggleModule(module: RbacModule, checked: boolean): void {
    module.permissions.forEach(p =>
      checked ? this.selectedPermissions.add(p) : this.selectedPermissions.delete(p)
    );
    this.emit();
  }

  private emit(): void {
    this.selectionChange.emit(Array.from(this.selectedPermissions));
  }
}