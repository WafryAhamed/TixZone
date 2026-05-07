import { Component } from '@angular/core';
@Component({ selector: 'app-notifications', standalone: false, template: `
<div class="max-w-3xl mx-auto px-4 py-12 animate-fade-in">
  <h1 class="text-4xl font-display font-black mb-8">Notifi<span class="text-primary">cations</span></h1>
  <div class="space-y-3">
    <div *ngFor="let n of notifications" class="app-card p-5 flex items-start gap-4 cursor-pointer hover:bg-gray-50 transition-colors" [class.opacity-60]="n.read">
      <div class="w-10 h-10 rounded-xl flex items-center justify-center" [class]="n.iconBg">
        <mat-icon [class]="n.iconColor" style="font-size:20px;width:20px;height:20px;">{{n.icon}}</mat-icon>
      </div>
      <div class="flex-1">
        <p class="font-bold text-sm text-main-text" [class.font-normal]="n.read">{{n.title}}</p>
        <p class="text-xs text-muted-text mt-0.5">{{n.message}}</p>
        <p class="text-[10px] text-muted-text mt-1">{{n.time}}</p>
      </div>
      <div class="w-2.5 h-2.5 bg-primary rounded-full mt-2" *ngIf="!n.read"></div>
    </div>
  </div>
  <div *ngIf="notifications.length === 0" class="text-center py-20 text-muted-text">
    <mat-icon style="font-size:64px;width:64px;height:64px;" class="opacity-20 mb-4">notifications_off</mat-icon>
    <p>No notifications yet</p>
  </div>
</div>
` })
export class Notifications {
  notifications = [
    { icon: 'confirmation_number', iconBg: 'bg-primary/10', iconColor: 'text-primary', title: 'Ticket Confirmed', message: 'Your ticket for "Tech Innovation Summit 2026" has been confirmed.', time: '2 hours ago', read: false },
    { icon: 'event', iconBg: 'bg-blue-50', iconColor: 'text-blue-500', title: 'Event Reminder', message: '"Summer Music Festival" starts tomorrow at 6:00 PM. Don\'t forget your QR code!', time: '5 hours ago', read: false },
    { icon: 'star', iconBg: 'bg-amber-50', iconColor: 'text-amber-500', title: 'New Events Near You', message: '3 new events matching your interests have been published this week.', time: '1 day ago', read: true },
    { icon: 'check_circle', iconBg: 'bg-green-50', iconColor: 'text-green-500', title: 'Organizer Approved', message: 'Your organizer account has been approved. You can now create events!', time: '3 days ago', read: true },
  ];
}
