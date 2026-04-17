import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CareerService } from '../../../apiservice/career.service';

@Component({
  selector: 'app-add-job-post',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-job-post.component.html',
  styleUrl: './add-job-post.component.scss'
})
export class AddJobPostComponent implements OnInit {

  form: FormGroup;
  isEdit = false;
  id = '';
  isLoading = false;
  submitClicked = false;
  errorMsg = '';
  successMsg = '';

  constructor(
    private fb: FormBuilder,
    private service: CareerService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      jobType: ['', Validators.required],
      workLocationType: ['', Validators.required],
      experienceLevel: ['', Validators.required],
      minCTC: ['', [Validators.required, Validators.min(1)]],
      maxCTC: ['', [Validators.required, Validators.min(1)]],
      hideSalary: [false],
      description: ['', [Validators.required, Validators.minLength(10)]],
      openings: ['', [Validators.required, Validators.min(1)]],
      status: ['Open', Validators.required],
      publishDate: [''],
      expiryDate: [''],
      state: ['', Validators.required],
      city: ['', Validators.required]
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
        this.form.patchValue({
          title: res.title,
          jobType: res.jobType,
          workLocationType: res.workLocationType,
          experienceLevel: res.experienceLevel,
          minCTC: res.minCTC,
          maxCTC: res.maxCTC,
          hideSalary: res.hideSalary,
          description: res.description,
          openings: res.openings,
          status: res.status,
          publishDate: res.publishDate ? res.publishDate.split('T')[0] : '',
          expiryDate: res.expiryDate ? res.expiryDate.split('T')[0] : '',
          state: res.state,
          city: res.city
        });
      },
      error: (err: any) => {
        this.errorMsg = err?.error?.message || 'Failed to load career';
      }
    });
  }

  goBack() {
    this.router.navigate(['/career-list']);
  }

  get wordCount(): number {
    const desc = this.form.value.description || '';
    return desc.trim() ? desc.trim().split(/\s+/).length : 0;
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

    const raw = { ...this.form.value };

    // Validate minCTC < maxCTC
    if (Number(raw.minCTC) > Number(raw.maxCTC)) {
      this.errorMsg = 'Minimum salary cannot be greater than maximum salary';
      return;
    }

    // Clean payload — remove empty optional fields
    const payload: any = {};
    Object.keys(raw).forEach(key => {
      const val = raw[key];
      if (val !== '' && val !== null && val !== undefined) {
        payload[key] = val;
      }
    });

    // Convert number fields
    payload.minCTC = Number(payload.minCTC);
    payload.maxCTC = Number(payload.maxCTC);
    payload.openings = Number(payload.openings);

    this.isLoading = true;

    const request$ = this.isEdit
      ? this.service.update(this.id, payload)
      : this.service.create(payload);

    request$.subscribe({
      next: () => {
        this.successMsg = this.isEdit
          ? 'Career updated successfully!'
          : 'Career created successfully!';
        this.isLoading = false;
        setTimeout(() => this.router.navigate(['/career-list']), 1000);
      },
      error: (err: any) => {
        this.errorMsg = err?.error?.message || 'Something went wrong. Try again.';
        this.isLoading = false;
      }
    });
  }
}