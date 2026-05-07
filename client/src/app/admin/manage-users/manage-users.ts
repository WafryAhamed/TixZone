import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../core/services/admin';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({ selector: 'app-manage-users', standalone: false, templateUrl: './manage-users.html', styleUrl: './manage-users.scss' })
export class ManageUsers implements OnInit {
  users: any[] = [];
  loading = true;

  constructor(private adminService: AdminService, private snackBar: MatSnackBar) {}

  ngOnInit() { this.fetchUsers(); }

  fetchUsers() {
    this.loading = true;
    this.adminService.getUsers().subscribe({
      next: (data) => { this.users = data; this.loading = false; },
      error: () => this.loading = false
    });
  }

  updateRole(id: string, role: string) {
    this.adminService.updateUserRole(id, role).subscribe({
      next: () => { this.snackBar.open('Role updated', 'Close', { duration: 3000 }); this.fetchUsers(); },
      error: () => this.snackBar.open('Error updating role', 'Close', { duration: 3000 })
    });
  }

  deleteUser(id: string) {
    if (confirm('Are you sure? This will delete the user permanently.')) {
      this.adminService.deleteUser(id).subscribe({
        next: () => { this.snackBar.open('User deleted', 'Close', { duration: 3000 }); this.fetchUsers(); },
        error: () => this.snackBar.open('Error deleting user', 'Close', { duration: 3000 })
      });
    }
  }
}
