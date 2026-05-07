import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../core/services/admin';

@Component({ selector: 'app-system-stats', standalone: false, template: `
<div class="max-w-7xl mx-auto px-4 py-12 animate-fade-in" *ngIf="!loading && stats">
  <h1 class="text-4xl font-display font-black mb-2 flex items-center gap-3">
    <mat-icon class="text-primary" style="font-size:36px;width:36px;height:36px;">analytics</mat-icon>
    Detailed System Stats
  </h1>
  <p class="text-secondary-text font-medium mb-10">In-depth platform metrics</p>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div class="app-card p-6">
      <h3 class="text-lg font-bold mb-4 border-b border-gray-100 pb-2">Users Breakdown</h3>
      <div class="space-y-4">
        <div class="flex justify-between items-center"><span class="text-secondary-text">Total Accounts</span><span class="font-bold">{{stats.activeUsers + stats.activeOrganizers + 1}}</span></div>
        <div class="flex justify-between items-center"><span class="text-secondary-text">Regular Users</span><span class="font-bold">{{stats.activeUsers}}</span></div>
        <div class="flex justify-between items-center"><span class="text-secondary-text">Organizers</span><span class="font-bold">{{stats.activeOrganizers}}</span></div>
      </div>
    </div>
    <div class="app-card p-6">
      <h3 class="text-lg font-bold mb-4 border-b border-gray-100 pb-2">Platform Metrics</h3>
      <div class="space-y-4">
        <div class="flex justify-between items-center"><span class="text-secondary-text">Total Events Created</span><span class="font-bold">{{stats.totalEvents}}</span></div>
        <div class="flex justify-between items-center"><span class="text-secondary-text">Total Tickets Sold</span><span class="font-bold">{{stats.totalTicketsSold}}</span></div>
        <div class="flex justify-between items-center"><span class="text-secondary-text">System Status</span><span class="px-2 py-0.5 bg-green-50 text-green-600 rounded text-xs font-bold uppercase tracking-wider">Online</span></div>
      </div>
    </div>
  </div>
</div>
<div *ngIf="loading" class="py-40 flex justify-center"><mat-spinner diameter="50"></mat-spinner></div>
` })
export class SystemStats implements OnInit {
  stats: any = null;
  loading = true;
  constructor(private adminService: AdminService) {}
  ngOnInit() {
    this.adminService.getStats().subscribe({
      next: (d) => { this.stats = d; this.loading = false; },
      error: () => this.loading = false
    });
  }
}
