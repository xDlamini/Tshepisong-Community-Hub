
// src/app/features/businesses/business-card/business-card.component.ts

import { Component, Input, signal } from '@angular/core';
import { Business } from '../../../core/models/index';

@Component({
  selector: 'app-business-card',
  standalone: true,
  imports: [],
  templateUrl: './business-card.component.html',
  styleUrls: ['./business-card.component.css']
})
export class BusinessCardComponent {
  @Input({ required: true }) business!: Business;

  selectedImage = signal<string | null>(null);
  showProducts = signal(false);

  get isPremium(): boolean {
    return this.business.listingTier === 'premium';
  }

  get productImages(): string[] {
    if (!this.isPremium) {
      return [];
    }

    return (this.business.productImages ?? []).slice(0, 5);
  }

  get hasWebsite(): boolean {
    return !!this.business.website?.trim();
  }

  openProducts(): void {
    if (this.productImages.length > 0) {
      this.showProducts.set(true);
    }
  }

  closeProducts(): void {
    this.showProducts.set(false);
  }

  openImage(image: string): void {
    this.selectedImage.set(image);
  }

  closeImage(): void {
    this.selectedImage.set(null);
  }
}
