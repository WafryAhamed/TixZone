import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from '../../core/services/event';

@Component({ selector: 'app-seat-selection', standalone: false, templateUrl: './seat-selection.html', styleUrl: './seat-selection.scss' })
export class SeatSelection implements OnInit {
  event: any = null;
  loading = true;
  rows = ['A','B','C','D','E','F','G','H'];
  seatsPerRow = 12;
  seats: any[][] = [];
  selectedSeats: string[] = [];
  selectedType: string = '';

  constructor(private route: ActivatedRoute, private router: Router, private eventService: EventService) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.eventService.getEventById(id).subscribe({
      next: (e) => {
        this.event = e;
        if (e.ticketTypes?.length) this.selectedType = e.ticketTypes[0].type;
        this.generateSeats();
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  generateSeats() {
    this.seats = this.rows.map((row, ri) => {
      return Array.from({length: this.seatsPerRow}, (_, ci) => {
        const id = `${row}${ci + 1}`;
        const taken = Math.random() < 0.25;
        let tier = 'standard';
        if (ri < 2) tier = 'vip';
        else if (ri < 4) tier = 'gold';
        else if (ri < 6) tier = 'silver';
        else tier = 'bronze';
        return { id, row, col: ci + 1, taken, tier, selected: false };
      });
    });
  }

  toggleSeat(seat: any) {
    if (seat.taken) return;
    seat.selected = !seat.selected;
    if (seat.selected) { this.selectedSeats.push(seat.id); }
    else { this.selectedSeats = this.selectedSeats.filter(s => s !== seat.id); }
  }

  getTierClass(seat: any) {
    if (seat.selected) return 'seat-selected';
    if (seat.taken) return 'seat-taken';
    return `seat-${seat.tier}`;
  }

  proceed() {
    this.router.navigate(['/tickets/buy', this.event._id], {
      queryParams: { seats: this.selectedSeats.join(','), type: this.selectedType }
    });
  }
}
