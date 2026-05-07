import { Component } from '@angular/core';
@Component({ selector: 'app-not-found', standalone: false, template: `
<div class="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 animate-fade-in">
  <div class="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mb-8 animate-bounce-in">
    <mat-icon class="text-primary" style="font-size:64px;width:64px;height:64px;">explore_off</mat-icon>
  </div>
  <h1 class="text-8xl font-display font-black text-primary mb-4">404</h1>
  <h2 class="text-2xl font-display font-bold mb-4">Page Not Found</h2>
  <p class="text-secondary-text mb-8 max-w-md">Oops! The page you're looking for doesn't exist or has been moved.</p>
  <div class="flex gap-4">
    <a routerLink="/" mat-flat-button class="rounded-2xl px-8 py-2 font-bold" style="background-color:#FF7A45;color:#fff;">
      <mat-icon>home</mat-icon> Go Home
    </a>
    <a routerLink="/events" mat-stroked-button class="rounded-2xl px-8 py-2 font-bold" style="color:#FF7A45;border-color:#FF7A45;">
      Browse Events
    </a>
  </div>
</div>
` })
export class NotFound {}
