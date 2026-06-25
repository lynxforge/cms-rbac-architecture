import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { DataPageComponent, PaginationConfig } from '../../../shared/data-page/data-page.component';
import { PodcastService } from '../../../apiservice/podcast.service';
import { FormsModule } from '@angular/forms';

export interface PodcastGridData {
  id: string;
  thumbnail: string;
  title: string;
  author: string;
  authorAvatar: string;
  category: string;
  createdAt: string;
  status: string;
}

@Component({
  selector: 'app-podcast-grid',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    DataPageComponent,
    RouterLinkActive
  ],
  templateUrl: './podcast-grid.component.html',
  styleUrl: './podcast-grid.component.scss'
})
export class PodcastGridComponent implements OnInit {

  constructor(
    private podcastService: PodcastService,
    private router: Router
  ) { }

  ngOnInit(): void { this.loadPodcasts(); }

  podcasts: PodcastGridData[] = [];
  filteredPodcasts: PodcastGridData[] = [];
  isLoading = false;
  errorMsg = '';
  currentPage = 1;
  pageSize = 9;
  totalResults = 0;
  search = '';
  sort = '';
  filter = '';

  goToList(): void {
    this.router.navigate(['/podcast']);
  }

  addPodcast(): void {
    this.router.navigate(['/add-podcast']);
  }

  editPodcast(id: string): void {
    this.router.navigate(['/add-podcast', id]);
  }

  loadPodcasts(): void {
    this.isLoading = true;
    this.errorMsg = '';
    this.podcastService.getAll().subscribe({
      next: (res: any) => {
        const data = res.podcasts || res.data || [];
        this.podcasts = data.map((item: any) => ({
          id: item._id,
          title: item.title,
          thumbnail: item.featureImage || item.thumbnail || 'assets/images/placeholder.png',
          author: item.author?.name || item.createdBy?.name || 'Unknown',
          authorAvatar: item.author?.avatar || item.createdBy?.avatar || 'assets/images/avatar.png',
          category: item.category?.name || item.category || 'General',
          createdAt: new Date(item.createdAt).toLocaleDateString(),
          status: item.status
        }));

        this.filteredPodcasts = [...this.podcasts];
        this.totalResults = this.podcasts.length;
        this.isLoading = false;
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to load podcasts';
        this.isLoading = false;
      }
    });
  }

  handlePageChange(page: number): void {
    this.currentPage = page;
  }

  get pagination(): PaginationConfig {

    const totalPages = Math.ceil(this.totalResults / this.pageSize);
    let start = Math.max(1, this.currentPage - 1);
    let end = Math.min(totalPages, start + 2);
    if (end - start < 2) {
      start = Math.max(1, end - 2);
    }
    const pages: number[] = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return {
      showing: this.filteredPodcasts.length,
      total: this.totalResults,
      pages,
      current: this.currentPage
    };
  }
}