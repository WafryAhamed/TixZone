import { Component } from '@angular/core';
@Component({ selector: 'app-privacy', standalone: false, template: `
<div class="max-w-4xl mx-auto px-4 py-16 animate-fade-in">
  <h1 class="text-4xl font-display font-black mb-8">Privacy <span class="text-primary">Policy</span></h1>
  <div class="app-card p-8 space-y-6 text-secondary-text leading-relaxed">
    <section><h2 class="text-xl font-bold text-main-text mb-3">Information We Collect</h2><p>We collect information you provide directly (name, email, payment info) and usage data (pages visited, features used) to improve our service.</p></section>
    <section><h2 class="text-xl font-bold text-main-text mb-3">How We Use Your Data</h2><p>Your data is used to provide ticketing services, communicate about events, process payments, and improve platform performance. We never sell your personal data to third parties.</p></section>
    <section><h2 class="text-xl font-bold text-main-text mb-3">Data Security</h2><p>We implement industry-standard security measures including encryption, secure JWT authentication, and bcrypt password hashing to protect your information.</p></section>
    <section><h2 class="text-xl font-bold text-main-text mb-3">Cookies</h2><p>We use essential cookies for authentication (JWT tokens stored in localStorage). No third-party tracking cookies are used.</p></section>
    <section><h2 class="text-xl font-bold text-main-text mb-3">Your Rights</h2><p>You can access, update, or delete your personal information at any time through your profile settings. Contact us at <a routerLink="/contact" class="text-primary font-bold hover:underline">support&#64;tixzone.com</a> for data deletion requests.</p></section>
  </div>
</div>
` })
export class Privacy {}
