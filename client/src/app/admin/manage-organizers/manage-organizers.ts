import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../core/services/admin';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({ selector: 'app-manage-organizers', standalone: false, template: `
<div class="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
  <div class="flex justify-between items-center mb-10">
    <div>
      <h1 class="text-4xl font-display font-black mb-2 flex items-center gap-3">
        <mat-icon class="text-purple-500" style="font-size:36px;width:36px;height:36px;">business_center</mat-icon>
        Manage Organizers
      </h1>
      <p class="text-secondary-text font-medium">Review and approve organizer accounts</p>
    </div>
  </div>

  <div class="app-card overflow-hidden" *ngIf="!loading">
    <div class="overflow-x-auto">
      <table mat-table [dataSource]="organizers" class="w-full">
        <ng-container matColumnDef="name"><th mat-header-cell *matHeaderCellDef class="font-black text-muted-text uppercase text-xs tracking-wider">Name</th><td mat-cell *matCellDef="let u" class="font-bold py-4">{{u.name}}</td></ng-container>
        <ng-container matColumnDef="email"><th mat-header-cell *matHeaderCellDef class="font-black text-muted-text uppercase text-xs tracking-wider">Email</th><td mat-cell *matCellDef="let u" class="text-secondary-text">{{u.email}}</td></ng-container>
        <ng-container matColumnDef="status"><th mat-header-cell *matHeaderCellDef class="font-black text-muted-text uppercase text-xs tracking-wider">Status</th><td mat-cell *matCellDef="let u">
          <span *ngIf="u.isApprovedOrganizer" class="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-bold uppercase tracking-wider">Approved</span>
          <span *ngIf="!u.isApprovedOrganizer" class="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-xs font-bold uppercase tracking-wider">Pending</span>
        </td></ng-container>
        <ng-container matColumnDef="actions"><th mat-header-cell *matHeaderCellDef class="font-black text-muted-text uppercase text-xs tracking-wider text-right">Actions</th><td mat-cell *matCellDef="let u" class="text-right">
          <button *ngIf="!u.isApprovedOrganizer" mat-flat-button class="rounded font-bold px-4 text-xs" style="background-color:#4CAF50;color:#fff" (click)="approve(u._id)">Approve</button>
        </td></ng-container>

        <tr mat-header-row *matHeaderRowDef="['name','email','status','actions']" class="bg-gray-50"></tr>
        <tr mat-row *matRowDef="let row; columns: ['name','email','status','actions']" class="hover:bg-primary/5 transition-colors"></tr>
      </table>
    </div>
  </div>

  <div *ngIf="loading" class="py-20 flex justify-center"><mat-spinner diameter="50"></mat-spinner></div>
</div>
` })
export class ManageOrganizers implements OnInit {
  organizers: any[] = [];
  loading = true;

  constructor(private adminService: AdminService, private snackBar: MatSnackBar) {}

  ngOnInit() { this.fetchOrganizers(); }

  fetchOrganizers() {
    this.loading = true;
    this.adminService.getUsers().subscribe({
      next: (data) => {
        this.organizers = data.filter((u: any) => u.role === 'organizer');
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  approve(id: string) {
    this.adminService.approveOrganizer(id).subscribe({
      next: () => { this.snackBar.open('Organizer approved', 'Close', { duration: 3000 }); this.fetchOrganizers(); },
      error: () => this.snackBar.open('Error approving organizer', 'Close', { duration: 3000 })
    });
  }
}
