import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryService } from '../../../apiservice/category.service';

@Component({
  selector: 'app-add-sub-subcategory',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './add-sub-subcategory.component.html',
  styleUrls: ['./add-sub-subcategory.component.scss']
})
export class AddSubSubcategoryComponent implements OnInit {

  form!: FormGroup;
  isLoading = false;
  isEditMode = false;
  errorMsg = '';
  categoryId = '';
  parentCategories: any[] = [];
  subCategories: any[] = [];
  selectedImage: File | null = null;
  imagePreview: string | null = null;

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      parent: ['', Validators.required],
      subCategory: ['', Validators.required],
      name: ['', Validators.required],
      slug: [''],
      description: [''],
      status: ['Active', Validators.required],
      image: [null]
    });

    this.loadParentCategories();
    this.route.queryParams.subscribe(params => {

      if (params['mode'] === 'edit') {
        this.isEditMode = true;
        this.categoryId = params['id'];
        this.loadCategory();
      }
      if (params['parent']) {
        this.form.patchValue({
          parent: params['parent']
        });
        this.onParentChange();
      }
    });

    this.form.get('name')?.valueChanges.subscribe(value => {

      if (!this.isEditMode) {
        this.form.patchValue({
          slug: this.generateSlug(value || '')
        }, { emitEvent: false });
      }
    });
  }

  loadParentCategories(): void {
    this.categoryService.getCategories().subscribe({

      next: (res: any) => {
        this.parentCategories = res.categories || [];
      },
      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to load parent categories';
      }
    });
  }

  onParentChange(): void {
    const parentId = this.form.get('parent')?.value;
    if (!parentId) {
      this.subCategories = [];
      this.form.patchValue({ subCategory: '' });
      return;
    }
    this.categoryService.getSubCategories(parentId).subscribe({
      next: (res: any) => {
        this.subCategories = res.categories || [];
        this.form.patchValue({ subCategory: '' });
      },

      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to load sub categories';
        this.subCategories = [];
      }
    });
  }

  loadCategory(): void {
    this.categoryService.getById(this.categoryId).subscribe({
      next: (category: any) => {
        const parentId = category.parent?._id || category.parent;
        this.form.patchValue({
          parent: parentId,
          name: category.name,
          slug: category.slug,
          description: category.description,
          status: category.status
        });
        this.onParentChange();
        this.form.patchValue({
          subCategory: category.parent?._id || category.parent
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

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const value = this.form.value;
    const payload: any = {
      parentId: value.subCategory,
      name: value.name,
      slug: value.slug,
      description: value.description,
      status: value.status,
      module: 'post'
    };

    if (this.selectedImage) {
      payload.image = this.selectedImage;
    }

    const request = this.isEditMode ? this.categoryService.update(this.categoryId, payload) : this.categoryService.create(payload);
    request.subscribe({

      next: () => {
        this.isLoading = false;
        this.router.navigate(['/podcast/category']);
      },

      error: (err: any) => {
        this.isLoading = false;
        this.errorMsg = err.error?.message || 'Failed to save category';
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/podcast/category']);
  }

  generateSlug(name: string): string {
    return name.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
  }

  isInvalid(control: string): boolean {
    const field = this.form.get(control);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getError(control: string): string {
    const field = this.form.get(control);

    if (!field) return '';

    if (field.hasError('required')) {
      return 'This field is required';
    }
    return '';
  }
}