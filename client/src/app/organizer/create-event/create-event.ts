import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EventService } from '../../core/services/event';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-create-event',
  standalone: false,
  templateUrl: './create-event.html',
  styleUrl: './create-event.scss',
})
export class CreateEvent implements OnInit {
  eventForm!: FormGroup;
  loading = false;
  imageFile: File | null = null;
  imagePreview: string | null = null;

  constructor(
    public fb: FormBuilder,
    public eventService: EventService,
    public router: Router,
    public snackBar: MatSnackBar
  ) {}


  ngOnInit() {
    this.eventForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      category: ['Tech', Validators.required],
      date: ['', Validators.required],
      time: ['', Validators.required],
      venue: ['', Validators.required],
      ticketTypes: this.fb.array([
        this.createTicketType('Regular', 50, 100)
      ])
    });
  }

  get ticketTypes() {
    return this.eventForm.get('ticketTypes') as FormArray;
  }

  createTicketType(type = '', price = 0, total = 0): FormGroup {
    return this.fb.group({
      type: [type, Validators.required],
      price: [price, [Validators.required, Validators.min(0)]],
      total: [total, [Validators.required, Validators.min(1)]]
    });
  }

  addTicketType() {
    this.ticketTypes.push(this.createTicketType());
  }

  removeTicketType(index: number) {
    if (this.ticketTypes.length > 1) {
      this.ticketTypes.removeAt(index);
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.imageFile = file;
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    if (this.eventForm.invalid) return;

    this.loading = true;
    const eventData = {
      ...this.eventForm.value,
      bannerImage: this.imageFile
    };

    this.eventService.createEvent(eventData).subscribe({
      next: () => {
        this.snackBar.open('Event created successfully!', 'Close', { duration: 3000 });
        this.router.navigate(['/organizer/dashboard']);
      },
      error: (err) => {
        this.snackBar.open(err.error.message || 'Error creating event', 'Close', { duration: 3000 });
        this.loading = false;
      }
    });
  }
}

