import { Component, ViewChild, ElementRef, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PostService } from '../../../apiservice/post.service';
import { CategoryService } from '../../../apiservice/category.service';
import { UserService } from '../../../apiservice/user.service';
import { TagService } from '../../../apiservice/tag.service';
import { AuthService } from '../../../apiservice/auth.service';

@Component({
  selector: 'app-add-post',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-post.component.html',
  styleUrl: './add-post.component.scss',
})
export class AddPostComponent implements OnInit {

  @ViewChild('editor') editor!: ElementRef<HTMLDivElement>;

  wordCount = 0;
  isEditMode = false;
  postId: string | null = null;
  existingImageUrl: string | null = null;

  title = '';
  slug = '';
  status = 'Draft';
  publishDate: string = '';
  author: string = '';
  previewUrl: string | null = null;

  selectedFile!: File;

  categories: any[] = [];
  authors: any[] = [];
  availableTags: any[] = [];

  selectedCategory: string = '';
  selectedTags: any[] = [];
  filteredTags: any[] = [];
  tagSearch: string = '';

  isAdmin = false;
  isContributor = false;

  constructor(
    private postService: PostService,
    private categoryService: CategoryService,
    private userService: UserService,
    private tagService: TagService,
    private auth: AuthService,
    private route: ActivatedRoute,
    public router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const role = (this.auth.getRole() || '').toLowerCase();
      this.isAdmin = role === 'admin' || role === 'editor';
      this.isContributor = ['contributor', 'author', 'manager'].includes(role); // Specific roles that need review

      if (this.isContributor) {
        this.status = 'Pending Review';
      }

      this.loadCategories();
      this.loadAuthors();
      this.loadTags();

      this.postId = this.route.snapshot.paramMap.get('id');
      if (this.postId) {
        this.isEditMode = true;
        this.loadPostData(this.postId);
      }
    }
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (res: any) => this.categories = res,
      error: (err) => console.error('Error loading categories', err)
    });
  }

  loadAuthors() {
    this.userService.getUsers().subscribe({
      next: (res: any) => this.authors = res,
      error: (err) => console.error('Error loading authors', err)
    });
  }

  loadTags() {
    this.tagService.getAllTags().subscribe({
      next: (res: any) => {
        this.availableTags = Array.isArray(res) ? res : (res.tags || []);
      },
      error: (err) => console.error('Error loading tags', err)
    });
  }

  loadPostData(id: string) {
    this.postService.getPostById(id).subscribe({
      next: (post: any) => {
        this.title = post.title;
        this.slug = post.slug;
        this.status = post.status;
        if (post.publishDate) {
          const date = new Date(post.publishDate);
          const offset = date.getTimezoneOffset() * 60000;
          this.publishDate = new Date(date.getTime() - offset).toISOString().substring(0, 16);
        } else {
          this.publishDate = '';
        }
        this.author = post.author?._id || post.author || '';
        this.selectedCategory = post.category?._id || post.category || '';
        this.selectedTags = post.tags || [];
        this.existingImageUrl = post.featureImage;
        this.previewUrl = post.featureImage;

        if (this.editor) {
          this.editor.nativeElement.innerHTML = post.description || '';
          this.updateWordCount();
        } else {
          // Fallback if ViewChild is not yet available
          setTimeout(() => {
            if (this.editor) {
              this.editor.nativeElement.innerHTML = post.description || '';
              this.updateWordCount();
            }
          }, 100);
        }
      },
      error: (err) => console.error('Error loading post data', err)
    });
  }

  // ================= EDITOR =================
  format(command: string) {
    document.execCommand(command, false);
    this.updateWordCount();
  }

  setParagraph(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    document.execCommand('formatBlock', false, value);
  }

  addLink() {
    const url = prompt('Enter URL');
    if (url) document.execCommand('createLink', false, url);
  }

  addImage() {
    const url = prompt('Enter image URL');
    if (url) document.execCommand('insertImage', false, url);
  }

  insertTable() {
    const table = `
      <table border="1" style="border-collapse:collapse;width:100%">
        <tr><td>&nbsp;</td><td>&nbsp;</td></tr>
      </table><br/>
    `;
    document.execCommand('insertHTML', false, table);
  }

  clearFormatting() {
    document.execCommand('removeFormat');
  }

  updateWordCount() {
    const text = this.editor?.nativeElement.innerText || '';
    this.wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  }

  getContentHtml() {
    return this.editor?.nativeElement.innerHTML || '';
  }

  // ================= FILE =================
  onFileSelect(event: any) {
    const file = event.target.files[0];
    if (!file) return;
    this.selectedFile = file;
    this.previewUrl = URL.createObjectURL(file);
  }

  // ================= CATEGORY =================
  selectCategory(id: string) {
    this.selectedCategory = id;
  }

  // ================= TAGS =================
  onTagInput(event: any) {
    const value = event.target.value.trim().toLowerCase();
    this.tagSearch = value;
    if (!value) {
      this.filteredTags = [];
      return;
    }
    this.filteredTags = this.availableTags.filter(t =>
      t.name.toLowerCase().includes(value) &&
      !this.selectedTags.some(st => st.name === t.name)
    ).slice(0, 5); // Limit to 5 suggestions
  }

  selectSuggestedTag(tag: any) {
    if (!this.selectedTags.some(t => t.name === tag.name)) {
      this.selectedTags.push(tag);
    }
    this.tagSearch = '';
    this.filteredTags = [];
    const input = document.querySelector('.tags input') as HTMLInputElement;
    if (input) input.value = '';
  }

  addTag(event: any) {
    event.preventDefault();

    const value = event.target.value.trim();
    if (!value) return;

    // Check if tag already exists in selection
    if (!this.selectedTags.some(t => t.name === value)) {
      // Check if it's in available tags to get its ID
      const existing = this.availableTags.find(t => t.name.toLowerCase() === value.toLowerCase());
      this.selectedTags.push(existing || { name: value });
    }
    event.target.value = '';
    this.tagSearch = '';
    this.filteredTags = [];
  }

  removeTag(index: number) {
    this.selectedTags.splice(index, 1);
  }

  // ================= SUBMIT =================
  submitPost() {
    if (this.status === 'Scheduled' && !this.publishDate) {
      alert('Please select a publish date and time for scheduled posts.');
      return;
    }

    const formData = new FormData();

    formData.append('title', this.title);
    formData.append('slug', this.slug);
    formData.append('description', this.getContentHtml());
    formData.append('status', this.status);

    if (this.publishDate) {
      formData.append('publishDate', this.publishDate);
    }

    if (this.author) {
      formData.append('author', this.author);
    }

    if (this.selectedCategory) {
      formData.append('category', this.selectedCategory);
    }

    // Backend expects array of ObjectIds for tags
    // Here we are sending names, backend should handle it or we should map to IDs
    // For now, let's just send what we have as a stringified array
    formData.append('tags', JSON.stringify(this.selectedTags.map(t => t._id || t.name)));

    if (this.selectedFile) {
      formData.append('featureImage', this.selectedFile);
    }

    const request = this.isEditMode && this.postId
      ? this.postService.updatePost(this.postId, formData)
      : this.postService.createPost(formData);

    request.subscribe({
      next: () => {
        alert(this.isEditMode ? 'Post updated successfully' : 'Post created successfully');
        if (!this.isEditMode) {
          this.resetForm();
        } else {
          this.router.navigate(['/all-post-list']);
        }
      },
      error: (err) => {
        console.error(err);
        alert(err.error?.message || 'Error saving post');
      }
    });
  }

  // ================= RESET =================
  resetForm() {
    this.title = '';
    this.slug = '';
    this.status = this.isContributor ? 'Pending Review' : 'Draft';
    this.publishDate = '';
    this.author = '';
    this.selectedCategory = '';
    this.selectedTags = [];
    this.selectedFile = undefined as any;
    this.existingImageUrl = null;
    this.previewUrl = null;

    if (this.editor) {
      this.editor.nativeElement.innerHTML = '';
    }

    this.wordCount = 0;
  }
}