import { Component, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-post',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './add-post.component.html',
  styleUrl: './add-post.component.scss',
})
export class AddPostComponent {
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
    const text = this.editor.nativeElement.innerText || '';
    this.wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  }

  getContentHtml() {
    return this.editor.nativeElement.innerHTML;
  }

  
}
