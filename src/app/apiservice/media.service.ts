import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class MediaService {

    private api = 'http://localhost:5000/api/admin/media';

    constructor(private http: HttpClient) { }

    getAllMedia(): Observable<any> {
        return this.http.get(this.api);
    }

    uploadMedia(file: File): Observable<any> {
        const formData = new FormData();
        formData.append('image', file);

        return this.http.post(this.api, formData);
    }

    deleteMedia(id: string): Observable<any> {
        return this.http.delete(`${this.api}/${id}`);
    }

    updateMedia(id: string, file: File): Observable<any> {
        const formData = new FormData();
        formData.append('image', file);

        return this.http.put(`${this.api}/${id}`, formData);
    }
}