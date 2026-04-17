import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent {

  constructor(
    public dialogRef: MatDialogRef<NotificationComponent>
  ) { }

  close(): void {
    this.dialogRef.close();
  }

  @HostListener('document:keydown.escape')
  handleEscape() {
    this.dialogRef.close();
  }
}
