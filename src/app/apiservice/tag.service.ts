import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class TagService {
    api = 'http://localhost:5000/api/admin/tags';

    constructor(private http: HttpClient) { }

    getAllTags() {
        return this.http.get<any[]>(this.api);
    }
}
