import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { AddNewTagsComponent } from '../add-new-tags/add-new-tags.component';
import { TagService } from '../../../apiservice/tag.service';

@Component({
  selector: 'app-post-tags',
  standalone: true,
  imports: [CommonModule, MatCheckboxModule],
  templateUrl: './post-tags.component.html',
  styleUrl: './post-tags.component.scss'
})
export class PostTagsComponent implements OnInit {
  tags: any[] = [];

  constructor(
    private dialog: MatDialog,
    private tagService: TagService
  ) { }

  ngOnInit() {
    this.loadTags();
  }

  loadTags() {
    this.tagService.getAllTags().subscribe({
      next: (res: any) => {
        // Handle both direct array and object-wrapped responses
        this.tags = Array.isArray(res) ? res : (res.tags || []);
      },
      error: (err) => console.error('Error loading tags', err)
    });
  }

  openAddTag() {
    const ref = this.dialog.open(AddNewTagsComponent, {
      width: '420px',
      height: '100vh',
      position: { right: '0', top: '0' },
      panelClass: 'right-side-dialog',
      disableClose: true
    });

    ref.afterClosed().subscribe(res => {
      if (res) this.loadTags();
    });
  }

  openEditTag(tag: any) {
    const ref = this.dialog.open(AddNewTagsComponent, {
      width: '420px',
      height: '100vh',
      position: { right: '0', top: '0' },
      panelClass: 'right-side-dialog',
      disableClose: true,
      data: {
        mode: 'edit',
        tag: tag
      }
    });

    ref.afterClosed().subscribe(res => {
      if (res) this.loadTags();
    });
  }

  deleteTag(id: string | undefined) {
    if (!id) return;
    if (confirm('Are you sure you want to delete this tag?')) {
      this.tagService.deleteTag(id).subscribe({
        next: () => this.loadTags(),
        error: (err) => alert('Error deleting tag')
      });
    }
  }
}
