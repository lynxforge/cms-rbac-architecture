import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-add-new-category-pod',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule
  ],
  templateUrl: './add-new-category-pod.component.html',
  styleUrls: ['./add-new-category-pod.component.scss']
})
export class AddNewCategoryPodComponent {

  categoryForm!: FormGroup;
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddNewCategoryPodComponent>,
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

  save() {
    if (this.categoryForm.valid) {
      this.dialogRef.close({
        ...this.categoryForm.value,
        module: 'podcast',
        mode: this.isEditMode ? 'edit' : 'add'
      });
    }
  }
}
