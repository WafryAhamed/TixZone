import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../core/services/admin';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({ selector: 'app-admin-manage-events', standalone: false, template: `
<div class="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
  <div class="flex justify-between items-center mb-10">
    <div>
      <h1 class="text-4xl font-display font-black mb-2 flex items-center gap-3">
        <mat-icon class="text-green-500" style="font-size:36px;width:36px;height:36px;">event</mat-icon>
        Manage Events
      </h1>
      <p class="text-secondary-text font-medium">Global view of all platform events</p>
    </div>
  </div>

  <div class="app-card overflow-hidden" *ngIf="!loading">
    <div class="overflow-x-auto">
      <table mat-table [dataSource]="events" class="w-full">
        <ng-container matColumnDef="title"><th mat-header-cell *matHeaderCellDef class="font-black text-muted-text uppercase text-xs tracking-wider">Title</th><td mat-cell *matCellDef="let e" class="font-bold py-4 truncate max-w-[200px]">{{e.title}}</td></ng-container>
        <ng-container matColumnDef="organizer"><th mat-header-cell *matHeaderCellDef class="font-black text-muted-text uppercase text-xs tracking-wider">Organizer</th><td mat-cell *matCellDef="let e" class="text-secondary-text">{{e.organizerId?.name || 'Unknown'}}</td></ng-container>
        <ng-container matColumnDef="date"><th mat-header-cell *matHeaderCellDef class="font-black text-muted-text uppercase text-xs tracking-wider">Date</th><td mat-cell *matCellDef="let e" class="text-secondary-text">{{e.date | date:'shortDate'}}</td></ng-container>
        <ng-container matColumnDef="status"><th mat-header-cell *matHeaderCellDef class="font-black text-muted-text uppercase text-xs tracking-wider">Status</th><td mat-cell *matCellDef="let e">
          <span class="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-bold uppercase tracking-wider">{{e.status || 'published'}}</span>
        </td></ng-container>
        <ng-container matColumnDef="actions"><th mat-header-cell *matHeaderCellDef class="font-black text-muted-text uppercase text-xs tracking-wider text-right">Actions</th><td mat-cell *matCellDef="let e" class="text-right">
          <button mat-icon-button (click)="deleteEvent(e._id)" matTooltip="Force Delete Event" class="text-red-400 hover:bg-red-50"><mat-icon>delete_outline</mat-icon></button>
        </td></ng-container>

        <tr mat-header-row *matHeaderRowDef="['title','organizer','date','status','actions']" class="bg-gray-50"></tr>
        <tr mat-row *matRowDef="let row; columns: ['title','organizer','date','status','actions']" class="hover:bg-primary/5 transition-colors"></tr>
      </table>
    </div>
  </div>

  <div *ngIf="loading" class="py-20 flex justify-center"><mat-spinner diameter="50"></mat-spinner></div>
</div>
` })
export class AdminManageEvents implements OnInit {
  events: any[] = [];
  loading = true;

  constructor(private adminService: AdminService, private snackBar: MatSnackBar) {}

  ngOnInit() { this.fetchEvents(); }

  fetchEvents() {
    this.loading = true;
    this.adminService.getAllEvents().subscribe({
      next: (data) => { this.events = data; this.loading = false; },
      error: () => this.loading = false
    });
  }

  deleteEvent(id: string) {
    if (confirm('Are you sure you want to FORCE delete this event?')) {
      this.adminService.deleteEvent(id).subscribe({
        next: () => { this.snackBar.open('Event deleted', 'Close', { duration: 3000 }); this.fetchEvents(); },
        error: () => this.snackBar.open('Error deleting event', 'Close', { duration: 3000 })
      });
    }
  }
}
