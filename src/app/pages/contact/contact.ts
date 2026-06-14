import { ChangeDetectionStrategy, Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { PORTFOLIO_DATA } from '../../data/data';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-contact',
  imports: [CommonModule, ReactiveFormsModule, MatIconModule],
  templateUrl: './contact.html'
})
export class Contact implements OnInit {
  private fb = inject(FormBuilder);

  portfolioData = PORTFOLIO_DATA;
  dev = PORTFOLIO_DATA.developer;
  testimonials = PORTFOLIO_DATA.testimonials;
  ui = PORTFOLIO_DATA.ui.contact;
  emailSocial = PORTFOLIO_DATA.socials.find(social => social.id === 'email');
  emailDisplay = this.emailSocial?.url.replace('mailto:', '') || '';

  // Contact state signals
  contactFormSubmitted = signal<boolean>(false);
  contactFormSending = signal<boolean>(false);
  testimonialIndex = signal<number>(0);

  contactForm!: FormGroup;

  ngOnInit() {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', [Validators.required, Validators.minLength(5)]],
      message: ['', [Validators.required, Validators.minLength(15)]]
    });
  }

  nextTestimonial() {
    this.testimonialIndex.update(idx => (idx + 1) % this.testimonials.length);
  }

  prevTestimonial() {
    this.testimonialIndex.update(idx => (idx - 1 + this.testimonials.length) % this.testimonials.length);
  }

  // Submit Contact Form
  submitContact() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.contactFormSending.set(true);

    // Simulate sending email safely
    setTimeout(() => {
      this.contactFormSending.set(false);
      this.contactFormSubmitted.set(true);
      console.log('Contact form payload submitted safely:', this.contactForm.value);
      this.contactForm.reset();
    }, 1800);
  }

  // Reset Contact State
  resetContactState() {
    this.contactFormSubmitted.set(false);
  }
}
