import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Form } from '@angular/forms';

@Injectable({
    providedIn: 'root'
})
export class MediaService {

    private api = 'http://localhost:5000/api/admin/media';

    constructor(private http: HttpClient) { }

    getAllMedia(): Observable<any> {
        return this.http.get<any>(this.api);
    }

    uploadMediaForm(formData: FormData): Observable<any> {
        return this.http.post<any>(this.api, formData);
    }

    uploadMedia(file: File): Observable<any> {
        const formData = new FormData();
        formData.append('image', file);

        return this.http.post<any>(this.api, formData);
    }

    deleteMedia(id: string, module: string): Observable<any> {
        return this.http.delete(`${this.api}/${id}`, {
            body: {
                id, module
            }
        });
    }

    updateMedia(id: string, file: File): Observable<any> {
        const formData = new FormData();
        formData.append('image', file);

        return this.http.put(`${this.api}/${id}`, formData);
    }

    renameMedia(id: string, title: string): Observable<any> {
        return this.http.patch(`${this.api}/${id}/rename`, {
            title
        });
    }
}