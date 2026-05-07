import { Component } from '@angular/core';
@Component({ selector: 'app-terms', standalone: false, template: `
<div class="max-w-4xl mx-auto px-4 py-16 animate-fade-in">
  <h1 class="text-4xl font-display font-black mb-8">Terms of <span class="text-primary">Service</span></h1>
  <div class="app-card p-8 space-y-6 text-secondary-text leading-relaxed">
    <section><h2 class="text-xl font-bold text-main-text mb-3">1. Acceptance of Terms</h2><p>By accessing and using TixZone, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our platform.</p></section>
    <section><h2 class="text-xl font-bold text-main-text mb-3">2. User Accounts</h2><p>You must provide accurate information when creating an account. You are responsible for maintaining the security of your account credentials. TixZone is not liable for any unauthorized access to your account.</p></section>
    <section><h2 class="text-xl font-bold text-main-text mb-3">3. Ticket Purchases</h2><p>All ticket sales are final unless the event is cancelled by the organizer. Digital tickets are non-transferable unless explicitly permitted by the event organizer. QR codes are unique and must not be duplicated or shared.</p></section>
    <section><h2 class="text-xl font-bold text-main-text mb-3">4. Event Organizers</h2><p>Organizers are responsible for the accuracy of event information. TixZone acts as a platform and is not liable for event cancellations or changes made by organizers.</p></section>
    <section><h2 class="text-xl font-bold text-main-text mb-3">5. Limitation of Liability</h2><p>TixZone provides the platform "as is" and shall not be held liable for any damages arising from the use of our services beyond the amount paid for the specific ticket in question.</p></section>
    <section><h2 class="text-xl font-bold text-main-text mb-3">6. Contact</h2><p>For any questions regarding these terms, please <a routerLink="/contact" class="text-primary font-bold hover:underline">contact us</a>.</p></section>
  </div>
</div>
` })
export class Terms {}
