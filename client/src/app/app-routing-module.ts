import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Auth
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { ForgotPassword } from './auth/forgot-password/forgot-password';
import { ResetPassword } from './auth/reset-password/reset-password';

// Public Pages
import { Landing } from './pages/landing/landing';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { NotFound } from './pages/not-found/not-found';
import { Terms } from './pages/terms/terms';
import { Privacy } from './pages/privacy/privacy';
import { Help } from './pages/help/help';

// Events
import { EventList } from './events/event-list/event-list';
import { EventDetails } from './events/event-details/event-details';

// Tickets
import { MyTickets } from './tickets/my-tickets/my-tickets';
import { BuyTicket } from './tickets/buy-ticket/buy-ticket';
import { SeatSelection } from './tickets/seat-selection/seat-selection';
import { BookingConfirmation } from './tickets/booking-confirmation/booking-confirmation';

// User
import { UserProfile } from './pages/user-profile/user-profile';
import { Notifications } from './pages/notifications/notifications';

// Organizer
import { OrganizerDashboard } from './organizer/organizer-dashboard/organizer-dashboard';
import { CreateEvent } from './organizer/create-event/create-event';
import { ManageEvents } from './organizer/manage-events/manage-events';
import { ViewSales } from './organizer/view-sales/view-sales';
import { ScanQr } from './organizer/scan-qr/scan-qr';

// Admin
import { AdminDashboard } from './admin/admin-dashboard/admin-dashboard';
import { ManageUsers } from './admin/manage-users/manage-users';
import { ManageOrganizers } from './admin/manage-organizers/manage-organizers';
import { SystemStats } from './admin/system-stats/system-stats';
import { AdminManageEvents } from './admin/admin-manage-events/admin-manage-events';
import { ManageTickets } from './admin/manage-tickets/manage-tickets';
import { Reports } from './admin/reports/reports';
import { Settings } from './admin/settings/settings';

// Guards
import { AuthGuard } from './core/guards/auth-guard';
import { RoleGuard } from './core/guards/role-guard';

const routes: Routes = [
  // Public
  { path: '', component: Landing },
  { path: 'events', component: EventList },
  { path: 'events/:id', component: EventDetails },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'terms', component: Terms },
  { path: 'privacy', component: Privacy },
  { path: 'help', component: Help },

  // Auth
  { path: 'auth/login', component: Login },
  { path: 'auth/register', component: Register },
  { path: 'auth/forgot-password', component: ForgotPassword },
  { path: 'auth/reset-password', component: ResetPassword },

  // User (protected)
  { path: 'profile', component: UserProfile, canActivate: [AuthGuard] },
  { path: 'notifications', component: Notifications, canActivate: [AuthGuard] },
  { path: 'tickets/my', component: MyTickets, canActivate: [AuthGuard] },
  { path: 'tickets/buy/:id', component: BuyTicket, canActivate: [AuthGuard] },
  { path: 'tickets/seats/:id', component: SeatSelection, canActivate: [AuthGuard] },
  { path: 'tickets/confirmation/:id', component: BookingConfirmation, canActivate: [AuthGuard] },

  // Organizer
  {
    path: 'organizer',
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['organizer', 'admin'] },
    children: [
      { path: 'dashboard', component: OrganizerDashboard },
      { path: 'create-event', component: CreateEvent },
      { path: 'manage-events', component: ManageEvents },
      { path: 'view-sales', component: ViewSales },
      { path: 'scan-qr', component: ScanQr },
    ]
  },

  // Admin
  {
    path: 'admin',
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['admin'] },
    children: [
      { path: 'dashboard', component: AdminDashboard },
      { path: 'manage-users', component: ManageUsers },
      { path: 'manage-organizers', component: ManageOrganizers },
      { path: 'manage-events', component: AdminManageEvents },
      { path: 'manage-tickets', component: ManageTickets },
      { path: 'system-stats', component: SystemStats },
      { path: 'reports', component: Reports },
      { path: 'settings', component: Settings },
    ]
  },

  // 404
  { path: '**', component: NotFound }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
