import { Component } from '@angular/core';
@Component({ selector: 'app-help', standalone: false, template: `
<div class="max-w-4xl mx-auto px-4 py-16 animate-fade-in">
  <div class="text-center mb-12">
    <h1 class="text-4xl font-display font-black mb-4">Help <span class="text-primary">Center</span></h1>
    <p class="text-secondary-text text-lg">Find answers to frequently asked questions</p>
  </div>
  <mat-accordion class="space-y-3" multi>
    <mat-expansion-panel class="app-card !rounded-2xl !shadow-card" *ngFor="let faq of faqs">
      <mat-expansion-panel-header class="!rounded-2xl"><mat-panel-title class="font-bold">{{faq.q}}</mat-panel-title></mat-expansion-panel-header>
      <p class="text-secondary-text leading-relaxed pb-2">{{faq.a}}</p>
    </mat-expansion-panel>
  </mat-accordion>
  <div class="text-center mt-12 app-card p-8">
    <h3 class="text-xl font-bold mb-2">Still need help?</h3>
    <p class="text-secondary-text mb-6">Can't find the answer you're looking for? Our support team is here to help.</p>
    <a routerLink="/contact" mat-flat-button class="rounded-2xl px-8 font-bold" style="background-color:#FF7A45;color:#fff;">Contact Support</a>
  </div>
</div>
` })
export class Help {
  faqs = [
    { q: 'How do I purchase a ticket?', a: 'Browse events, select the event you want to attend, choose your ticket type, and click "Get Tickets". Complete the simulated checkout and your ticket will be instantly available in "My Tickets".' },
    { q: 'How do I use my QR code for entry?', a: 'Go to "My Tickets", find your ticket, and click the "QR Code" button. Show this QR code to the event organizer at the venue for scanning and entry.' },
    { q: 'Can I download my ticket as PDF?', a: 'Yes! In your "My Tickets" section, each ticket has a "PDF" button. Click it to download a professionally formatted PDF ticket with your QR code included.' },
    { q: 'How do I become an event organizer?', a: 'During registration, select "Organizer (Host & Sell)" as your role. Once registered, you can start creating events immediately from your Organizer Dashboard.' },
    { q: 'What if an event is cancelled?', a: 'If an organizer cancels an event, you will be notified. Please contact the event organizer or our support team for refund assistance.' },
    { q: 'Can I transfer my ticket to someone else?', a: 'Currently, tickets are non-transferable and linked to your account. Each QR code is unique and validated once at entry.' },
    { q: 'How do I contact support?', a: 'Visit our Contact page or email info@tixzone.lk. We typically respond within 24 hours on business days.' },
  ];
}
