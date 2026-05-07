import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TicketService } from '../../core/services/ticket';
import { EventService } from '../../core/services/event';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-buy-ticket',
  standalone: false,
  templateUrl: './buy-ticket.html',
  styleUrl: './buy-ticket.scss',
})
export class BuyTicket implements OnInit {
  event: any;
  ticketType: string = '';
  loading = true;
  buying = false;
  seats: string[] = [];
  quantity: number = 1;

  constructor(
    public route: ActivatedRoute,
    public router: Router,
    public ticketService: TicketService,
    public eventService: EventService,
    private snackBar: MatSnackBar
  ) {}


  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.ticketType = this.route.snapshot.queryParams['type'];
    const seatsStr = this.route.snapshot.queryParams['seats'];
    if (seatsStr) {
      this.seats = seatsStr.split(',');
      this.quantity = this.seats.length;
    }
    
    if (id) {
      this.fetchEvent(id);
    }
  }

  fetchEvent(id: string) {
    this.eventService.getEventById(id).subscribe({
      next: (data) => {
        this.event = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  getTicketPrice(): number {
    if (!this.event) return 0;
    const type = this.event.ticketTypes.find((t: any) => t.type === this.ticketType);
    return (type ? type.price : 0) * this.quantity;
  }

  confirmPurchase() {
    this.buying = true;
    this.ticketService.purchaseTicket({ eventId: this.event._id, ticketType: this.ticketType, quantity: this.quantity, seatNumbers: this.seats }).subscribe({
      next: () => {
        this.buying = false;
        this.snackBar.open('Ticket purchased successfully!', 'Close', { duration: 5000 });
        this.router.navigate(['/tickets/my']);
      },
      error: (err) => {
        this.buying = false;
        this.snackBar.open(err.error.message || 'Purchase failed', 'Close', { duration: 5000 });
      }
    });
  }
}

