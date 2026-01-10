import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';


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

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddSubSubcategoryComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      parentCategory: [data?.category || '', Validators.required],
      subCategory: [data?.subCategory || '', Validators.required],
      subSubCategory: ['', Validators.required],
      status: ['', Validators.required],
      description: ['']
    });
  }

  close(): void {
    this.dialogRef.close();
  }

  save(): void {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }

}
