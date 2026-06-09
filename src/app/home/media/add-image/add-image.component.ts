import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaService } from '../../../apiservice/media.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-image',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './add-image.component.html',
  styleUrl: './add-image.component.scss'
})
export class AddImageComponent {

  previewUrl: string | null = null;
  selectedFile: File | null = null;
  loading = false;
  successMsg = '';
  errorMsg = '';
  isDragging = false;
  title = '';

  constructor(private mediaService: MediaService, private router: Router) { }

  onFileSelect(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.previewUrl = URL.createObjectURL(file);

      if (!this.title) {
        this.title = file.name.split('.')[0];
      }
    }
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();

    this.isDragging = false;

    const file = event.dataTransfer?.files?.[0];

    if (file) {
      this.selectedFile = file;
      this.previewUrl = URL.createObjectURL(file);

      if (!this.title) {
        this.title = file.name.split('.')[0];
      }
    }
  }

  removeFile() {
    this.selectedFile = null;
    this.previewUrl = null;
    this.title = '';
  }

  uploadImage() {
    if (!this.selectedFile || this.loading) return;

    this.loading = true;

    const formData = new FormData();

    formData.append('image', this.selectedFile);
    formData.append('title', this.title);

    this.mediaService.uploadMediaForm(formData).subscribe({
      next: () => {
        this.loading = false;
        this.successMsg = 'Image uploaded successfully';
        this.errorMsg = '';
        this.router.navigate(['/media']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err.error?.message || 'Upload failed';
        this.successMsg = '';
      }
    });
  }
}