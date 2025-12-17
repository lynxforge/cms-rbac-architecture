import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-faqs',
  standalone: true,
  imports: [ CommonModule,
    FormsModule
  ],
  templateUrl: './add-faqs.component.html',
  styleUrl: './add-faqs.component.scss'
})
export class AddFaqsComponent {
 wordCount = 0;

  updateWordCount(event: Event) {
    const text = (event.target as HTMLTextAreaElement).value.trim();
    this.wordCount = text ? text.split(/\s+/).length : 0;
  }
}
