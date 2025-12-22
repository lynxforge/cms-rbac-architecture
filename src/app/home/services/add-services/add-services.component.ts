import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-add-services',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,

    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatTableModule,
    MatFormFieldModule
  ],
  templateUrl: './add-services.component.html',
  styleUrls: ['./add-services.component.scss']
})
export class AddServicesComponent {

  form!: FormGroup;

  displayedColumns: string[] = ['title', 'desc', 'link', 'action'];

  projects = [
    {
      title: 'Project name',
      desc: 'Behind every powerful app, seamless...',
      link: 'https://www.projectname.com'
    },
    {
      title: 'Project name',
      desc: 'Behind every powerful app, seamless...',
      link: 'https://www.projectname.com'
    }
  ];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      slug: ['', Validators.required],
      status: ['', Validators.required],
      shortDesc: [''],
      description: ['']
    });
  }

  publish(): void {
    console.log('Form value:', this.form.value);
  }

  deleteProject(index: number): void {
    this.projects.splice(index, 1);
  }
}
