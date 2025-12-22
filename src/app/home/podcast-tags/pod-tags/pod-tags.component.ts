import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
// import { AddTagModalComponent } from '../add-tag-modal/add-tag-modal.component';
@Component({
  selector: 'app-pod-tags',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pod-tags.component.html',
  styleUrl: './pod-tags.component.scss'
})
export class PodTagsComponent {
 tags = [
    {
      name: 'Tags name',
      description: '',
      slug: 'Behind every powerful',
      count: 6
    },
    {
      name: 'Tags name',
      description: '',
      slug: 'Behind every powerful app',
      count: 6
    },
    {
      name: 'Tags name',
      description: 'Behind every powerful app, seamless website..',
      slug: 'Behind every powerful app, seamless website..',
      count: 2
    },
    {
      name: 'Tags name',
      description: '',
      slug: 'Behind every powerful',
      count: 1
    },
    {
      name: 'Tags name',
      description: 'Behind every powerful app, seamless website..',
      slug: 'Behind every powerful app, seamless website..',
      count: 1
    },
      {
      name: 'Tags name',
      description: 'Behind every powerful app, seamless website..',
      slug: 'Behind every powerful app, seamless website..',
      count: 1
    },
      {
      name: 'Tags name',
      description: 'Behind every powerful app, seamless website..',
      slug: 'Behind every powerful app',
      count: 1
    },
      {
      name: 'Tags name',
      description: '',
      slug: 'Behind every powerful app, seamless website..',
      count: 6
    },
      {
      name: 'Tags name',
      description: '',
      slug: 'Behind every powerful app',
      count: 12
    },
      {
      name: 'Tags name',
      description: '',
      slug: 'Behind every powerful app, seamless website..',
      count: 12
    },
  ];
  showModal = false;

  openModal() {
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }
  
}

