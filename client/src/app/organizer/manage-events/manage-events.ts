import { Component, OnInit } from '@angular/core';
import { EventService } from '../../core/services/event';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({ selector: 'app-manage-events', standalone: false, templateUrl: './manage-events.html', styleUrl: './manage-events.scss' })
export class ManageEvents implements OnInit {
  events: any[] = [];
  loading = true;

  constructor(private eventService: EventService, private snackBar: MatSnackBar, private router: Router) {}

  ngOnInit() { this.fetchEvents(); }

  fetchEvents() {
    this.loading = true;
    this.eventService.getMyEvents().subscribe({
      next: (data) => { this.events = data; this.loading = false; },
      error: () => this.loading = false
    });
  }

  editEvent(id: string) {
    this.router.navigate(['/organizer/create-event'], { queryParams: { edit: id } });
  }

  deleteEvent(id: string) {
    if (confirm('Are you sure you want to delete this event? This cannot be undone.')) {
      this.eventService.deleteEvent(id).subscribe({
        next: () => { this.snackBar.open('Event deleted!', 'Close', { duration: 3000 }); this.fetchEvents(); },
        error: () => this.snackBar.open('Error deleting event', 'Close', { duration: 3000 })
      });
    }
  }

  getStatus(event: any) { return event.status || 'published'; }
  getStatusColor(status: string) {
    switch(status) {
      case 'published': return 'bg-green-50 text-green-600';
      case 'draft': return 'bg-amber-50 text-amber-600';
      case 'cancelled': return 'bg-red-50 text-red-600';
      default: return 'bg-gray-50 text-gray-600';
    }
  }
}
