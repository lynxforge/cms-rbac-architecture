import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule
} from '@angular/material/dialog';
import { CategoryService } from '../../../apiservice/category.service';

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

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private dialogRef: MatDialogRef<AddSubcategoryComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.subCategoryForm = this.fb.group({
      parentCategory: [data?.category?.name || '', Validators.required],
      name: ['', Validators.required],
      status: ['', Validators.required],
      description: ['']
    });
  }

  cancel() {
    this.dialogRef.close();
  }

  generateSlug(name: string): string {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }

  save() {
    if (this.subCategoryForm.invalid) return;

    this.isLoading = true;

    const payload = {
      name: this.subCategoryForm.value.name,
      slug: this.generateSlug(this.subCategoryForm.value.name),
      status: this.subCategoryForm.value.status,
      description: this.subCategoryForm.value.description,
      parentId: this.data.category._id,
      module: 'post'
    };

    this.categoryService.create(payload).subscribe({
      next: () => {
        this.dialogRef.close(true);
      },
      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Error';
        this.isLoading = false;
      }
    });
  }
}

