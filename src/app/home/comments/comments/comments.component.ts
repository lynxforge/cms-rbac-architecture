// import { Component } from '@angular/core';
// import { CommentsModule } from '../comments.module';
// import { FormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';
// @Component({
//   selector: 'app-comments',
//   standalone: true,
//   imports: [
//     CommonModule,
//     FormsModule
//   ],
//   templateUrl: './comments.component.html',
//   styleUrl: './comments.component.scss'
// })
// export class CommentsComponent {
//  tabs = [
//     { label: 'All Comments', count: 34, key: 'all' },
//     { label: 'Pending', count: 21, key: 'pending' },
//     { label: 'Approved', count: 34, key: 'approved' },
//     { label: 'Mine', count: 3, key: 'mine' },
//   ];

//   activeTab = 'all';

//   comments = [
//     {
//       name: 'Benn Beckman',
//       email: 'benn@gmail.com',
//       comment: 'Behind every powerful app, seamless...',
//       post: 'Post Name..',
//       date: '2024/10/15 at 10:24 am',
//       status: 'Pending',
//       avatar: 'assets/avatar.png',
//     },
//     {
//       name: 'Benn Beckman',
//       email: 'benn@gmail.com',
//       comment: 'Behind every powerful app, seamless...',
//       post: 'Post Name..',
//       date: '2024/10/15 at 10:24 am',
//       status: 'Approved',
//       avatar: 'assets/avatar.png',
//     },
//       {
//       name: 'Benn Beckman',
//       email: 'benn@gmail.com',
//       comment: 'Behind every powerful app, seamless...',
//       post: 'Post Name..',
//       date: '2024/10/15 at 10:24 am',
//       status: 'Approved',
//       avatar: 'assets/avatar.png',
//     },
//       {
//       name: 'Benn Beckman',
//       email: 'benn@gmail.com',
//       comment: 'Behind every powerful app, seamless...',
//       post: 'Post Name..',
//       date: '2024/10/15 at 10:24 am',
//       status: 'Approved',
//       avatar: 'assets/avatar.png',
//     },
//       {
//       name: 'Benn Beckman',
//       email: 'benn@gmail.com',
//       comment: 'Behind every powerful app, seamless...',
//       post: 'Post Name..',
//       date: '2024/10/15 at 10:24 am',
//       status: 'Approved',
//       avatar: 'assets/avatar.png',
//     },
//       {
//       name: 'Benn Beckman',
//       email: 'benn@gmail.com',
//       comment: 'Behind every powerful app, seamless...',
//       post: 'Post Name..',
//       date: '2024/10/15 at 10:24 am',
//       status: 'Approved',
//       avatar: 'assets/avatar.png',
//     },
//       {
//       name: 'Benn Beckman',
//       email: 'benn@gmail.com',
//       comment: 'Behind every powerful app, seamless...',
//       post: 'Post Name..',
//       date: '2024/10/15 at 10:24 am',
//       status: 'Approved',
//       avatar: 'assets/avatar.png',
//     },
//       {
//       name: 'Benn Beckman',
//       email: 'benn@gmail.com',
//       comment: 'Behind every powerful app, seamless...',
//       post: 'Post Name..',
//       date: '2024/10/15 at 10:24 am',
//       status: 'Approved',
//       avatar: 'assets/avatar.png',
//     },
//       {
//       name: 'Benn Beckman',
//       email: 'benn@gmail.com',
//       comment: 'Behind every powerful app, seamless...',
//       post: 'Post Name..',
//       date: '2024/10/15 at 10:24 am',
//       status: 'Approved',
//       avatar: 'assets/avatar.png',
//     },
//        {
//       name: 'Benn Beckman',
//       email: 'benn@gmail.com',
//       comment: 'Behind every powerful app, seamless...',
//       post: 'Post Name..',
//       date: '2024/10/15 at 10:24 am',
//       status: 'Approved',
//       avatar: 'assets/avatar.png',
//     },
//   ];

//   setTab(tab: string) {
//     this.activeTab = tab;
//   }
//   toggleDropdown(item: any) {
//   // sirf ek hi dropdown open ho
//   this.comments.forEach(c => {
//     if (c !== item) c.open = false;
//   });
//   item.open = !item.open;
// }

