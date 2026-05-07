import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  constructor(private http: HttpClient) {}

  getAllEvents(params?: any): Observable<any[]> {
    let queryString = '';
    if (params) {
      const parts: string[] = [];
      if (params.search) parts.push(`search=${encodeURIComponent(params.search)}`);
      if (params.category && params.category !== 'All') parts.push(`category=${encodeURIComponent(params.category)}`);
      if (params.location) parts.push(`location=${encodeURIComponent(params.location)}`);
      if (parts.length) queryString = '?' + parts.join('&');
    }
    return this.http.get<any[]>(`${environment.apiUrl}/events${queryString}`);
  }

  getEventById(id: string): Observable<any> {
    return this.http.get<any>(`${environment.apiUrl}/events/${id}`);
  }

  getMyEvents(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/events/organizer/my`);
  }

  createEvent(eventData: any): Observable<any> {
    const formData = new FormData();
    for (const key in eventData) {
      if (eventData[key] === null || eventData[key] === undefined) continue;
      if (key === 'ticketTypes') {
        formData.append(key, JSON.stringify(eventData[key]));
      } else {
        formData.append(key, eventData[key]);
      }
    }
    return this.http.post<any>(`${environment.apiUrl}/events`, formData);
  }

  updateEvent(id: string, eventData: any): Observable<any> {
    const formData = new FormData();
    for (const key in eventData) {
      if (eventData[key] === null || eventData[key] === undefined) continue;
      if (key === 'ticketTypes') {
        formData.append(key, JSON.stringify(eventData[key]));
      } else {
        formData.append(key, eventData[key]);
      }
    }
    return this.http.put<any>(`${environment.apiUrl}/events/${id}`, formData);
  }

  deleteEvent(id: string): Observable<any> {
    return this.http.delete<any>(`${environment.apiUrl}/events/${id}`);
  }
}
