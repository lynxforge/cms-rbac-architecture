import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TagService } from '../../../apiservice/tag.service';

@Component({
  selector: 'app-add-new-tags',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule],
  templateUrl: './add-new-tags.component.html',
  styleUrl: './add-new-tags.component.scss'
})
export class AddNewTagsComponent {
  tagForm!: FormGroup;
  isEditMode = false;
  isLoading = false;
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private tagService: TagService,
    private dialogRef: MatDialogRef<AddNewTagsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.tagForm = this.fb.group({
      name: ['', Validators.required],
      slug: ['', Validators.required],
      status: ['Active', Validators.required],
      description: ['']
    });

    if (data?.mode === 'edit') {
      this.isEditMode = true;
      this.tagForm.patchValue({
        name: data.tag.name,
        slug: data.tag.slug,
        status: data.tag.status || 'Active',
        description: data.tag.description || ''
      });
    }
  }

  cancel() {
    this.dialogRef.close();
  }

  onSubmit() {
    if (this.tagForm.invalid) return;
    this.isLoading = true;

    if (this.isEditMode) {
      this.tagService.updateTag(this.data.tag._id, this.tagForm.value).subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => {
          this.errorMsg = err.error?.message || 'Error updating tag';
          this.isLoading = false;
        }
      });
    } else {
      this.tagService.createTag(this.tagForm.value).subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => {
          this.errorMsg = err.error?.message || 'Error creating tag';
          this.isLoading = false;
        }
      });
    }
  }
}
