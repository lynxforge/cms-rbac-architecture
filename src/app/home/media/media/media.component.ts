import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MediaService } from '../../../apiservice/media.service';

@Component({
  selector: 'app-media',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './media.component.html',
  styleUrl: './media.component.scss'
})

export class MediaComponent {
  files: any[] = [];
  isLoading = false;
  errorMsg = '';

  constructor(private mediaService: MediaService) { }

  ngOnInit() {
    this.fetchMedia();
  }

  fetchMedia() {
    this.isLoading = true;

    this.mediaService.getAllMedia().subscribe({
      next: (res: any) => {
        this.files = res;
        this.isLoading = false;
      },
      error: () => {
        this.errorMsg = 'Failed to load media';
        this.isLoading = false;
      }
    });
  }

  downloadImage(url: string) {
    const link = document.createElement('a');
    link.href = url;
    link.download = 'image';
    link.click();
  }

  deleteMedia(id: string) {
    if (!confirm('Are you sure you want to delete this image?')) return;

    this.mediaService.deleteMedia(id).subscribe({
      next: () => {
        this.files = this.files.filter(item => item._id !== id);
      },
      error: () => {
        alert('Delete failed');
      }
    });
  }
}
