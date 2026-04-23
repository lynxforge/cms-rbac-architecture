import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CareerService } from '../../../apiservice/career.service';

@Component({
  selector: 'app-career-grid',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './career-grid.component.html',
  styleUrl: './career-grid.component.scss'
})
export class CareerGridComponent implements OnInit {

  careers: any[] = [];
  isLoading = false;
  errorMsg = '';

  constructor(private service: CareerService) {}

  ngOnInit() {
    this.isLoading = true;
    this.service.getAll().subscribe({
      next: (res: any) => {
        this.careers = res.careers || res;
        this.isLoading = false;
      },
      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Failed to load careers';
        this.isLoading = false;
      }
    });
  }
}