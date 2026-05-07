import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  constructor(private http: HttpClient) {}

  getStats(): Observable<any> {
    return this.http.get<any>(`${environment.apiUrl}/admin/stats`);
  }

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/admin/users`);
  }

  getAllEvents(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/admin/events`);
  }

  getAllTickets(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/admin/tickets`);
  }

  getReports(): Observable<any> {
    return this.http.get<any>(`${environment.apiUrl}/admin/reports`);
  }

  approveOrganizer(id: string): Observable<any> {
    return this.http.put<any>(`${environment.apiUrl}/admin/approve-organizer/${id}`, {});
  }

  updateUserRole(id: string, role: string): Observable<any> {
    return this.http.put<any>(`${environment.apiUrl}/admin/update-role/${id}`, { role });
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete<any>(`${environment.apiUrl}/admin/delete-user/${id}`);
  }

  deleteEvent(id: string): Observable<any> {
    return this.http.delete<any>(`${environment.apiUrl}/admin/events/${id}`);
  }
}
