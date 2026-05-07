import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../core/services/admin';

@Component({ selector: 'app-manage-tickets', standalone: false, template: `
<div class="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
  <div class="flex justify-between items-center mb-10">
    <div>
      <h1 class="text-4xl font-display font-black mb-2 flex items-center gap-3">
        <mat-icon class="text-amber-500" style="font-size:36px;width:36px;height:36px;">local_activity</mat-icon>
        Manage Tickets
      </h1>
      <p class="text-secondary-text font-medium">Global view of all platform tickets</p>
    </div>
  </div>

  <div class="app-card overflow-hidden" *ngIf="!loading">
    <div class="overflow-x-auto">
      <table mat-table [dataSource]="tickets" class="w-full">
        <ng-container matColumnDef="id"><th mat-header-cell *matHeaderCellDef class="font-black text-muted-text uppercase text-xs tracking-wider">Ticket ID</th><td mat-cell *matCellDef="let t" class="font-bold py-4 text-xs">{{t._id}}</td></ng-container>
        <ng-container matColumnDef="event"><th mat-header-cell *matHeaderCellDef class="font-black text-muted-text uppercase text-xs tracking-wider">Event</th><td mat-cell *matCellDef="let t" class="text-secondary-text font-bold truncate max-w-[150px]">{{t.eventId?.title}}</td></ng-container>
        <ng-container matColumnDef="user"><th mat-header-cell *matHeaderCellDef class="font-black text-muted-text uppercase text-xs tracking-wider">User</th><td mat-cell *matCellDef="let t" class="text-secondary-text">{{t.userId?.name || 'Unknown'}}</td></ng-container>
        <ng-container matColumnDef="price"><th mat-header-cell *matHeaderCellDef class="font-black text-muted-text uppercase text-xs tracking-wider">Price</th><td mat-cell *matCellDef="let t" class="font-bold text-green-600">Rs. {{t.totalPrice?.toFixed(2)}}</td></ng-container>
        <ng-container matColumnDef="status"><th mat-header-cell *matHeaderCellDef class="font-black text-muted-text uppercase text-xs tracking-wider">Used</th><td mat-cell *matCellDef="let t">
          <mat-icon [class]="t.used ? 'text-green-500' : 'text-gray-300'">{{t.used ? 'check_circle' : 'circle'}}</mat-icon>
        </td></ng-container>

        <tr mat-header-row *matHeaderRowDef="['id','event','user','price','status']" class="bg-gray-50"></tr>
        <tr mat-row *matRowDef="let row; columns: ['id','event','user','price','status']" class="hover:bg-primary/5 transition-colors"></tr>
      </table>
    </div>
  </div>

  <div *ngIf="loading" class="py-20 flex justify-center"><mat-spinner diameter="50"></mat-spinner></div>
</div>
` })
export class ManageTickets implements OnInit {
  tickets: any[] = [];
  loading = true;

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.adminService.getAllTickets().subscribe({
      next: (data) => { this.tickets = data; this.loading = false; },
      error: () => this.loading = false
    });
  }
}
