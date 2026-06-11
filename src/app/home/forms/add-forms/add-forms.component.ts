import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsService } from '../../../apiservice/forms.service';
import { CategoryService } from '../../../apiservice/category.service';

@Component({
  selector: 'app-add-forms',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './add-forms.component.html',
  styleUrl: './add-forms.component.scss'
})
export class AddFormsComponent {

  form: FormGroup;

  selectedFile: File | null = null;
  errorMsg = '';
  imagePreview: string | null = null;
  categories: any[] = [];
  isDragging = false;

  isSubmitting = false;

  isEditMode = false;
  formId: string | null = null;

  displayPageOptions = [
    'Home', 'Contact', 'Career', 'Services'
  ];

  constructor(
    private fb: FormBuilder,
    private api: FormsService,
    private category: CategoryService,
    private router: Router,
    private route: ActivatedRoute
  ) {

    this.form = this.fb.group({
      title: ['', Validators.required],
      slug: ['', Validators.required],
      url: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]],
      status: ['Published', Validators.required],
      publishDate: [new Date().toISOString().slice(0, 16)],
      category: [''],
      displayPages: [[]]
    });
  }

  ngOnInit() {

    this.formId = this.route.snapshot.paramMap.get('id');
    this.getCategories();

    if (this.formId) {
      this.isEditMode = true;

      this.api.getFormById(this.formId).subscribe({
        next: (res: any) => {
          const form = res.form || res;
          this.form.patchValue({
            title: form.title,
            slug: form.slug,
            url: form.url,
            status: form.status,
            publishDate: form.publishDate ? new Date(form.publishDate).toISOString().slice(0, 16) : '',
            category: form.category?._id || '',
            displayPages: form.displayPages || []
          });
          this.imagePreview = form.featureImage || null;
        },
        error: (err: any) => {
          this.errorMsg = err.error?.message || 'Failed to load';
        }
      });
    }
  }

  generateSlug() {
    const title = this.form.value.title || '';
    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');

    this.form.patchValue({
      slug
    });
  }

  submit() {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.isSubmitting) return;
    this.isSubmitting = true;
    const formData = new FormData();

    formData.append('title', this.form.value.title);
    formData.append('slug', this.form.value.slug);
    formData.append('url', this.form.value.url);
    formData.append('status', this.form.value.status);
    formData.append('publishDate', this.form.value.publishDate);
    formData.append('category', this.form.value.category || '');
    formData.append('displayPages', JSON.stringify(this.form.value.displayPages || []));
    // formData.append('description', this.form.value.description);


    if (this.selectedFile) {
      formData.append('featureImage', this.selectedFile);
    }

    const request$ = this.isEditMode && this.formId
      ? this.api.updatedForm(this.formId, formData)
      : this.api.createForm(formData);

    request$.subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/forms']);
      },
      error: (err) => {
        this.isSubmitting = false;
      }
    });
  }

  getCategories() {
    this.category.getCategories().subscribe({
      next: (res: any) => {
        this.categories = res.categories || res.data || [];
      },

      error: (err) => {
        console.log(err);
      }
    })
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      this.handleFile(file);
    }
  }

  onDisplayPageChange(event: Event, value: string) {
    const checked = (event.target as HTMLInputElement).checked;
    const current = this.form.value.displayPages || [];

    if (checked) {
      this.form.patchValue({displayPages: [...current, value]});
    } else {
      this.form.patchValue({displayPages: current.filter((x: string) => x !== value)
      });
    }
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();

    this.isDragging = false;
    const file = event.dataTransfer?.files?.[0];
    if (file) {
      this.handleFile(file);
    }
  }

  handleFile(file: File) {
    if (!file.type.startsWith('image/')) return;

    this.selectedFile = file;
    const reader = new FileReader();

    reader.onload = () => {
      this.imagePreview = reader.result as string;
    };

    reader.readAsDataURL(file);
  }

  removeImage() {
    this.selectedFile = null;
    this.imagePreview = null;
  }

  goBack() {
    this.router.navigate(['/forms']);
  }
}


