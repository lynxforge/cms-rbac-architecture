import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-password-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './password-settings.component.html',
  styleUrl: './password-settings.component.scss'
})
export class PasswordSettingsComponent {

   form = {
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  showOld = false;
  showNew = false;
  showConfirm = false;

  togglePassword(type: string) {
    if (type === 'old') this.showOld = !this.showOld;
    if (type === 'new') this.showNew = !this.showNew;
    if (type === 'confirm') this.showConfirm = !this.showConfirm;
  }

  onSave() {
    console.log('Form Submitted:', this.form);
  }

  onCancel() {
    this.form = {
      oldPassword: '',
      newPassword: '',
      confirmPassword: ''
    };
  }
}
