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
      name: ['', Validators.required],
      status: ['', Validators.required],
      description: ['']
    });

    if (data?.mode === 'edit') {
      this.isEditMode = true;
      this.categoryForm.patchValue({
        name: data.category.name,
        status: data.category.status,
        description: data.category.description || ''
      });
    }
  }

  cancel() {
    this.dialogRef.close();
  }

  // save() {
  //   if (this.categoryForm.valid) {
  //     this.dialogRef.close({
  //       ...this.categoryForm.value,
  //       mode: this.isEditMode ? 'edit' : 'add'
  //     });
  //   }
  // }

  onSubmit() {
    if (this.categoryForm.invalid) return;

    this.isLoading = true;

    if (this.isEditMode) {
      this.categoryService.update(this.data.category._id, this.categoryForm.value).subscribe({
        next: (res: any) => {
          this.dialogRef.close(true);
        },
        error: (err: any) => {
          this.errorMsg = err.error?.message || 'Error';
          this.isLoading = false;
        }
      });
    } else {
      this.categoryService.create(this.categoryForm.value).subscribe({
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
}
