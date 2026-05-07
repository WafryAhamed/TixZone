import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({ selector: 'app-contact', standalone: false, templateUrl: './contact.html', styleUrl: './contact.scss' })
export class Contact {
  form = { name: '', email: '', subject: '', message: '' };
  sending = false;
  constructor(private snackBar: MatSnackBar) {}
  onSubmit() {
    this.sending = true;
    setTimeout(() => {
      this.sending = false;
      this.snackBar.open('Message sent successfully! We\'ll get back to you soon.', 'Close', { duration: 5000 });
      this.form = { name: '', email: '', subject: '', message: '' };
    }, 1500);
  }
}
