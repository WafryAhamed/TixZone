import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
@Component({ selector: 'app-reset-password', standalone: false, template: `
<div class="min-h-[80vh] flex items-center justify-center px-4 py-12 animate-fade-in">
  <div class="w-full max-w-md">
    <div class="text-center mb-8">
      <div class="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4"><mat-icon class="text-primary" style="font-size:32px;width:32px;height:32px;">vpn_key</mat-icon></div>
      <h1 class="text-3xl font-display font-black">Reset Password</h1>
      <p class="text-secondary-text mt-2">Enter your new password below</p>
    </div>
    <div class="app-card p-8">
      <form (ngSubmit)="onSubmit()" class="space-y-4">
        <mat-form-field appearance="outline" class="w-full"><mat-label>New Password</mat-label><input matInput [(ngModel)]="password" name="password" type="password" required minlength="6"><mat-icon matSuffix>lock</mat-icon></mat-form-field>
        <mat-form-field appearance="outline" class="w-full"><mat-label>Confirm Password</mat-label><input matInput [(ngModel)]="confirmPassword" name="confirmPassword" type="password" required><mat-icon matSuffix>lock</mat-icon></mat-form-field>
        <div *ngIf="password && confirmPassword && password !== confirmPassword" class="text-error text-sm px-1">Passwords do not match</div>
        <button mat-flat-button type="submit" class="w-full py-6 rounded-2xl font-bold text-lg" style="background-color:#FF7A45;color:#fff;" [disabled]="sending || password !== confirmPassword || !password">
          <span *ngIf="!sending">Reset Password</span>
          <mat-spinner diameter="24" *ngIf="sending"></mat-spinner>
        </button>
      </form>
    </div>
  </div>
</div>
` })
export class ResetPassword {
  password = ''; confirmPassword = ''; sending = false;
  constructor(private snackBar: MatSnackBar, private router: Router) {}
  onSubmit() {
    this.sending = true;
    setTimeout(() => { this.sending = false; this.snackBar.open('Password reset successfully!', 'Close', { duration: 3000 }); this.router.navigate(['/auth/login']); }, 1500);
  }
}
