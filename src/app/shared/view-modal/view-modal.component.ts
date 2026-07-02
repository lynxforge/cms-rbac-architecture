import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

export interface ViewField {
  label: string;
  key: string;
  type?: 'text' | 'status' | 'image' | 'list';
}

@Component({
  selector: 'app-view-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-modal.component.html',
  styleUrls: ['./view-modal.component.scss']
})
export class ViewModalComponent {
  @Input() open = false;
  @Input() data: any = {};
  @Input() fields: ViewField[] = [];

  @Output() close = new EventEmitter<void>();
}