// changeStatus(item: any, status: string) {
//   item.status = status;
//   item.open = false;
// }

// }
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Comment {
  name: string;
  email: string;
  comment: string;
  post: string;
  date: string;
  status: 'Pending' | 'Approved';
  avatar: string;
  open?: boolean;
}

@Component({
  selector: 'app-comments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './comments.component.html',
  styleUrl: './comments.component.scss'
})
export class CommentsComponent {
activeTab: string = 'all';

  tabs = [
    { key: 'all', label: 'All Comments', count: 34 },
    { key: 'pending', label: 'Pending', count: 21 },
    { key: 'approved', label: 'Approved', count: 34 },
    { key: 'mine', label: 'Mine', count: 3 }
  ];

  setActive(tabKey: string) {
    this.activeTab = tabKey;
    // yahan aap API call / filter logic laga sakte ho
  }
  // activeTab = 'all';

  comments: Comment[] = [
    {
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      comment: 'Behind every powerful app, seamless...',
      post: 'Post Name..',
      date: '2024/10/15 at 10:24 am',
      status: 'Pending',
      avatar: 'assets/avatar.png',
      open: false
    },
    {
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      comment: 'Behind every powerful app, seamless...',
      post: 'Post Name..',
      date: '2024/10/15 at 10:24 am',
      status: 'Pending',
      avatar: 'assets/avatar.png',
      open: false
    },
     {
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      comment: 'Behind every powerful app, seamless...',
      post: 'Post Name..',
      date: '2024/10/15 at 10:24 am',
      status: 'Pending',
      avatar: 'assets/avatar.png',
      open: false
    },
     {
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      comment: 'Behind every powerful app, seamless...',
      post: 'Post Name..',
      date: '2024/10/15 at 10:24 am',
      status: 'Pending',
      avatar: 'assets/avatar.png',
      open: false
    },
     {
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      comment: 'Behind every powerful app, seamless...',
      post: 'Post Name..',
      date: '2024/10/15 at 10:24 am',
      status: 'Pending',
      avatar: 'assets/avatar.png',
      open: false
    },
     {
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      comment: 'Behind every powerful app, seamless...',
      post: 'Post Name..',
      date: '2024/10/15 at 10:24 am',
      status: 'Approved',
      avatar: 'assets/avatar.png',
      open: false
    },
     {
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      comment: 'Behind every powerful app, seamless...',
      post: 'Post Name..',
      date: '2024/10/15 at 10:24 am',
      status: 'Approved',
      avatar: 'assets/avatar.png',
      open: false
    },
     {
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      comment: 'Behind every powerful app, seamless...',
      post: 'Post Name..',
      date: '2024/10/15 at 10:24 am',
      status: 'Approved',
      avatar: 'assets/avatar.png',
      open: false
    },
     {
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      comment: 'Behind every powerful app, seamless...',
      post: 'Post Name..',
      date: '2024/10/15 at 10:24 am',
      status: 'Approved',
      avatar: 'assets/avatar.png',
      open: false
    },
     {
      name: 'Benn Beckman',
      email: 'benn@gmail.com',
      comment: 'Behind every powerful app, seamless...',
      post: 'Post Name..',
      date: '2024/10/15 at 10:24 am',
      status: 'Approved',
      avatar: 'assets/avatar.png',
      open: false
    },
  ];

  toggleDropdown(item: Comment) {
    // ek time pe sirf ek dropdown open
    this.comments.forEach(c => {
      if (c !== item) c.open = false;
    });

    item.open = !item.open;
  }
  showDeleteModal = false;

  changeStatus(item: Comment, status: 'Pending' | 'Approved') {
    item.status = status;
    item.open = false;
  }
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
  currentPage: number = 2;
    pageSize: number = 10;
    totalPages: number = 3;
    pageNumbers: number[] = [1, 2, 3];
  
    totalResults: number = 125;
    showingNumber: number = 10;
  
    constructor(

) {
  this.updatePagedData();
}

  
    updatePagedData(): void {
    }
  
    changePage(page: number): void {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
        this.updatePagedData();
      }
    }
}

