import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { CategoryService } from '../../../apiservice/category.service';


@Component({
  selector: 'app-add-sub-subcategory',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,
    MatDialogModule],
  templateUrl: './add-sub-subcategory.component.html',
  styleUrl: './add-sub-subcategory.component.scss'
})
export class AddSubSubcategoryComponent {

  form: FormGroup;

  errorMsg = '';
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private dialogRef: MatDialogRef<AddSubSubcategoryComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      parentCategory: [data?.category?.name || '', Validators.required],
      subCategory: [data?.subCategory?.name || '', Validators.required],
      subSubCategory: ['', Validators.required],
      status: ['', Validators.required],
      description: ['']
    });
  }

  close(): void {
    this.dialogRef.close();
  }

  generateSlug(name: string): string {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }

  save(): void {
    if (this.form.invalid) return;

    this.isLoading = true;

    const payload = {
      name: this.form.value.subSubCategory,
      slug: this.generateSlug(this.form.value.subSubCategory),
      status: this.form.value.status,
      description: this.form.value.description,
      parentId: this.data.subCategory._id,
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
