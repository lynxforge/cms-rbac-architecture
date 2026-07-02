import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogModule
} from '@angular/material/dialog';
import { CategoryService } from '../../../apiservice/category.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-subcategory',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,
    MatDialogModule],
  providers: [CategoryService],
  templateUrl: './add-subcategory.component.html',
  styleUrl: './add-subcategory.component.scss'
})
export class AddSubcategoryComponent {

  subCategoryForm!: FormGroup;

  errorMsg = '';
  isLoading = false;

  parentCategories: any[] = [];
  selectedImage: File | null = null;
  imagePreview: string | null = null;
  isEditMode = false;
  categoryId = '';

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private router: Router,
    private route: ActivatedRoute,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.subCategoryForm = this.fb.group({
      parent: ['', Validators.required],
      name: ['', Validators.required],
      slug: [''],
      description: [''],
      status: ['Active', Validators.required],
      image: [null]
    });
  }

  ngOnInit(): void {
    this.loadParentCategories();
    this.route.queryParams.subscribe(params => {
      if (params['parent']) {
        this.subCategoryForm.patchValue({
          parent: params['parent']
        });
      }

      if (params['mode'] === 'edit') {
        this.isEditMode = true;
        this.categoryId = params['id'];
        this.loadCategory();
      }
    });

    this.subCategoryForm.get('name')?.valueChanges.subscribe(value => {
      if (!this.isEditMode) {
        this.subCategoryForm.patchValue({
          slug: this.generateSlug(value || '')
        }, {
          emitEvent: false
        });
      }
    });
  }

  loadParentCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (res: any) => {
        this.parentCategories = res.categories || [];
      },
      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to load parent categories'
      }
    });
  }

  loadCategory(): void {
    this.categoryService.getById(this.categoryId).subscribe({
      next: (category: any) => {
        this.subCategoryForm.patchValue({
          parent: category.parent,
          name: category.name,
          slug: category.slug,
          description: category.description,
          status: category.status
        });
        this.imagePreview = category.image;
      }
    });
  }

  onImageSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;
    this.selectedImage = file;
    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  onSubmit(): void {
    if (this.subCategoryForm.invalid) {
      this.subCategoryForm.markAllAsTouched();
      return;
    }

    const value = this.subCategoryForm.value;
    const formData = new FormData();
    formData.append('parentId', value.parent);
    formData.append('name', value.name);
    formData.append('slug', value.slug);
    formData.append('description', value.description || '');
    formData.append('status', value.status);
    if (this.selectedImage) {
      formData.append('image', this.selectedImage);
    }

    if (this.isEditMode) {
      this.categoryService.update(this.categoryId, formData).subscribe({
        next: () => {
          this.router.navigate(['/podcast/category']);
        }
      });
    } else {
      this.categoryService.create(formData).subscribe({
        next: () => {
          this.router.navigate(['/podcast/category']);
        }
      });
    }
  }

  generateSlug(name: string): string {
    return name.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\w\-]+/g, '');
  }

  save(): void {

    if (this.subCategoryForm.invalid) {
      this.subCategoryForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMsg = '';

    const formValue = this.subCategoryForm.value;

    const payload: any = {
      parentId: formValue.parent,
      name: formValue.name.trim(),
      slug: formValue.slug || this.generateSlug(formValue.name),
      description: formValue.description || '',
      status: formValue.status,
      module: 'post'
    };

    if (this.selectedImage) {
      payload.image = this.selectedImage;
    }

    if (this.isEditMode) {

      this.categoryService.update(this.categoryId, payload).subscribe({

        next: () => {
          this.isLoading = false;
          this.router.navigate(['/podcast/category']);
        },

        error: (err: any) => {
          this.isLoading = false;
          this.errorMsg =
            err.error?.message || 'Failed to update subcategory';
        }

      });

    } else {

      this.categoryService.create(payload).subscribe({

        next: () => {
          this.isLoading = false;
          this.router.navigate(['/podcast/category']);
        },

        error: (err: any) => {
          this.isLoading = false;
          this.errorMsg =
            err.error?.message || 'Failed to create subcategory';
        }

      });

    }

  }

  cancel(): void {
    this.router.navigate(['/podcast/category']);
  }

  isInvalid(control: string) {
    const field = this.subCategoryForm.get(control);
    return !!(field && field.invalid && (field.touched || field.dirty));
  }

  getError(control: string) {
    const field = this.subCategoryForm.get(control);
    if (!field) return '';

    if (field.hasError('required')) {
      return 'This field is required';
    }
    return '';
  }
}

