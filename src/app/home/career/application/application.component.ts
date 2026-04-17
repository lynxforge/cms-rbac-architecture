import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApplicationService } from '../../../apiservice/application.service';

@Component({
  selector: 'app-application',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './application.component.html',
  styleUrl: './application.component.scss'
})
export class ApplicationComponent implements OnInit {

  @Input() careerId!: string;
  applications: any[] = [];
  isLoading = false;

  constructor(private service: ApplicationService) {}

  ngOnInit() {
    this.loadApplications();
  }

  loadApplications() {
    this.isLoading = true;

    this.service.getByCareer(this.careerId).subscribe({
      next: (res: any) => {
        this.applications = res;
        this.isLoading = false;
      },
      error: () => {
        this.applications = [];
        this.isLoading = false;
      }
    });
  }
}