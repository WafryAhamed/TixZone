import { Component, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({ selector: 'app-user-profile', standalone: false, templateUrl: './user-profile.html', styleUrl: './user-profile.scss' })
export class UserProfile implements OnInit {
  profile: any = null;
  loading = true;
  saving = false;
  changingPassword = false;
  passwordForm = { currentPassword: '', newPassword: '', confirmPassword: '' };
  showPasswordSection = false;
  constructor(private userService: UserService, private snackBar: MatSnackBar) {}
  ngOnInit() {
    this.userService.getProfile().subscribe({ next: (d) => { this.profile = d; this.loading = false; }, error: () => this.loading = false });
  }
  saveProfile() {
    this.saving = true;
    this.userService.updateProfile({ name: this.profile.name, phone: this.profile.phone, bio: this.profile.bio }).subscribe({
      next: (d) => { this.profile = d; this.saving = false; this.snackBar.open('Profile updated!', 'Close', { duration: 3000 }); },
      error: () => { this.saving = false; this.snackBar.open('Error updating profile', 'Close', { duration: 3000 }); }
    });
  }
  changePassword() {
    if (this.passwordForm.newPassword !== this.passwordForm.confirmPassword) { this.snackBar.open('Passwords do not match', 'Close', { duration: 3000 }); return; }
    this.changingPassword = true;
    this.userService.changePassword(this.passwordForm.currentPassword, this.passwordForm.newPassword).subscribe({
      next: () => { this.changingPassword = false; this.snackBar.open('Password changed!', 'Close', { duration: 3000 }); this.passwordForm = { currentPassword: '', newPassword: '', confirmPassword: '' }; this.showPasswordSection = false; },
      error: (err: any) => { this.changingPassword = false; this.snackBar.open(err.error?.message || 'Error changing password', 'Close', { duration: 3000 }); }
    });
  }
}
