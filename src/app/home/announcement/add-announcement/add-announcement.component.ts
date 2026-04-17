import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AnnouncementService } from '../../../apiservice/announcement.service';

@Component({
  selector: 'app-add-announcement',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-announcement.component.html',
  styleUrl: './add-announcement.component.scss'
})
export class AddAnnouncementComponent implements OnInit {

  form: FormGroup;
  selectedFile: File | null = null;
  existingImage: string = '';
  submitClicked = false;
  isLoading = false;
  isEdit = false;
  id = '';
  errorMsg = '';
  successMsg = '';

  constructor(
    private fb: FormBuilder,
    private service: AnnouncementService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      mode: ['Online', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      location: [''],
      category: [''],
      status: ['Draft', Validators.required],
      publishDate: ['']
    });
  }

  get f() { return this.form.controls; }

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    if (this.id) {
      this.isEdit = true;
      this.loadById();
    }
  }

  loadById() {
    this.service.getById(this.id).subscribe({
      next: (res: any) => {
        this.existingImage = res.featureImage || '';
        this.form.patchValue({
          title: res.title,
          description: res.description,
          mode: res.mode,
          location: res.location || '',
          category: res.category?._id || res.category || '',
          status: res.status,
          startDate: res.startDate ? res.startDate.split('T')[0] : '',
          endDate: res.endDate ? res.endDate.split('T')[0] : '',
          publishDate: res.publishDate ? res.publishDate.split('T')[0] : ''
        });
      },
      error: (err: any) => {
        this.errorMsg = err?.error?.message || 'Failed to load announcement';
      }
    });
  }

  onFileChange(event: any) {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      this.errorMsg = 'Only JPG, PNG, WEBP allowed';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.errorMsg = 'File must be less than 5MB';
      return;
    }

    this.selectedFile = file;
    this.errorMsg = '';
  }

  goBack() {
    this.router.navigate(['/announcements']);
  }

  submit() {
    this.submitClicked = true;
    this.errorMsg = '';
    this.successMsg = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMsg = 'Please fill all required fields correctly';
      return;
    }

    const { startDate, endDate } = this.form.value;
    if (new Date(endDate) < new Date(startDate)) {
      this.errorMsg = 'End date cannot be before start date';
      return;
    }

    // On create, image is required
    if (!this.isEdit && !this.selectedFile) {
      this.errorMsg = 'Feature image is required';
      return;
    }

    this.isLoading = true;

    const raw = { ...this.form.value };
    const payload: any = {};

    Object.keys(raw).forEach(key => {
      const val = raw[key];
      if(val != '' && val !== null && val !== undefined) {
        payload[key] = val;
      }
    });

    if(payload.status !== 'Scheduled') {
      delete payload.publishDate;
    }

    console.log('Clean payload:', payload);

    const request$ = this.isEdit
      ? this.service.update(this.id, payload, this.selectedFile ?? undefined)
      : this.service.create(payload, this.selectedFile ?? undefined);

    request$.subscribe({
      next: () => {
        this.successMsg = this.isEdit
          ? 'Announcement updated successfully!'
          : 'Announcement created successfully!';
        this.isLoading = false;
        setTimeout(() => this.router.navigate(['/announcements']), 1000);
      },
      error: (err: any) => {
        this.errorMsg = err?.error?.message || 'Something went wrong. Try again.';
        this.isLoading = false;
      }
    });
  }
}