import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}

  getProfile(): Observable<any> {
    return this.http.get<any>(`${environment.apiUrl}/users/me`);
  }

  updateProfile(data: any): Observable<any> {
    return this.http.put<any>(`${environment.apiUrl}/users/me`, data);
  }

  changePassword(currentPassword: string, newPassword: string): Observable<any> {
    return this.http.put<any>(`${environment.apiUrl}/users/change-password`, {
      currentPassword,
      newPassword
    });
  }
}
