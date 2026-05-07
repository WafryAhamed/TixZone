import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../core/services/admin';

@Component({ selector: 'app-reports', standalone: false, template: `
<div class="max-w-7xl mx-auto px-4 py-12 animate-fade-in" *ngIf="!loading && reports">
  <div class="flex justify-between items-center mb-10">
    <div>
      <h1 class="text-4xl font-display font-black mb-2 flex items-center gap-3">
        <mat-icon class="text-blue-500" style="font-size:36px;width:36px;height:36px;">bar_chart</mat-icon>
        Platform Reports
      </h1>
      <p class="text-secondary-text font-medium">Revenue and user activity metrics</p>
    </div>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
    <div class="app-card p-8 bg-gradient-to-br from-primary to-[#FF9066] text-white">
      <div class="flex justify-between items-start mb-6"><div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur"><mat-icon>attach_money</mat-icon></div></div>
      <p class="text-sm font-bold uppercase tracking-widest text-white/80 mb-1">Total Platform Revenue</p>
      <p class="text-5xl font-display font-black">Rs. {{(reports.totalRevenue || 0).toFixed(2)}}</p>
    </div>
    <div class="app-card p-8 bg-gradient-to-br from-green-500 to-green-400 text-white">
      <div class="flex justify-between items-start mb-6"><div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur"><mat-icon>trending_up</mat-icon></div></div>
      <p class="text-sm font-bold uppercase tracking-widest text-white/80 mb-1">Total Tickets Sold</p>
      <p class="text-5xl font-display font-black">{{reports.ticketsSold || 0}}</p>
    </div>
  </div>

  <div class="app-card p-8">
    <h3 class="text-xl font-bold mb-6">Recent Sales Activity</h3>
    <div class="text-center py-10 text-muted-text" *ngIf="!reports.recentSales?.length">No recent sales data available.</div>
    <div class="space-y-4" *ngIf="reports.recentSales?.length">
       <div *ngFor="let sale of reports.recentSales" class="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
          <div class="flex items-center gap-4">
             <div class="w-10 h-10 bg-primary/10 text-primary rounded flex items-center justify-center"><mat-icon>local_activity</mat-icon></div>
             <div><p class="font-bold text-sm">{{sale.eventName}}</p><p class="text-xs text-muted-text">{{sale.date | date:'short'}}</p></div>
          </div>
          <p class="font-bold text-green-600">Rs. {{sale.amount?.toFixed(2)}}</p>
       </div>
    </div>
  </div>
</div>
<div *ngIf="loading" class="py-40 flex justify-center"><mat-spinner diameter="50"></mat-spinner></div>
` })
export class Reports implements OnInit {
  reports: any = null;
  loading = true;
  constructor(private adminService: AdminService) {}
  ngOnInit() {
    this.adminService.getReports().subscribe({
      next: (data) => { this.reports = data; this.loading = false; },
      error: () => this.loading = false
    });
  }
}
