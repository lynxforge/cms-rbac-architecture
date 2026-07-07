import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';

import { CategoryService } from '../../../apiservice/category.service';

@Component({
  selector: 'app-add-new-category',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,
    MatDialogModule],
  templateUrl: './add-new-category.component.html',
  styleUrl: './add-new-category.component.scss'
})
export class AddNewCategoryComponent {

  categoryForm!: FormGroup;
  isEditMode = false;

  successMsg = '';
  errorMsg = '';
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private dialogRef: MatDialogRef<AddNewCategoryComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {

    this.categoryForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      slug: [''],
      description: ['', Validators.maxLength(500)],
      status: ['Active', Validators.required],
      image: [null]
    });

    this.categoryForm.get('name')?.valueChanges.subscribe(value => {
      if (!this.isEditMode) {
        this.categoryForm.patchValue({
          slug: this.generateSlug(value || '')
        },
          {
            emitEvent: false
          });
      }
    });

    if (data?.mode === 'edit') {
      this.isEditMode = true;
      this.categoryForm.patchValue({
        name: data.category.name,
        slug: data.category.slug,
        description: data.category.description || '',
        status: data.category.status,
      });
      this.imagePreview = data.category.image || null;
    }
  }

  cancel() {
    this.dialogRef.close();
  }

  generateSlug(name: string): string {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }

  selectedImage: File | null = null;
  imagePreview: string | null = null;

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) {
      return;
    }

    this.selectedImage = input.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result as string;
    };
    reader.readAsDataURL(this.selectedImage);
  }

  onSubmit() {
    if (this.categoryForm.invalid) return;

    this.isLoading = true;

    const formValues = this.categoryForm.value;
    const formData = new FormData();

    formData.append('name', formValues.name);
    formData.append('slug', formValues.slug);
    formData.append('description', formValues.description || '');
    formData.append('status', formValues.status);
    formData.append('module', 'post');
    if (this.selectedImage) {
      formData.append('image', this.selectedImage);
    }

    if (this.isEditMode) {
      this.categoryService.update(this.data.category._id, formData).subscribe({
        next: (res: any) => {
          this.dialogRef.close(true);
        },
        error: (err: any) => {
          this.errorMsg = err.error?.message || 'Error';
          this.isLoading = false;
        }
      });
    } else {
      this.categoryService.create(formData).subscribe({
        next: (res: any) => {
          this.dialogRef.close(true);
        },
        error: (err: any) => {
          this.errorMsg = err.error?.message || 'Error';
          this.isLoading = false;
        }
      });
    }
  }

  isInvalid(control: string): boolean {
    const field = this.categoryForm.get(control);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getError(control: string): string {
    const field = this.categoryForm.get(control);
    if (!field) return '';

    if (field.hasError('required')) {
      return 'Required';
    }

    if (field.hasError('maxlength')) {
      return 'Maximum length exceeded';
    }

    return '';
  }
}
