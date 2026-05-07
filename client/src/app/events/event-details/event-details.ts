import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EventService } from '../../core/services/event';
import { AuthService } from '../../core/services/auth';
import { TicketService } from '../../core/services/ticket';
import { MatSnackBar } from '@angular/material/snack-bar';
import { finalize } from 'rxjs';


@Component({
  selector: 'app-event-details',
  standalone: false,
  templateUrl: './event-details.html',
  styleUrl: './event-details.scss',
})
export class EventDetails implements OnInit {
  public event: any;
  public loading = true;
  public currentUser: any;

  constructor(
    public route: ActivatedRoute,
    public eventService: EventService,
    public authService: AuthService,
    public ticketService: TicketService,
    public snackBar: MatSnackBar
  ) {
    this.authService.user.subscribe(x => this.currentUser = x);
  }


  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.fetchEvent(id);
    }
  }

  fetchEvent(id: string) {
    console.log('Fetching event details for ID:', id);
    this.loading = true;
    this.eventService.getEventById(id).pipe(
      finalize(() => {
        this.loading = false;
        console.log('Event fetch completed, loading set to false');
      })
    ).subscribe({
      next: (data) => {
        console.log('Event data received:', data);
        this.event = data;
      },
      error: (err) => {
        console.error('Error fetching event:', err);
        this.snackBar.open('Error loading event details', 'Close', { duration: 3000 });
      }
    });
  }

  getAvailabilityPercentage(type: any): number {
     if(!type.total) return 0;
     return (type.sold / type.total) * 100;
  }
}

