import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { PostService } from '../../../apiservice/post.service';
import { DataTableComponent, Column, Action, ActionEvent, HasId } from '../../../shared/data-table/data-table.component';
import { DataPageComponent, Tab, PaginationConfig } from '../../../shared/data-page/data-page.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { ViewModalComponent, ViewField } from '../../../shared/view-modal/view-modal.component';
import { HomeRoutingModule } from '../../home-routing.module';
import { PermissionService } from '../../../core/permissions/permission.service';
import { PERMISSIONS } from '../../../core/permissions/permissions';

interface PostData extends HasId {
  id: string | number;
  title: string;
  author: string;
  category: string;
  tags: string;
  tagsList?: string[];
  comments: number;
  status: string;
  date: string;
  image?: string;
}

@Component({
  selector: 'app-all-post-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatIconModule,
    DataPageComponent,
    DataTableComponent,
    ConfirmModalComponent,
    ViewModalComponent,
    HomeRoutingModule
  ],
  templateUrl: './all-post-list.component.html',
  styleUrls: ['./all-post-list.component.scss'],
})

export class AllPostListComponent implements OnInit {

  allPosts: PostData[] = [];
  filteredPosts: PostData[] = [];
  selectedIds: string[] = [];
  selectedPost: any = null;
  errorMsg = '';
  loading = false;
  deleteId = '';
  showDeleteModal = false;
  showBulkDeleteModal = false;
  showViewModal = false;
  currentPage = 1;
  totalResults = 0;
  activeTab = 'All Post';
  viewMode: 'list' | 'grid' = 'list';

  tabs: Tab[] = [
    { label: 'All Post', value: 'All Post', count: 0 },
    { label: 'Published', value: 'Published', count: 0 },
    { label: 'Scheduled', value: 'Scheduled', count: 0 },
    { label: 'Draft', value: 'Draft', count: 0 },
    { label: 'Pending Review', value: 'Pending Review', count: 0 },
  ];

  columns: Column<PostData>[] = [
    { field: 'title', header: 'Title', type: 'avatar' },
    { field: 'author', header: 'Author' },
    { field: 'category', header: 'Category' },
    { field: 'status', header: 'Status', type: 'status' },
    { field: 'date', header: 'Published Date' }
  ];

  actions: Action[] = [
    {
      iconClass: 'bi bi-eye',
      action: 'read'
    },
    {
      iconClass: 'bi bi-pencil-square',
      action: 'edit'
    },
    {
      iconClass: 'bi bi-trash',
      action: 'delete',
      danger: true
    }
  ];

  viewFields: ViewField[] = [
    { label: 'Title', key: 'title' },
    { label: 'Author', key: 'author' },
    { label: 'Category', key: 'category' },
    { label: 'Status', key: 'status', type: 'status' },
    { label: 'Image', key: 'image', type: 'image' },
    { label: 'Date', key: 'date' }
  ];

  constructor(
    private postService: PostService,
    private router: Router,
    public permissionService: PermissionService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.refreshPosts();
    }
  }

  refreshPosts() {
    this.loading = true;
    this.postService.getPosts().subscribe({
      next: (res: any) => {
        const posts = res.posts || res;
        this.allPosts = posts.map((p: any) => ({
          id: p._id,
          title: p.title,
          author: p.author?.fullName || p.author?.name || (typeof p.author === 'string' ? p.author : 'AnkHub'),
          category: p.category?.name || '-',
          tagsList: p.tags?.map((t: any) => t.name) || [],
          tags: p.tags?.map((t: any) => t.name).join(', ') || '-',
          comments: p.commentsCount || 0,
          status: p.status,
          date: new Date(p.createdAt).toLocaleDateString() + ' at ' + new Date(p.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          image: p.featureImage || 'assets/card-top-img.png',
          tagList: p.tags?.map((t: any) => t.name) || []
        }));

        this.totalResults = this.allPosts.length;
        this.updateTabsCount();
        this.setTab(this.activeTab);
        this.loading = false;
      },
      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to load categories';
        this.loading = false;
      }
    });
  }

  updateTabsCount() {
    this.tabs[0].count = this.allPosts.length;
    this.tabs[1].count = this.allPosts.filter(p => p.status === 'Published').length;
    this.tabs[2].count = this.allPosts.filter(p => p.status === 'Scheduled').length;
    this.tabs[3].count = this.allPosts.filter(p => p.status === 'Draft').length;
    this.tabs[4].count = this.allPosts.filter(p => p.status === 'Pending Review').length;
  }

  setTab(tab: string) {
    this.activeTab = tab;

    if (tab === 'All Post') {
      this.filteredPosts = [...this.allPosts];
      return;
    }
    this.filteredPosts = this.allPosts.filter(post => post.status === tab);
  }

  handleSelectionChange(rows: any[]) {
    this.selectedIds = rows.map(r => r.id);
  }

  handleTabChange(tab: string) {
    this.activeTab = tab;
    this.setTab(tab);
  }

  handlePageChange(page: number) {
    this.currentPage = page;
  }

  viewPost(post: any) {
    this.selectedPost = post;
    this.showViewModal = true;
  }

  editPost(post: any) {
    this.router.navigate(['/post/edit', post.id]);
  }

  deletePost(post: any) {
    this.selectedPost = post;
    this.deleteId = post.id;
    this.showDeleteModal = true;
  }

  handleAction(event: ActionEvent<PostData>) {

    if (event.action === 'read') {
      this.viewPost(event.row);
    }

    if (event.action === 'edit') {
      this.editPost(event.row);
    }

    if (event.action === 'delete') {
      this.deletePost(event.row);
    }
  }

  confirmDelete() {

    this.postService.deletePost(
      this.deleteId
    ).subscribe(() => {

      this.refreshPosts();

      this.showDeleteModal = false;
    });
  }

  openBulkDelete() {

    if (!this.selectedIds.length)
      return;

    this.showBulkDeleteModal = true;
  }

  confirmBulkDelete() {

    const requests =
      this.selectedIds.map(id =>
        this.postService.deletePost(id)
      );

    Promise.all(
      requests.map(r => r.toPromise())
    ).then(() => {

      this.refreshPosts();

      this.selectedIds = [];

      this.showBulkDeleteModal = false;
    });
  }

  get pagination(): PaginationConfig {
    const totalPages = Math.ceil(this.totalResults / 10);

    return {
      showing: this.filteredPosts.length,
      total: this.totalResults,

      pages: Array.from({ length: totalPages }, (_, i) => i + 1), current: this.currentPage
    };
  }

  // isAllSelected() {
  //   return this.selection.selected.length === this.dataSource.length;
  // }

  // toggleAllRows() {
  //   this.isAllSelected()
  //     ? this.selection.clear()
  //     : this.selection.select(...this.dataSource);
  // }

  // toggleRow(row: PostData) {
  //   this.selection.toggle(row);
  // }

}
