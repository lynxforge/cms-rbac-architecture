import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApplicationService } from '../../../apiservice/application.service';

export interface Application {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  resume: string;
  createdAt?: string;
}

@Component({
  selector: 'app-application',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './application.component.html',
  styleUrl: './application.component.scss'
})

export class ApplicationComponent implements OnChanges {

  @Input() careerId!: string;
  applications: Application[] = [];
  isLoading = false;
  errorMsg = '';

  constructor(private service: ApplicationService) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['careerId'] && this.careerId) {
      this.loadApplications();
    }
  }

  loadApplications(): void {
    this.isLoading = true;
    this.errorMsg = '';
    this.service.getByCareer(this.careerId).subscribe({
      next: (res: any) => {
        this.applications = res || [];
        this.isLoading = false;
      },
      error: (err: any) => {
        this.errorMsg = err?.error?.message || 'Failed to load applications';
        this.applications = [];
        this.isLoading = false;
      }
    });
  }

  getResumeUrl(resume: string): string {
    if (!resume) {
      return '';
    }

    return `http://192.168.0.122:4005/${resume}`;
  }

  trackByApplication(index: number, item: Application): string {
    return item._id;
  }

}