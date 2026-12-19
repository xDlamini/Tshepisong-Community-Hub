import { Injectable, signal } from '@angular/core';
import { Notice, ContactForm, BusinessListingForm } from '../models/index';

// ── NOTICES SERVICE ──────────────────────────────────────────

@Injectable({ providedIn: 'root' })
export class NoticesService {
  private readonly _notices = signal<Notice[]>([
    {
      id: 'notice-1',
      title: 'U17 SOCCER TOURNAMENT — Join Us!',
      body: 'All residents are invited to the U-17 soccer tournament. SEE YOU AT THE GROUNDS near TNT!',
      date: '2026-12-12',
      dayNum: '12',
      monthShort: 'Dec',
      category: 'Community',
      isUrgent: true,
    },
    {
      id: 'notice-2',
      title: 'CREATIVE PAGES FOUNDATION',
      body: 'An ongoing learning programme - Join us every week.',
      date: '2027-01-13',
      dayNum: '13',
      monthShort: 'Jan',
      category: 'community',
      isUrgent: true,
    },
    {
      id: 'notice-3',
      title: 'Community meeting — February',
      body: 'The public meeting for service delivery.',
      date: '2027-02-03',
      dayNum: '3',
      monthShort: 'Feb',
      category: 'community',
      isUrgent: false,
    },
  ]);

  readonly notices = this._notices.asReadonly();
}


// ── CONTACT SERVICE ──────────────────────────────────────────

@Injectable({ providedIn: 'root' })
export class ContactService {

  /**
   * Submit a business listing.
   * In Phase 1 this logs to console and returns a resolved promise.
   * In Phase 2: POST to Firebase Function or Firestore.
   */
  submitBusinessListing(form: BusinessListingForm): Promise<void> {
    console.log('[ContactService] Business listing submitted:', form);
    // Phase 2: return addDoc(collection(firestore, 'pending_businesses'), form)
    return Promise.resolve();
  }

  /**
   * Submit a general contact message.
   * In Phase 1 this integrates with EmailJS (free tier).
   * Replace YOUR_SERVICE_ID / YOUR_TEMPLATE_ID / YOUR_PUBLIC_KEY.
   */
  submitContactForm(form: ContactForm): Promise<void> {
    console.log('[ContactService] Contact form submitted:', form);

    // Example EmailJS integration (uncomment when keys are ready):
    // return emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
    //   from_name: form.name,
    //   from_email: form.email,
    //   subject: form.subject,
    //   message: form.message,
    // }, 'YOUR_PUBLIC_KEY');

    return Promise.resolve();
  }

  /**
   * Build a WhatsApp deep-link URL for a given phone number.
   */
  buildWhatsAppUrl(phone: string, message = ''): string {
    const clean = phone.replace(/\D/g, '');
    return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
  }

  /**
   * Build a tel: link for tap-to-call.
   */
  buildTelUrl(phone: string): string {
    return `tel:${phone.replace(/\s/g, '')}`;
  }
}
