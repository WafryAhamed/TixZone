import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Material Modules
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTabsModule } from '@angular/material/tabs';
import { MatBadgeModule } from '@angular/material/badge';
import { MatChipsModule } from '@angular/material/chips';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSidenavModule } from '@angular/material/sidenav';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

// Auth Components
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { ForgotPassword } from './auth/forgot-password/forgot-password';
import { ResetPassword } from './auth/reset-password/reset-password';

// Event Components
import { EventList } from './events/event-list/event-list';
import { EventDetails } from './events/event-details/event-details';

// Ticket Components
import { MyTickets } from './tickets/my-tickets/my-tickets';
import { BuyTicket } from './tickets/buy-ticket/buy-ticket';
import { SeatSelection } from './tickets/seat-selection/seat-selection';
import { BookingConfirmation } from './tickets/booking-confirmation/booking-confirmation';

// Organizer Components
import { OrganizerDashboard } from './organizer/organizer-dashboard/organizer-dashboard';
import { CreateEvent } from './organizer/create-event/create-event';
import { ManageEvents } from './organizer/manage-events/manage-events';
import { ViewSales } from './organizer/view-sales/view-sales';
import { ScanQr } from './organizer/scan-qr/scan-qr';

// Admin Components
import { AdminDashboard } from './admin/admin-dashboard/admin-dashboard';
import { ManageUsers } from './admin/manage-users/manage-users';
import { ManageOrganizers } from './admin/manage-organizers/manage-organizers';
import { SystemStats } from './admin/system-stats/system-stats';
import { AdminManageEvents } from './admin/admin-manage-events/admin-manage-events';
import { ManageTickets } from './admin/manage-tickets/manage-tickets';
import { Reports } from './admin/reports/reports';
import { Settings } from './admin/settings/settings';

// Public Pages
import { Landing } from './pages/landing/landing';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { NotFound } from './pages/not-found/not-found';
import { Terms } from './pages/terms/terms';
import { Privacy } from './pages/privacy/privacy';
import { Help } from './pages/help/help';
import { UserProfile } from './pages/user-profile/user-profile';
import { Notifications } from './pages/notifications/notifications';

// Shared Components
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';

// Interceptor
import { AuthInterceptor } from './core/interceptors/auth-interceptor';

@NgModule({
  declarations: [
    App,
    // Auth
    Login,
    Register,
    ForgotPassword,
    ResetPassword,
    // Events
    EventList,
    EventDetails,
    // Tickets
    MyTickets,
    BuyTicket,
    SeatSelection,
    BookingConfirmation,
    // Organizer
    OrganizerDashboard,
    CreateEvent,
    ManageEvents,
    ViewSales,
    ScanQr,
    // Admin
    AdminDashboard,
    ManageUsers,
    ManageOrganizers,
    SystemStats,
    AdminManageEvents,
    ManageTickets,
    Reports,
    Settings,
    // Pages
    Landing,
    About,
    Contact,
    NotFound,
    Terms,
    Privacy,
    Help,
    UserProfile,
    Notifications,
    // Shared
    Navbar,
    Footer,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule,

    // Material
    MatButtonModule,
    MatCardModule,
    MatInputModule,
    MatToolbarModule,
    MatIconModule,
    MatTableModule,
    MatSnackBarModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    MatDividerModule,
    MatListModule,
    MatMenuModule,
    MatTooltipModule,
    MatTabsModule,
    MatBadgeModule,
    MatChipsModule,
    MatSlideToggleModule,
    MatExpansionModule,
    MatProgressBarModule,
    MatSidenavModule,
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [App],
})
export class AppModule {}
