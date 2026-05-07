import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MediaService } from '../../../apiservice/media.service';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { ImageCropperComponent } from 'ngx-image-cropper';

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

    if (!this.selectedMedia) return;

    this.mediaService.deleteMedia(
      this.selectedMedia._id,
      this.selectedMedia.module
    ).subscribe(() => {

      this.mediaList = this.mediaList.filter(
        media => media._id !== this.selectedMedia._id
      );

      this.filteredMedia = this.filteredMedia.filter(
        media => media._id !== this.selectedMedia._id
      );

      this.showDeleteModal = false;
      this.selectedMedia = null;
    });
  }

  renameMedia(item: any) {
    this.editingId = item._id;
    this.renameText = item.title || '';
  }

  saveRename(item: any) {
    item.title = this.renameText;
    this.editingId = null;
    this.renameText = '';
  }

  cropMedia(item: any) {
    this.cropImage = item;
    this.croppedName = item.title || '';
    this.showCropModal = true;
  }

  saveCrop() {
    const newItem = {
      ...this.cropImage,
      _id: Date.now().toString(),
      title: this.croppedName
    };
    
    this.mediaList.unshift(newItem);
    this.filteredMedia.unshift(newItem);
    this.showCropModal = false;
    this.cropImage = null;
  }
}
