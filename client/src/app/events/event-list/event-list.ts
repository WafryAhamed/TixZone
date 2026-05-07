import { Component, OnInit } from '@angular/core';
import { EventService } from '../../core/services/event';

@Component({
  selector: 'app-event-list',
  standalone: false,
  templateUrl: './event-list.html',
  styleUrl: './event-list.scss',
})
export class EventList implements OnInit {
  events: any[] = [];
  filteredEvents: any[] = [];
  loading = true;
  searchTerm: string = '';
  selectedCategory: string = 'All';
  categories: string[] = ['All', 'Music', 'Tech', 'Sports', 'Art', 'Food', 'Business'];

  constructor(private eventService: EventService) {}

  ngOnInit() {
    this.fetchEvents();
  }

  fetchEvents() {
    this.loading = true;
    this.eventService.getAllEvents().subscribe({
      next: (data) => {
        this.events = data;
        this.filteredEvents = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  applyFilter() {
    this.filteredEvents = this.events.filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                            event.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory = this.selectedCategory === 'All' || event.category === this.selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }
}

