import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';


interface FAQ {
  question: string;
  answer: string;
  page: string;
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-faqs',
  standalone: true,
  imports: [CommonModule,
 FormsModule,
 MatTableModule,
 MatButtonModule,
 MatIconModule,
  ],
  templateUrl: './faqs.component.html',
  styleUrls: ['./faqs.component.scss']
})
export class FaqsComponent {
   rows = [
    { title1: 'Behind every powerful app, seamless website..', title2: 'Behind every powerful app, seamless website..', page: 'Home', status: 'Inactive' },
    { title1: 'Behind every powerful app, seamless website..', title2: 'Behind every powerful app, seamless website..', page: 'Services', status: 'Inactive' },
    { title1: 'Behind every powerful app, seamless website..', title2: 'Behind every powerful app, seamless website..', page: 'Service - Web Development', status: 'Inactive' },
    { title1: 'Behind every powerful app, seamless website..', title2: 'Behind every powerful app, seamless website..', page: 'Service - App Development', status: 'Inactive' },
    { title1: 'Behind every powerful app, seamless website..', title2: 'Behind every powerful app, seamless website..', page: 'Service - Business Intelligence', status: 'Inactive' },
    { title1: 'Behind every powerful app, seamless website..', title2: 'Behind every powerful app, seamless website..', page: 'Service - Digital Marketing', status: 'Active' },
    { title1: 'Behind every powerful app, seamless website..', title2: 'Behind every powerful app, seamless website..', page: 'About', status: 'Active' },
    { title1: 'Behind every powerful app, seamless website..', title2: 'Behind every powerful app, seamless website..', page: 'Blogs Detail', status: 'Active' },
    { title1: 'Behind every powerful app, seamless website..', title2: 'Behind every powerful app, seamless website..', page: 'Podcast', status: 'Active' },
    { title1: 'Behind every powerful app, seamless website..', title2: 'Behind every powerful app, seamless website..', page: 'Client Insight', status: 'Active' },
  ];

  statusList = ['Active', 'Inactive'];
  showDeleteModal = false;
   onView() {
    console.log('View clicked');
  }

  onEdit() {
    console.log('Edit clicked');
  }

  onDeleteClick() {
    this.showDeleteModal = true;
  }
  
openDetailsModal(row: any) {
  console.log("Details modal open:", row);
}
openEditModal(row: any) {
  console.log("Edit modal opened:", row);
}
// pagedData: CustomComponent[] = [];
  
    currentPage: number = 2;
    pageSize: number = 10;
    totalPages: number = 3;
    pageNumbers: number[] = [1, 2, 3];
  
    totalResults: number = 125;
    showingNumber: number = 10;
  
    // constructor(private dialog: MatDialog) {
    //   this.updatePagedData();
    // }
    constructor(
  // private router: Router,
  // private dialog: MatDialog
) {
  this.updatePagedData();
}

  
    updatePagedData(): void {
      // this.pagedData = this.dataSource.data.slice(0, this.pageSize);
    }
  
    changePage(page: number): void {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
        this.updatePagedData();
        // this.selection.clear();
      }
    }

}



