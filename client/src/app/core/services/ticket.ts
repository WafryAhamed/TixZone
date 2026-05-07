import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TicketService {
  constructor(private http: HttpClient) {}

  purchaseTicket(data: any): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/tickets/purchase`, data);
  }

  getMyTickets(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/tickets/my`);
  }

  getEventTickets(eventId: string): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/tickets/event/${eventId}`);
  }

  downloadPdf(ticketId: string): Observable<Blob> {
    return this.http.get(`${environment.apiUrl}/tickets/pdf/${ticketId}`, {
      responseType: 'blob'
    });
  }

  validateTicket(ticketId: string): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/tickets/validate`, { ticketId });
  }
}
