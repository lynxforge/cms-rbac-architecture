// tags.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  DataTableComponent,
  Column,
  Action,
  ActionEvent,
  HasId
} from '../../../shared/data-table/data-table.component';

import {
  DataPageComponent,
  Tab,
  PaginationConfig
} from '../../../shared/data-page/data-page.component';

import { TagService } from '../../../apiservice/tag.service';

export interface Tag extends HasId {
  _id: string;
  tagName: string;
  slug: string;
  status: 'Active' | 'Inactive';
  createdAt?: string;
}

@Component({
  selector: 'app-tags',
  standalone: true,
  imports: [CommonModule, DataPageComponent, DataTableComponent],
  templateUrl: './post-tags.component.html',
  styleUrl: './post-tags.component.scss'
})

export class PostTagsComponent implements OnInit {

  tags: Tag[] = [];
  isLoading = false;
  errorMsg = '';
  activeTab = 'all';
  currentPage = 1;
  pageSize = 10;
  totalResults = 0;

  columns: Column<Tag>[] = [

    {
      field: 'tagName',
      header: 'Tag Name'
    },

    {
      field: 'slug',
      header: 'Slug'
    },

    {
      field: 'status',
      header: 'Status',
      type: 'status',

      classMap: {
        Active: 'active',
        Inactive: 'inactive'
      }
    }
  ];

  actions: Action[] = [

    {
      iconClass: 'bi bi-pencil-square',
      action: 'edit',
      label: 'Edit Tag'
    },

    {
      iconClass: 'bi bi-trash',
      action: 'delete',
      label: 'Delete Tag',
      danger: true
    }
  ];

  tabs: Tab[] = [];

  constructor(
    private tagService: TagService
  ) { }

  ngOnInit(): void {
    this.loadTags();
  }

  loadTags(): void {
    this.isLoading = true;
    this.tagService.getAllTags().subscribe({
      next: (res: any) => {
        this.tags = res.tags || res;
        this.totalResults = this.tags.length;
        this.generateTabs();
        this.isLoading = false;
      },

      error: (err: any) => {

        this.errorMsg =
          err.error?.message ||
          'Failed to load tags';

        this.isLoading = false;
      }
    });
  }

  generateTabs(): void {

    this.tabs = [

      {
        label: 'All Tags',
        value: 'all',
        count: this.tags.length
      },

      {
        label: 'Active',
        value: 'Active',
        count: this.tags.filter(
          t => t.status === 'Active'
        ).length
      },

      {
        label: 'Inactive',
        value: 'Inactive',
        count: this.tags.filter(
          t => t.status === 'Inactive'
        ).length
      }
    ];
  }

  get filteredTags(): Tag[] {

    if (this.activeTab === 'all') {

      return this.tags;
    }

    return this.tags.filter(
      tag => tag.status === this.activeTab
    );
  }

  get pagination(): PaginationConfig {

    const totalPages = Math.ceil(
      this.totalResults / this.pageSize
    );

    let start = Math.max(
      1,
      this.currentPage - 1
    );

    let end = Math.min(
      totalPages,
      start + 2
    );

    if (end - start < 2) {

      start = Math.max(
        1,
        end - 2
      );
    }

    const pages = [];

    for (let i = start; i <= end; i++) {

      pages.push(i);
    }

    return {

      showing: this.pageSize,

      total: this.totalResults,

      pages,

      current: this.currentPage
    };
  }

  handleTabChange(tab: string): void {

    this.activeTab = tab;

    this.currentPage = 1;
  }

  handlePageChange(page: number): void {

    this.currentPage = page;
  }

  handleSelectionChange(selected: Tag[]): void {

    console.log('Selected Tags:', selected);
  }

  handleAction(event: ActionEvent<Tag>): void {

    switch (event.action) {

      case 'edit':

        this.editTag(event.row);

        break;

      case 'delete':

        this.deleteTag(event.row._id);

        break;
    }
  }

  openAddTag(): void {

    console.log('Open Add Tag Modal');
  }

  editTag(tag: Tag): void {

    console.log('Edit Tag:', tag);
  }

  deleteTag(id: string): void {

    this.tagService.deleteTag(id)
      .subscribe({

        next: () => {

          this.loadTags();
        }
      });
  }
}