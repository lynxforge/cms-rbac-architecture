import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ClientInsightService } from '../../../apiservice/client-insight.service';
import { ProjectService } from '../../../apiservice/project.service';

interface Project {
  _id: string;
  projectTitle: string;
}

interface UploadedFile {
  file: File;
  preview: string;
}

@Component({
  selector: 'app-add-insight',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-insight.component.html',
  styleUrl: './add-insight.component.scss'
})
export class AddInsightComponent implements OnInit {
  form!: FormGroup;

  // Signals for reactive state management
  showMenu = signal(false);
  uploadedFile = signal<UploadedFile | null>(null);
  isSubmitting = signal(false);
  wordCount = signal(0);

  projects: Project[] = [];

  statusOptions = [
    { value: 'Draft', label: 'Draft' },
    { value: 'Published', label: 'Published' },
    { value: 'Scheduled', label: 'Scheduled' }
  ];

  constructor(
    private fb: FormBuilder,
    private service: ClientInsightService,
    private projectService: ProjectService,
    private router: Router
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.setupDescriptionListener();
    this.loadProjects();
  }

  private loadProjects(): void {
    this.projectService.getAllProjects().subscribe({
      next: (res: any) => {
        this.projects = res.projects;
      },
      error: (err: any) => {
        console.error('Error fetching projects:', err);
      }
    });
  }

  private initializeForm(): void {
    this.form = this.fb.group({
      clientName: ['', [Validators.required, Validators.minLength(2)]],
      designation: ['', [Validators.required]],
      companyName: [''],
      slug: ['', [Validators.required, Validators.pattern(/^[a-z0-9-]+$/)]],
      projects: [[]], // Make projects optional - empty array by default
      description: ['', [Validators.required, Validators.minLength(10)]],
      status: ['Draft', [Validators.required]],
      publishDate: ['']
    });

    // Auto-generate slug from client name
    this.form.get('clientName')?.valueChanges.subscribe(value => {
      if (value && !this.form.get('slug')?.dirty) {
        const slug = this.generateSlug(value);
        this.form.patchValue({ slug }, { emitEvent: false });
      }
    });

    // Validate publish date for scheduled status
    this.form.get('status')?.valueChanges.subscribe(status => {
      const publishDateControl = this.form.get('publishDate');
      if (status === 'Scheduled') {
        publishDateControl?.setValidators([Validators.required]);
      } else {
        publishDateControl?.clearValidators();
      }
      publishDateControl?.updateValueAndValidity();
    });
  }

  private setupDescriptionListener(): void {
    this.form.get('description')?.valueChanges.subscribe(value => {
      this.wordCount.set(this.countWords(value || ''));
    });
  }

  private generateSlug(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  private countWords(text: string): number {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  }

  onFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        alert('Please upload JPG, PNG, or WEBP files only');
        return;
      }

      // Validate file size (800KB)
      if (file.size > 800 * 1024) {
        alert('File size must be less than 800KB');
        return;
      }

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        this.uploadedFile.set({
          file,
          preview: e.target?.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  }

  deleteUploadedFile(): void {
    this.uploadedFile.set(null);
    this.showMenu.set(false);
  }

  toggleUploadMenu(): void {
    this.showMenu.update(current => !current);
  }

  triggerFileInput(): void {
    const fileInput = document.getElementById('profileImageInput') as HTMLInputElement;
    fileInput?.click();
  }

  getFieldError(fieldName: string): string | null {
    const control = this.form.get(fieldName);
    if (control?.invalid && (control?.dirty || control?.touched)) {
      if (control.errors?.['required']) {
        return `${this.getFieldLabel(fieldName)} is required`;
      }
      if (control.errors?.['minlength']) {
        if (fieldName === 'description') {
          return 'Description must be at least 10 characters';
        }
        return `${this.getFieldLabel(fieldName)} must be at least ${control.errors['minlength'].requiredLength} characters`;
      }
      if (control.errors?.['pattern']) {
        return 'Slug must contain only lowercase letters, numbers, and hyphens';
      }
    }
    return null;
  }

  private getFieldLabel(fieldName: string): string {
    const labels: Record<string, string> = {
      clientName: 'Client name',
      designation: 'Designation',
      slug: 'Slug',
      projects: 'Projects',
      description: 'Description',
      status: 'Status',
      publishDate: 'Publish date'
    };
    return labels[fieldName] || fieldName;
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.form.get(fieldName);
    return !!(control?.invalid && (control?.dirty || control?.touched));
  }

  onCancel(): void {
    if (confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
      this.router.navigate(['/client-insight']);
    }
  }

  onSubmit(): void {
  Object.keys(this.form.controls).forEach(key => {
    this.form.get(key)?.markAsTouched();
  });

  if (this.form.invalid) {
    alert('Please fill all required fields');
    return;
  }

  this.isSubmitting.set(true);

  const formData = new FormData();

  Object.entries(this.form.value).forEach(([key, value]) => {
    // Handle arrays (like projects) by JSON stringifying them, but skip empty arrays
    if (Array.isArray(value) && value.length > 0) {
      formData.append(key, JSON.stringify(value));
    }
    // Handle normal fields
    else if (!Array.isArray(value) && value !== null && value !== undefined && value !== '') {
      formData.append(key, value as string);
    }
  });

  // Image
  const fileData = this.uploadedFile();
  if (fileData) {
    formData.append('profileImage', fileData.file);
  }

  console.log('Form data being sent:');
  console.log('Form values:', this.form.value);

  this.service.createInsight(formData).subscribe({
    next: () => {
      alert('Client insight created successfully');
      this.router.navigate(['/client-insight']);
    },
    error: (err: any) => {
      console.error('Full error response:', err);
      alert(err?.error?.message || 'Error creating insight');
      this.isSubmitting.set(false);
    },
    complete: () => {
      this.isSubmitting.set(false);
    }
  });
}
}
