import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';


export interface Country {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class CountryService {
    private apiUrl = environment.apiUrl;
  private http = inject(HttpClient);

   getCountries(): Observable<any> {
   return this.http.get<any>(`${this.apiUrl}countries`);
  }
  
 createCountry(data: { name: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}countries`, data);
  }

   updateCountry(id: number, data: { name: string }): Observable<any> {
    return this.http.put(`${this.apiUrl}countries/${id}`, data);
  }
  
 deleteCountry(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}countries/${id}`);
  }
}
