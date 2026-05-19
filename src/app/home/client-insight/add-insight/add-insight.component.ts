import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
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
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './add-insight.component.html',
  styleUrl: './add-insight.component.scss'
})
export class AddInsightComponent implements OnInit {
  form!: FormGroup;
  insightId = '';
  editMode = false;
  loading = false;
  pageLoading = false;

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
    private router: Router,
    private route: ActivatedRoute,
    @Inject(PLATFORM_ID)
    private platformId: Object
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.loadProjects();
    this.listenDescription();
    this.checkEditMode();
  }


  initializeForm(): void {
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
        this.form.patchValue({
          slug: this.generateSlug(value)
        });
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

  listenDescription(): void {
    this.form.get('description')?.valueChanges.subscribe(value => {
      this.wordCount.set(this.countWords(value || ''));
    });
  }

  checkEditMode(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.editMode = true;

        this.insightId = params['id'];
        this.fetchInsight();
      }
    });
  }

  fetchInsight(): void {
    this.pageLoading = true;

    this.service.getInsightById(this.insightId).subscribe({
      next: (res: any) => {
        const data = res.insight || res;
        this.form.patchValue({
          clientName: data.clientName,
          designation: data.designation,
          companyName: data.companyname,
          slug: data.slug,
          projects: data.projects?.map((p: any) => p._id) || [],
          description: data.description,
          status: data.status,
          publishDate: data.publishDate
        });

        if (data.profileImage) {
          this.uploadedFile.set({
            file: {} as File,
            preview: data.profileImage
          });
        }

        this.pageLoading = false;
      },
      error: () => {
        this.pageLoading = false;
      }
    });
  }

  loadProjects(): void {
    // this.projectService.getAllProjects().subscribe({
    //   next: (res: any) => {
    //     this.projects = res.projects || [];
    //   }
    // });
  }

  generateSlug(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  countWords(text: string): number {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  }

  onFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length) {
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

  removeImage(): void {
    this.uploadedFile.set(null);
  }

  triggerFileInput(): void {
    const input = document.getElementById('profileImageInput') as HTMLInputElement;
    input?.click();
  }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);

    return !!(control?.invalid && (control.dirty || control.touched));
  }

  getError(field: string): string {
    const control = this.form.get(field);

    if (control?.errors?.['required']) {
      return 'This field is required';
    }

    if (control?.errors?.['minlength']) {
      return `Minimum ${control.errors['minlength'].requiredLength} characters requried`;
    }

    if (control?.errors?.['pattern']) {
      return 'Only lowercase letters, numbers and hyphens allowed';
    }

    return '';
  }

  submit(): void {
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      return;
    }
    this.loading = true;

    const formData = new FormData();

    Object.entries(this.form.value).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        formData.append(key, JSON.stringify(value));
      } else if (value !== null && value !== undefined && value !== '') {
        formData.append(key, value as string);
      }
    });

    const image = this.uploadedFile();

    if (image?.file?.name) {
      formData.append('profileImage', image.file);
    }

    const request = this.editMode ? this.service.updateInsight(this.insightId, formData) : this.service.createInsight(formData);

    request.subscribe({
      next: (res) => {
        console.log('SUCCESS: ', res);
        this.router.navigate(['/client-insight']);
      },

      error: (err: any) => {
        console.log('ERROR:', err);
        alert(err?.error?.message || 'Something wet wrong');
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}