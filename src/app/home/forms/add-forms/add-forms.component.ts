import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsService } from '../../../apiservice/forms.service';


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
  imagePreview: string | null = null;

  isDragging = false;

  isSubmitting = false;

  isEditMode = false;
  formId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private api: FormsService,
    private router: Router,
    private route: ActivatedRoute
  ) {

    this.form = this.fb.group({
      title: ['', Validators.required],
      slug: ['', Validators.required],
      url: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]],
      description: [''],
      status: ['Published', Validators.required],
      publishDate: [new Date().toISOString().slice(0, 16)],
    });
  }

  ngOnInit() {

    this.formId = this.route.snapshot.paramMap.get('id');

    if (this.formId) {
      this.isEditMode = true;

      this.api.getFormById(this.formId).subscribe((res: any) => {
        const form = res.form || res;

        this.form.patchValue({
          title: form.title,
          slug: form.slug,
          url: form.url,
          description: form.description,
          status: form.status
        });

        this.imagePreview = form.featureImage || null;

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
    formData.append('description', this.form.value.description);
    formData.append('status', this.form.value.status);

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
      error: () => {
        this.isSubmitting = false;
      }
    });
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      this.handleFile(file);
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


