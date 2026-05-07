import { Component, OnInit } from '@angular/core';
import { EventService } from '../../core/services/event';
import { TicketService } from '../../core/services/ticket';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-organizer-dashboard',
  standalone: false,
  templateUrl: './organizer-dashboard.html',
  styleUrl: './organizer-dashboard.scss',
})
export class OrganizerDashboard implements OnInit {
  myEvents: any[] = [];
  loading = true;
  stats = {
    totalEvents: 0,
    totalTicketsSold: 0,
    totalRevenue: 0
  };

  constructor(
    public eventService: EventService,
    public ticketService: TicketService,
    public authService: AuthService
  ) {}


  ngOnInit() {
    this.fetchMyEvents();
  }

  fetchMyEvents() {
    this.loading = true;
    this.eventService.getAllEvents().subscribe({
      next: (data) => {
        const userId = this.authService.userValue._id;
        this.myEvents = data.filter(e => e.organizerId._id === userId);
        this.calculateStats();
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  calculateStats() {
    this.stats.totalEvents = this.myEvents.length;
    this.stats.totalTicketsSold = this.myEvents.reduce((acc, event) => {
      return acc + event.ticketTypes.reduce((tAcc: number, t: any) => tAcc + t.sold, 0);
    }, 0);
    this.stats.totalRevenue = this.myEvents.reduce((acc, event) => {
      return acc + event.ticketTypes.reduce((tAcc: number, t: any) => tAcc + (t.sold * t.price), 0);
    }, 0);
  }

  getSoldPercentage(event: any): number {
    const total = event.ticketTypes.reduce((acc: number, t: any) => acc + t.total, 0);
    const sold = event.ticketTypes.reduce((acc: number, t: any) => acc + t.sold, 0);
    if (!total) return 0;
    return (sold / total) * 100;
  }
}

