import { Component, OnInit } from '@angular/core';
import { TicketService } from '../../core/services/ticket';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-scan-qr',
  standalone: false,
  templateUrl: './scan-qr.html',
  styleUrl: './scan-qr.scss',
})
export class ScanQr implements OnInit {
  ticketId: string = '';
  loading = false;
  scanResult: any = null;

  constructor(
    public ticketService: TicketService,
    public snackBar: MatSnackBar
  ) {}


  ngOnInit() {}

  validateTicket() {
    if (!this.ticketId) return;

    this.loading = true;
    this.scanResult = null;
    
    this.ticketService.validateTicket(this.ticketId).subscribe({
      next: (res) => {
        this.scanResult = { success: true, message: res.message, ticket: res.ticket };
        this.snackBar.open('Ticket Validated!', 'Close', { duration: 3000 });
        this.loading = false;
        this.ticketId = '';
      },
      error: (err) => {
        this.scanResult = { success: false, message: err.error.message || 'Validation failed' };
        this.snackBar.open(this.scanResult.message, 'Close', { duration: 3000 });
        this.loading = false;
      }
    });
  }
}

