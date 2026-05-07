import { Component, OnInit } from '@angular/core';
import { TicketService } from '../../core/services/ticket';
import { MatSnackBar } from '@angular/material/snack-bar';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-my-tickets',
  standalone: false,
  templateUrl: './my-tickets.html',
  styleUrl: './my-tickets.scss',
})
export class MyTickets implements OnInit {
  tickets: any[] = [];
  loading = true;

  constructor(
    public ticketService: TicketService,
    public snackBar: MatSnackBar
  ) {}


  ngOnInit() {
    this.fetchTickets();
  }

  fetchTickets() {
    this.loading = true;
    this.ticketService.getMyTickets().pipe(
      finalize(() => {
        this.loading = false;
        console.log('Ticket fetch completed');
      })
    ).subscribe({
      next: (data) => {
        this.tickets = data;
      },
      error: (err) => {
        console.error('Error fetching tickets:', err);
        this.snackBar.open('Error loading your tickets', 'Close', { duration: 3000 });
      }
    });
  }

  downloadPdf(ticket: any) {
    this.ticketService.downloadPdf(ticket._id).subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `ticket-${ticket.eventId.title}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        this.snackBar.open('Error downloading PDF', 'Close', { duration: 3000 });
      }
    });
  }
}

