import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirm-modal.component.html',
  styleUrls: ['./confirm-modal.component.scss']
})
export class ConfirmModalComponent {

  @Input() open = false;
  @Input() title = 'Confirm';
  @Input() message = 'Are you sure you want to delete?';
  @Input() loading = false;

  @Output() confirm = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();

  onConfirm() {
    if (!this.loading) this.confirm.emit();
  }

  onClose() {
    this.close.emit();
  }
}
