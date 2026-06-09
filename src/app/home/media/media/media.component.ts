import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MediaService } from '../../../apiservice/media.service';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { ImageCropperComponent, ImageCroppedEvent } from 'ngx-image-cropper';

@Component({
  selector: 'app-media',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ConfirmModalComponent, ImageCropperComponent],
  templateUrl: './media.component.html',
  styleUrl: './media.component.scss'
})
export class MediaComponent implements OnInit {

  mediaList: any[] = [];
  filteredMedia: any[] = [];
  search = '';
  hoveredId: string | null = null;
  loading = false;

  showDeleteModal = false;
  selectedMedia: any = null;

  editingId: string | null = null;
  renameText = '';

  showCropModal = false;
  cropImage: any = null;
  croppedName = '';
  croppedBlob!: Blob;
  cropLoading = false;

  deleting = false;
  renaming = false;
  cropping = false;

  constructor(private mediaService: MediaService) { }

  ngOnInit(): void {
    this.fetchMedia();
  }

  fetchMedia() {
    this.loading = true;

    this.mediaService.getAllMedia().subscribe({
      next: (res) => {
        this.mediaList = res;
        this.filteredMedia = res;
        this.loading = false;
      },

      error: () => {
        this.loading = false;
      }
    });
  }

  handleSearch() {
    const value = this.search.toLowerCase();

    this.filteredMedia = this.mediaList.filter(item =>
      item.title?.toLowerCase().includes(value) || item.module?.toLowerCase().includes(value)
    );
  }

  openDeleteModal(item: any) {

    this.selectedMedia = item;

    this.showDeleteModal = true;
  }

  confirmDelete() {

    if (!this.selectedMedia || this.deleting) return;

    this.deleting = true;

    this.mediaService.deleteMedia(
      this.selectedMedia._id,
      this.selectedMedia.module
    ).subscribe({

      next: () => {
        this.mediaList = this.mediaList.filter(
          media => media._id !== this.selectedMedia._id
        );

        this.filteredMedia = this.filteredMedia.filter(
          media => media._id !== this.selectedMedia._id
        );

        this.showDeleteModal = false;
        this.selectedMedia = null;

        this.deleting = false;
      },

      error: () => {
        this.deleting = false;
      }
    });
  }

  renameMedia(item: any) {
    this.editingId = item._id;
    this.renameText = item.title || '';
  }

  saveRename(item: any) {
    const title = this.renameText.trim();

    if (!title) {
      this.editingId = null;
      return;
    }

    this.mediaService.renameMedia(item._id, title).subscribe({
      next: (res) => {
        item.title = res.media.title;

        this.editingId = null;
        this.renameText = '';
      },

      error: () => {
        this.editingId = null;
      }
    });
  }

  cropMedia(item: any) {
    this.cropImage = item;
    this.croppedName = item.title || '';
    this.showCropModal = true;
  }

  imagCropped(event: ImageCroppedEvent) {
    if (event.blob) {
      this.croppedBlob = event.blob;
    }
  }

  saveCrop() {

    if (!this.croppedBlob || this.cropLoading) return;

    this.cropLoading = true;

    const file = new File([this.croppedBlob], `${this.croppedName || 'cropped-image'}.png`,
      {
        type: 'image/png'
      }
    );

    const formData = new FormData();
    formData.append('image', file);
    formData.append('title', this.croppedName || 'Cropped Image');

    this.mediaService.uploadMediaForm(formData)
      .subscribe({

        next: (res) => {
          // this.mediaList.unshift(res.media);
          // this.filteredMedia.unshift(res.media);
          this.showCropModal = false;
          this.cropImage = null;
          this.croppedBlob = null as any;
          this.cropLoading = false;
          this.fetchMedia();
        },

        error: () => {
          this.cropLoading = false;
        }
      });
  }
}
