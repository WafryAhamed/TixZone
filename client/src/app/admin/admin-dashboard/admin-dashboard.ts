import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../core/services/admin';
@Component({ selector: 'app-admin-dashboard', standalone: false, templateUrl: './admin-dashboard.html', styleUrl: './admin-dashboard.scss' })
export class AdminDashboard implements OnInit {
  stats: any = null;
  loading = true;
  constructor(private adminService: AdminService) {}
  ngOnInit() {
    this.adminService.getStats().subscribe({ next: (d) => { this.stats = d; this.loading = false; }, error: () => this.loading = false });
  }
}
