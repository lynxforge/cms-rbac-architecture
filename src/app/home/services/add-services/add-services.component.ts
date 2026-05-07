import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormsModule
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ServicesService } from '../../../apiservice/services.service';

export interface ProjectRow {
  title: string;
  shortDesc: string;
  link: string;
  selected: boolean;
}

@Component({
  selector: 'app-add-services',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './add-services.component.html',
  styleUrls: ['./add-services.component.scss']
})
export class AddServicesComponent {

  form: FormGroup;

  selectedFile: File | null = null;
  imagePreview: string | null = null;
  isDragging = false;

  isEditMode = false;
  serviceId: string | null = null;

  isSubmitting = false;

  wordCounts: Record<string, number> = {
    shortDesc: 0,
    desc: 0
  };

  projects: ProjectRow[] = [
    {
      title: 'Project name',
      shortDesc: 'Behind every powerful app, seamless..',
      link: 'https://www.project name',
      selected: false
    },
    {
      title: 'Project name',
      shortDesc: 'Behind every powerful app, seamless..',
      link: 'https://www.project name',
      selected: false
    },
    {
      title: 'Project name',
      shortDesc: 'Behind every powerful app, seamless..',
      link: 'https://www.project name',
      selected: false
    },
    {
      title: 'Project name',
      shortDesc: 'Behind every powerful app, seamless..',
      link: 'https://www.project name',
      selected: false
    }
  ];

  constructor(
    private fb: FormBuilder,
    private api: ServicesService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      slug: ['', Validators.required],
      shortDescription: ['', Validators.required],
      description: [''],
      status: ['Active']
    });
  }

  ngOnInit() {
    this.serviceId = this.route.snapshot.paramMap.get('id');

    if (this.serviceId) {
      this.isEditMode = true;

      this.api.getServiceById(this.serviceId).subscribe((s: any) => {

        this.form.patchValue({
          title: s.title,
          slug: s.slug,
          shortDescription: s.shortDescription,
          description: s.description,
          status: s.status
        });

        this.imagePreview = s.featureImage || null;
      });
    }
  }

  isInvalid(controlName: string): boolean {
    const ctrl = this.form.get(controlName);
    return !!(ctrl && ctrl.invalid && ctrl.touched);
  }

  submit(): void {
    this.form.markAllAsTouched();

    if (this.form.invalid || this.isSubmitting) return;

    this.isSubmitting = true;

    const formData = new FormData();

    formData.append('title', this.form.value.title);
    formData.append('slug', this.form.value.slug);
    formData.append('shortDescription', this.form.value.shortDescription);
    formData.append('description', this.form.value.description);
    formData.append('status', this.form.value.status);

    if (this.selectedFile) {
      formData.append('featureImage', this.selectedFile);
    }

    const request$ = this.isEditMode && this.serviceId
      ? this.api.updatedService(this.serviceId, formData)
      : this.api.createService(formData);

    request$.subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/services']);
      },
      error: () => {
        this.isSubmitting = false;
      }
    });

    if (this.isEditMode && this.serviceId) {
      this.api.updatedService(this.serviceId, formData).subscribe(() => {
        this.router.navigate(['/services']);
      });
    } else {
      this.api.createService(formData).subscribe(() => {
        this.router.navigate(['/services']);
      });
    }

    this.api.createService(formData).subscribe({
      next: () => {
        this.router.navigate(['/services']);
      },
      error: (err) => console.error('Create service failed', err)
    });
  }

  setStatus(value: 'Active' | 'Inactive'): void {
    this.form.patchValue({ status: value });
  }

  toggleStatus(): void {
    const current = this.form.value.status;
    this.setStatus(current === 'Active' ? 'Inactive' : 'Active');
  }

  updateWordCount(fieldName: string): void {
    const value: string = this.form.get(fieldName)?.value ?? '';
    const trimmed = value.trim();
    this.wordCounts[fieldName] = trimmed.length > 0
      ? trimmed.split(/\s+/).length
      : 0;
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) this.handleFile(file);
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = false;
    const file = event.dataTransfer?.files?.[0];
    if (file) this.handleFile(file);
  }

  handleFile(file: File): void {
    if (!file.type.startsWith('image/')) return;
    this.selectedFile = file;

    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  removeImage(): void {
    this.selectedFile = null;
    this.imagePreview = null;
  }

  addProject(): void {
    this.projects.push({
      title: 'New project',
      shortDesc: 'Short description here...',
      link: 'https://',
      selected: false
    });
  }

  editProject(index: number): void {

    console.log('Edit project at index', index);
  }

  deleteProject(index: number): void {
    this.projects.splice(index, 1);
  }

  toggleAllProjects(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.projects.forEach(p => (p.selected = checked));
  }

  goBack(): void {
    this.router.navigate(['/services']);
  }
}