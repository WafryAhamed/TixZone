import { Component, OnInit } from '@angular/core';
import { EventService } from '../../core/services/event';
import { TicketService } from '../../core/services/ticket';

@Component({ selector: 'app-view-sales', standalone: false, templateUrl: './view-sales.html', styleUrl: './view-sales.scss' })
export class ViewSales implements OnInit {
  events: any[] = [];
  selectedEvent: any = null;
  tickets: any[] = [];
  loading = true;
  loadingTickets = false;
  totalRevenue = 0;
  totalSold = 0;

  constructor(private eventService: EventService, private ticketService: TicketService) {}

  ngOnInit() {
    this.eventService.getMyEvents().subscribe({
      next: (data) => {
        this.events = data;
        this.computeTotals();
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  computeTotals() {
    this.totalRevenue = 0;
    this.totalSold = 0;
    this.events.forEach(e => {
      e.ticketTypes?.forEach((t: any) => {
        this.totalSold += (t.sold || 0);
        this.totalRevenue += (t.sold || 0) * (t.price || 0);
      });
    });
  }

  selectEvent(event: any) {
    this.selectedEvent = event;
    this.loadingTickets = true;
    this.ticketService.getEventTickets(event._id).subscribe({
      next: (data) => { this.tickets = data; this.loadingTickets = false; },
      error: () => this.loadingTickets = false
    });
  }

  getEventRevenue(event: any): number {
    return (event.ticketTypes || []).reduce((acc: number, t: any) => acc + (t.sold || 0) * (t.price || 0), 0);
  }
}
