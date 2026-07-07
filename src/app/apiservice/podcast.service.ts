import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Podcast {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  featureImage?: string;
  videoUrl?: string;
  duration?: number;
  isActive: boolean;
  status: 'Draft' | 'Published' | 'Scheduled';
  publishDate?: string;
  author?: { _id: string; name: string; email: string };
  categories?: { _id: string; name: string; slug: string }[];
  tags?: { _id: string; name: string; slug: string }[];
  createdBy?: { _id: string; name: string; email: string };
  createdAt: string;
  updatedAt: string;
}

export interface PodcastsResponse {
  total: number;
  page: number;
  totalPages: number;
  podcasts: Podcast[];
}

export interface PodcastFilters {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  isActive?: boolean;
}

@Injectable({ providedIn: 'root' })
export class PodcastService {
  private readonly api = `http://localhost:5000/api/admin/podcasts`;
  private readonly pubapi = `http://localhost:5000/api/admin/podcasts/public`;

  constructor(private http: HttpClient) {}

  getAll(filters: PodcastFilters = {}): Observable<PodcastsResponse> {
    let params = new HttpParams();
    if (filters.page)   params = params.set('page',  String(filters.page));
    if (filters.limit)  params = params.set('limit', String(filters.limit));
    if (filters.search) params = params.set('search', filters.search);
    if (filters.status) params = params.set('status', filters.status);
    if (filters.isActive !== undefined) {
      params = params.set('isActive', String(filters.isActive));
    }
    return this.http.get<PodcastsResponse>(this.api, { params });
  }

  getById(id: string): Observable<Podcast> {
    return this.http.get<Podcast>(`${this.api}/${id}`);
  }

  create(formData: FormData): Observable<{ message: string; podcast: Podcast }> {
    return this.http.post<{ message: string; podcast: Podcast }>(this.api, formData);
  }

  update(id: string, formData: FormData): Observable<{ message: string; podcast: Podcast }> {
    return this.http.put<{ message: string; podcast: Podcast }>(`${this.api}/${id}`, formData);
  }

  delete(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.api}/${id}`);
  }

  bulkDelete(ids: string[]): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.api}/bulk`, { body: { ids } });
  }

  getPublic(filters: { page?: number; limit?: number; search?: string } = {}): Observable<PodcastsResponse> {
    let params = new HttpParams();
    if (filters.page)   params = params.set('page',  String(filters.page));
    if (filters.limit)  params = params.set('limit', String(filters.limit));
    if (filters.search) params = params.set('search', filters.search);
    return this.http.get<PodcastsResponse>(this.pubapi, { params });
  }

  getPublicBySlug(slug: string): Observable<Podcast> {
    return this.http.get<Podcast>(`${this.pubapi}/${slug}`);
  }
}
