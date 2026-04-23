import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaService } from '../../../apiservice/media.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-image',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './add-image.component.html',
  styleUrl: './add-image.component.scss'
})
export class AddImageComponent {

  selectedFile: File | null = null;
  successMsg = '';
  errorMsg = '';

  constructor(private mediaService: MediaService, private router: Router) { }

  onFileSelect(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  uploadImage() {
    if (!this.selectedFile) return;

    this.mediaService.uploadMedia(this.selectedFile).subscribe({
      next: (res) => {
        this.successMsg = 'Image uploaded successfully';
        this.errorMsg = 'Invalid';
        this.selectedFile = null;
        this.router.navigate(['/media']);
      },
      error: (err) => {
        this.errorMsg = err.error?.message || 'Upload failed';
        this.successMsg = '';
      }
    });
  }
}