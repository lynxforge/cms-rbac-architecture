import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
selector: 'app-all-users',
standalone: true,
imports: [CommonModule],
templateUrl: './all-users.component.html',
styleUrls: ['./all-users.component.scss']
})
export class AllUsersComponent {
users = [
  
    {
      name: 'Benn Beckman',
      username: 'EMP1001',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      role: 'Employee',
      status: 'Active',
     
    },
    {
      name: 'Benn Beckman',
      username: 'EMP1001',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      role: 'Intern',
      status: 'Inactive',
     
    },
    {
      name: 'Benn Beckman',
      username: 'EMP1001',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      role: 'Admin',
      status: 'Active',
     
    },
      {
      name: 'Benn Beckman',
      username: 'EMP1001',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      role: 'Intern',
      status: 'Inactive',
     
    },
      {
      name: 'Benn Beckman',
      username: 'EMP1001',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      role: 'Intern',
      status: 'Inactive',
     
    },
      {
      name: 'Benn Beckman',
      username: 'EMP1001',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      role: 'Intern',
      status: 'Inactive',
     
    },
      {
      name: 'Benn Beckman',
      username: 'EMP1001',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      role: 'Intern',
      status: 'Inactive',
     
    },
      {
      name: 'Benn Beckman',
      username: 'EMP1001',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      role: 'Intern',
      status: 'Inactive',
     
    },
      {
      name: 'Benn Beckman',
      username: 'EMP1001',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      role: 'Intern',
      status: 'Inactive',
     
    },
      {
      name: 'Benn Beckman',
      username: 'EMP1001',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      role: 'Intern',
      status: 'Inactive',
     
    },
  ];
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




