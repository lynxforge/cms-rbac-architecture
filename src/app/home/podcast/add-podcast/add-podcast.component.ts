import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PodcastService } from '../../../apiservice/podcast.service';
import { CategoryService } from '../../../apiservice/category.service';
import { TagService } from '../../../apiservice/tag.service';

export interface CategoryNode {
  _id: string;
  name: string;
  slug: string;
  parent?: string;
  children?: CategoryNode[];
}

export interface TagModel {
  _id: string;
  name: string;
  slug: string;
}

@Component({
  selector: 'app-add-podcast',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-podcast.component.html',
  styleUrls: ['./add-podcast.component.scss']
})
export class AddPodcastComponent implements OnInit {

  podcastForm!: FormGroup;
  isEditMode = false;
  podcastId = '';
  isLoading = false;
  isSaving = false;
  errorMsg = '';
  previewImage = '';
  selectedImage!: File;
  selectedVideo!: File;
  categories: CategoryNode[] = [];
  tags: TagModel[] = [];
  authors: any[] = [];
  filteredCategories: CategoryNode[] = [];
  selectedTags: TagModel[] = [];
  tagInput = '';
  statusOptions = ['Draft', 'Published', 'Scheduled'];

  constructor(
    private fb: FormBuilder,
    private podcastService: PodcastService,
    private categoryService: CategoryService,
    private tagService: TagService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.buildForm();
    this.loadCategories();
    this.loadTags();
    this.route.paramMap.subscribe(params => {

      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.podcastId = id;
        this.loadPodcast(id);
      }
    });
  }

  buildForm(): void {

    this.podcastForm = this.fb.group({

      title: ['', Validators.required],
      slug: [''],
      description: ['', Validators.required],
      videoUrl: [''],
      duration: [''],
      status: ['Draft', Validators.required],
      publishDate: [''],
      featureImage: [null],
      category: ['', Validators.required],
      tags: this.fb.array([])
    });
  }

  get tagArray(): FormArray {
    return this.podcastForm.get('tags') as FormArray;
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (res: any) => {
        this.categories = res.categories || res || [];
        this.filteredCategories = [...this.categories];
      },

      error: (err: any) => {
        console.error(err);
      }
    });
  }

  loadTags(): void {

    this.tagService.getAllTags().subscribe({
      next: (res: any) => {
        this.tags = res.tags || res || [];
      },

      error: (err: any) => {
        console.error(err);
      }
    });
  }

  loadPodcast(id: string): void {
    this.isLoading = true
    this.podcastService.getById(id).subscribe({
      next: (podcast: any) => {

        this.podcastForm.patchValue({
          title: podcast.title,
          slug: podcast.slug,
          description: podcast.description,
          videoUrl: podcast.videoUrl,
          duration: podcast.duration,
          status: podcast.status,
          publishDate: podcast.publishDate,
          category: podcast.category?._id || podcast.category
        });

        this.previewImage = podcast.featureImage || '';

        if (podcast.tags?.length) {

          podcast.tags.forEach((tag: any) => {

            this.selectedTags.push(tag);
            this.tagArray.push(this.fb.control(tag._id));
          });
        }
        this.isLoading = false;
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to load podcast';
        this.isLoading = false;
      }
    });
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files?.length) {
      return;
    }

    this.selectedImage = input.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      this.previewImage = reader.result as string;
    };

    reader.readAsDataURL(
      this.selectedImage
    );

  }

  onVideoSelected(event: Event): void {

    const input = event.target as HTMLInputElement;

    if (!input.files?.length) {
      return;
    }

    this.selectedVideo = input.files[0];
  }

  removeImage(): void {
    this.previewImage = '';
    this.selectedImage = undefined as any;
  }

  generateSlug(): void {

    const title = this.podcastForm.get('title')?.value || '';

    const slug = title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    this.podcastForm.patchValue({ slug });
  }

  isTagSelected(tag: TagModel): boolean {
    return this.selectedTags.some(t => t._id === tag._id);
  }

  toggleTag(tag: TagModel): void {

    const index = this.selectedTags.findIndex(t => t._id === tag._id);

    if (index >= 0) {
      this.selectedTags.splice(index, 1);
      this.tagArray.removeAt(index);
      return;
    }

    this.selectedTags.push(tag);
    this.tagArray.push(this.fb.control(tag._id));
  }

  removeTag(index: number): void {
    this.selectedTags.splice(index, 1);
    this.tagArray.removeAt(index);
  }

  hasError(control: string): boolean {
    const field = this.podcastForm.get(control);
    return !!(field && field.invalid && field.touched);
  }

  saveDraft(): void {
    this.podcastForm.patchValue({
      status: 'Draft'
    });

    this.savePodcast();
  }

  publishPodcast(): void {
    this.podcastForm.patchValue({
      status: 'Published'
    });

    this.savePodcast();
  }

  savePodcast(): void {

    if (this.podcastForm.invalid) {
      this.podcastForm.markAllAsTouched();
      return;
    }

    this.isSaving = true;
    const formData = new FormData();
    formData.append('title', this.podcastForm.value.title);
    formData.append('slug', this.podcastForm.value.slug);
    formData.append('description', this.podcastForm.value.description);
    formData.append('videoUrl', this.podcastForm.value.videoUrl || '');
    formData.append('duration', this.podcastForm.value.duration || '');
    formData.append('status', this.podcastForm.value.status);
    formData.append('publishDate', this.podcastForm.value.publishDate || '');
    formData.append('category', this.podcastForm.value.category);

    this.selectedTags.forEach(tag => {
      formData.append('tags[]', tag._id);
    });

    if (this.selectedImage) {
      formData.append('featureImage', this.selectedImage);
    }

    if (this.selectedVideo) {
      formData.append('video', this.selectedVideo);
    }

    if (this.isEditMode) {
      this.updatePodcast(formData);
    } else {
      this.createPodcast(formData);
    }
  }

  private createPodcast(formData: FormData): void {

    this.podcastService.create(formData).subscribe({

      next: () => {
        this.isSaving = false;
        this.router.navigate(['/podcast']);
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to create podcast';
        this.isSaving = false;
      }
    });
  }

  private updatePodcast(formData: FormData): void {

    this.podcastService.update(this.podcastId, formData).subscribe({
      next: () => {
        this.isSaving = false;
        this.router.navigate(['/podcast']);
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to update podcast';
        this.isSaving = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/podcast']);
  }
}
