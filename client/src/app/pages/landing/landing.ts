import { Component, OnInit } from '@angular/core';
import { EventService } from '../../core/services/event';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-landing',
  standalone: false,
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class Landing implements OnInit {
  featuredEvents: any[] = [];
  loading = true;
  currentUser: any;

  stats = { events: 150, users: 5000, tickets: 25000 };

  constructor(private eventService: EventService, private authService: AuthService) {
    this.authService.user.subscribe(u => this.currentUser = u);
  }

  ngOnInit() {
    this.eventService.getAllEvents().subscribe({
      next: (data) => {
        this.featuredEvents = data.slice(0, 6);
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }
}
