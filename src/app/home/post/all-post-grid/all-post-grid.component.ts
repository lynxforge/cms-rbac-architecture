import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterModule } from '@angular/router';
import { SelectionModel } from '@angular/cdk/collections';
import { PostService } from '../../../services/posts/post.service';

@Component({
  selector: 'app-all-post-grid',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatCheckboxModule,
    MatButtonModule,
    RouterModule,
  ],
  templateUrl: './all-post-grid.component.html',
  styleUrl: './all-post-grid.component.scss',
})
export class AllPostGridComponent implements OnInit {
  selection = new SelectionModel<any>(true, []);
  posts: any[] = [];

  constructor(
    private postService: PostService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadPosts();
    }
  }

  loadPosts() {
    this.postService.getPosts().subscribe({
      next: (res: any) => {
        const posts = res.posts || res;
        this.posts = posts.map((p: any) => ({
          _id: p._id,
          image: p.featureImage || 'assets/card-top-img.png',
          category: p.category?.name || 'Uncategorized',
          comments: p.commentsCount || 0,
          title: p.title,
          description: this.stripHtml(p.description),
          tagsList: p.tags?.map((t: any) => t.name) || [],
          author: p.author?.fullName || p.author?.name || (typeof p.author === 'string' ? p.author : 'AnkHub'),
          authorImage: 'assets/card-image.png', // Placeholder (Admin model has no image)
          status: p.status,
          date: new Date(p.createdAt).toLocaleDateString() + ' at ' + new Date(p.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }));
      },
      error: (err) => console.error('Error fetching posts', err)
    });
  }

  stripHtml(html: string) {
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  }

  editPost(id: string) {
    this.router.navigate(['/post/edit', id]);
  }
}
