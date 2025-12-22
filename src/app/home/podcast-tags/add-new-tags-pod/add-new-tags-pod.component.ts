import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-new-tags-pod',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-new-tags-pod.component.html',
  styleUrl: './add-new-tags-pod.component.scss'
})
export class AddNewTagsPodComponent {
 isOpen = false;

  open() {
    this.isOpen = true;
  }

  close() {
    this.isOpen = false;
  }
}
