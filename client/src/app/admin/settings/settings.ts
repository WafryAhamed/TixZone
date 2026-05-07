import { Component } from '@angular/core';

@Component({ selector: 'app-settings', standalone: false, template: `
<div class="max-w-4xl mx-auto px-4 py-12 animate-fade-in">
  <h1 class="text-4xl font-display font-black mb-2 flex items-center gap-3">
    <mat-icon class="text-gray-500" style="font-size:36px;width:36px;height:36px;">settings</mat-icon>
    Platform Settings
  </h1>
  <p class="text-secondary-text font-medium mb-10">Configure TixZone core settings</p>

  <div class="app-card p-8 mb-6">
    <h3 class="text-xl font-bold mb-6">General Preferences</h3>
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div><p class="font-bold">Maintenance Mode</p><p class="text-sm text-secondary-text">Take the platform offline for updates</p></div>
        <mat-slide-toggle color="primary"></mat-slide-toggle>
      </div>
      <div class="flex items-center justify-between">
        <div><p class="font-bold">Allow Organizer Registrations</p><p class="text-sm text-secondary-text">If disabled, new organizers must be approved manually</p></div>
        <mat-slide-toggle color="primary" [checked]="true"></mat-slide-toggle>
      </div>
      <div class="flex items-center justify-between">
        <div><p class="font-bold">Public Event Visibility</p><p class="text-sm text-secondary-text">Show events to non-logged-in users</p></div>
        <mat-slide-toggle color="primary" [checked]="true"></mat-slide-toggle>
      </div>
    </div>
  </div>

  <div class="app-card p-8">
    <h3 class="text-xl font-bold mb-6">Notification Settings</h3>
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div><p class="font-bold">Admin Email Alerts</p><p class="text-sm text-secondary-text">Receive emails for new event creations</p></div>
        <mat-slide-toggle color="primary" [checked]="true"></mat-slide-toggle>
      </div>
    </div>
  </div>

  <div class="mt-8 flex justify-end">
    <button mat-flat-button class="rounded-2xl px-10 py-2 font-bold" style="background-color:#FF7A45;color:#fff;">Save Settings</button>
  </div>
</div>
` })
export class Settings {}
