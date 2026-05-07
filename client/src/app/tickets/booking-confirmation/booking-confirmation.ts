import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TicketService } from '../../core/services/ticket';

@Component({ selector: 'app-booking-confirmation', standalone: false, templateUrl: './booking-confirmation.html', styleUrl: './booking-confirmation.scss' })
export class BookingConfirmation implements OnInit {
  ticket: any = null;
  loading = true;

  constructor(private route: ActivatedRoute, private ticketService: TicketService, private router: Router) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    // The ticket data would normally come from a state or be fetched
    // For now we'll look for it in the my tickets list
    this.ticketService.getMyTickets().subscribe({
      next: (tickets) => {
        this.ticket = tickets.find((t: any) => t._id === id) || tickets[0];
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  downloadPdf() {
    if (!this.ticket) return;
    this.ticketService.downloadPdf(this.ticket._id).subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = `tixzone-ticket-${this.ticket._id}.pdf`;
        a.click(); window.URL.revokeObjectURL(url);
      }
    });
  }
}
