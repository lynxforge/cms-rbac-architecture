import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { PostService } from '../../../services/posts/post.service';

interface PostData {
  _id?: string;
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
    MatTableModule,
    MatCheckboxModule,
    MatButtonModule,
    RouterModule,
    MatIconModule,
  ],
  templateUrl: './all-post-list.component.html',
  styleUrls: ['./all-post-list.component.scss'],
})
export class AllPostListComponent implements OnInit {
  displayedColumns: string[] = [
    'select',
    'title',
    'author',
    'category',
    'tags',
    'status',
    'date',
    'actions',
  ];

  allPosts: PostData[] = [];
  dataSource: PostData[] = [];
  selection = new SelectionModel<PostData>(true, []);

  tabs = [
    { label: 'All Post', count: 0 },
    { label: 'Published', count: 0 },
    { label: 'Scheduled', count: 0 },
    { label: 'Draft', count: 0 },
    { label: 'Pending Review', count: 0 },
  ];

  activeTab = 'All Post';

  currentPage = 1;
  pageNumbers = [1];
  totalResults = 0;
  showingNumber = 0;

  constructor(
    private postService: PostService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.refreshPosts();
    }
  }

  refreshPosts() {
    this.postService.getPosts().subscribe({
      next: (res: any) => {
        const posts = res.posts || res;
        this.allPosts = posts.map((p: any) => ({
          _id: p._id,
          title: p.title,
          author: p.author?.fullName || p.author?.name || (typeof p.author === 'string' ? p.author : 'AnkHub'),
          category: p.category?.name || '-',
          tagsList: p.tags?.map((t: any) => t.name) || [],
          tags: p.tags?.map((t: any) => t.name).join(', ') || '-',
          comments: p.commentsCount || 0,
          status: p.status,
          date: new Date(p.createdAt).toLocaleDateString() + ' at ' + new Date(p.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          image: p.featureImage || 'assets/card-top-img.png',
        }));
        
        this.totalResults = this.allPosts.length;
        this.updateTabsCount();
        this.setTab(this.activeTab);
      },
      error: (err) => console.error('Error fetching posts', err)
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
      this.dataSource = [...this.allPosts];
    } else {
      this.dataSource = this.allPosts.filter((post) => post.status === tab);
    }
    this.showingNumber = this.dataSource.length;
  }

  isAllSelected() {
    return this.selection.selected.length === this.dataSource.length;
  }

  toggleAllRows() {
    this.isAllSelected()
      ? this.selection.clear()
      : this.selection.select(...this.dataSource);
  }

  toggleRow(row: PostData) {
    this.selection.toggle(row);
  }

  editPost(post: PostData) {
    if (post._id) {
      this.router.navigate(['/post/edit', post._id]);
    }
  }

  deletePost(id: string | undefined) {
    if (!id) return;
    if (confirm('Are you sure you want to delete this post?')) {
      this.postService.deletePost(id).subscribe({
        next: () => {
          this.refreshPosts();
        },
        error: (err) => alert('Error deleting post')
      });
    }
  }
}
