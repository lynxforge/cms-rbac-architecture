import { Component, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { Location } from '@angular/common';

@Component({
  selector: 'app-add-podcast',
  standalone: true,
  imports: [CommonModule, MatDialogModule],
  templateUrl: './add-podcast.component.html',
  styleUrls: ['./add-podcast.component.scss']
})
export class AddPodcastComponent {

  constructor(private location: Location) {}

  @ViewChild('editor') editor!: ElementRef<HTMLDivElement>;

  wordCount = 0;

  format(command: string) {
    document.execCommand(command, false);
    this.updateWordCount();
  }

  setParagraph(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    document.execCommand('formatBlock', false, value);
  }

  addLink() {
    const url = prompt('Enter URL');
    if (url) document.execCommand('createLink', false, url);
  }

  addImage() {
    const url = prompt('Enter image URL');
    if (url) document.execCommand('insertImage', false, url);
  }

  insertTable() {
    const table = `
      <table border="1" style="border-collapse:collapse;width:100%">
        <tr><td>&nbsp;</td><td>&nbsp;</td></tr>
      </table><br/>
    `;
    document.execCommand('insertHTML', false, table);
  }

  clearFormatting() {
    document.execCommand('removeFormat');
  }

  updateWordCount() {
    const text = this.editor?.nativeElement?.innerText || '';
    this.wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  }

  showCategoryModal = false;

  openCategoryModal() {
    this.showCategoryModal = true;
  }

  closeCategoryModal() {
    this.showCategoryModal = false;
  }

  goBack() {
    this.location.back();
  }

}
