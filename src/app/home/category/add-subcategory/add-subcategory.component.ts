import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule
} from '@angular/material/dialog';

@Component({
  selector: 'app-add-subcategory',
  standalone: true,
  imports: [ CommonModule,
    ReactiveFormsModule,
    MatDialogModule],
  templateUrl: './add-subcategory.component.html',
  styleUrl: './add-subcategory.component.scss'
})
export class AddSubcategoryComponent {

@Component({
  selector: 'app-add-sub-category-pod',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule
  ],
  templateUrl: './add-sub-category-pod.component.html',
  styleUrls: ['./add-sub-category-pod.component.scss']
})


  subCategoryForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddSubcategoryComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any  
  ) {
    this.subCategoryForm = this.fb.group({
      parentCategory: [data?.parentCategory?.name || '', Validators.required],
      name: ['', Validators.required],
      status: ['', Validators.required],
      description: ['']
    });
  }

  cancel() {
    this.dialogRef.close();
  }

  save() {
    if (this.subCategoryForm.valid) {
      this.dialogRef.close(this.subCategoryForm.value);
    }
  }
}

