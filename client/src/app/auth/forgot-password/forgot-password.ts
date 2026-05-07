import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
@Component({ selector: 'app-forgot-password', standalone: false, template: `
<div class="min-h-[80vh] flex items-center justify-center px-4 py-12 animate-fade-in">
  <div class="w-full max-w-md">
    <div class="text-center mb-8">
      <div class="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4"><mat-icon class="text-primary" style="font-size:32px;width:32px;height:32px;">lock_reset</mat-icon></div>
      <h1 class="text-3xl font-display font-black">Forgot Password?</h1>
      <p class="text-secondary-text mt-2">Enter your email and we'll send you a reset link</p>
    </div>
    <div class="app-card p-8">
      <form (ngSubmit)="onSubmit()" class="space-y-4">
        <mat-form-field appearance="outline" class="w-full"><mat-label>Email Address</mat-label><input matInput [(ngModel)]="email" name="email" type="email" required><mat-icon matSuffix>email</mat-icon></mat-form-field>
        <button mat-flat-button type="submit" class="w-full py-6 rounded-2xl font-bold text-lg" style="background-color:#FF7A45;color:#fff;" [disabled]="sending || sent">
          <span *ngIf="!sending && !sent">Send Reset Link</span>
          <mat-spinner diameter="24" *ngIf="sending"></mat-spinner>
          <span *ngIf="sent">✓ Link Sent!</span>
        </button>
      </form>
      <div *ngIf="sent" class="mt-4 bg-green-50 text-green-700 p-4 rounded-2xl text-sm text-center border border-green-100">
        Check your inbox for the password reset link. It expires in 15 minutes.
      </div>
      <p class="text-center mt-6 text-sm text-secondary-text">Remember your password? <a routerLink="/auth/login" class="text-primary font-bold">Sign in</a></p>
    </div>
  </div>
</div>
` })
export class ForgotPassword {
  email = ''; sending = false; sent = false;
  constructor(private snackBar: MatSnackBar, private router: Router) {}
  onSubmit() {
    if (!this.email) return;
    this.sending = true;
    setTimeout(() => { this.sending = false; this.sent = true; this.snackBar.open('Password reset link sent!', 'Close', { duration: 3000 }); }, 1500);
  }
}
