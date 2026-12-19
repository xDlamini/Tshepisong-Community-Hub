
// src/app/core/services/businesses.service.ts

import { Injectable, signal, computed } from '@angular/core';
import {
  Business,
  BusinessCategory,
  BusinessListingTier
} from '../models/index';

@Injectable({ providedIn: 'root' })
export class BusinessesService {

  private readonly _businesses = signal<Business[]>([
    {
      id: 'Dough cafe',
      name: 'Dough Cafe',
      category: 'food',
      categoryLabel: 'Food & Confectionery',
      description: 'Confectionery. The aim is to provide fresh products.',
      emoji: '🥐',
      imageUrl: 'assets/images/doughcafe.jpg',
      phone: '078 250 5329',
      whatsapp: '27782505329',
      address: 'Tshepisong',
      hours: 'Mon–Sun · 06:00–21:00',
      isFeatured: false,
      listingTier: 'premium',
      productImages: [
        'assets/images/dough.jpg',
        'assets/images/dough1.jpg',
        'assets/images/dough2.jpg',
        'assets/images/dough3.jpg',
        'assets/images/dough4.jpg'
      ]
    },
    {
      id: 'grace-spaza',
      name: "Zaino's Fast Food",
      category: 'food',
      categoryLabel: 'Food & Spaza',
      description: 'Serving delicious, freshly prepared kotas, Dagwoods and burgers at affordable prices. Perfect for satisfying your cravings! 🍔',
      emoji: '🍔',
      imageUrl: 'assets/images/digital/zaina.jpg',
      phone: '077 678 9012',
      whatsapp: '27732345678',
      address: 'Corner Hope & Main, Tshepisong',
      hours: 'Mon–Sun · 06:00–21:00',
      isFeatured: false,
      listingTier: 'premium',
      productImages: []
    },
    {
      id: 'icecream',
      name: 'Nolly Milky Kisses',
      category: 'food',
      categoryLabel: 'IceCream',
      description: 'Serving delicious, refreshing ice creams to satisfy your sweet cravings. Cool down, treat yourself, and enjoy every scoop!.',
      emoji: '🚐',
      imageUrl: 'assets/images/Nolly.jpg',
      phone: '076 200 1738',
      whatsapp: '27765678901',
      address: 'Phase 3📍, Tshepisong',
      hours: 'Mon–Sun · 08:00–19:00',
      isFeatured: false,
      listingTier: 'standard'
    },
    {
      id: 'Ratabana Montesorri pre-school',
      name: 'Alice (Principal)',
      category: 'childcare',
      categoryLabel: 'Childcare',
      description: 'Registered home crèche for ages 6 months–5 years. Stimulating play-based learning. Meals provided. Subsidy accepted.',
      emoji: '👶',
      imageUrl: 'assets/images/ratabana.jpg',
      phone: '072 123 4567',
      whatsapp: '27721234567',
      address: 'Main Road, Tshepisong',
      hours: 'Mon–Sat · 08:00–18:00',
      isFeatured: true,
      listingTier: 'standard'
    },
    {
      id: 'thabos-braai',
      name: 'Immaculate',
      category: 'trades',
      categoryLabel: 'TV stands, built-in furniture',
      description: 'Professional installation of wall units, TV stands, cupboards and other household furniture, with quality workmanship and neat finishes.',
      emoji: '🪚',
      imageUrl: 'assets/images/image4.jpg',
      phone: '073 234 5678',
      whatsapp: '27732345678',
      address: 'Sports Road, Tshepisong',
      hours: 'Fri–Sun · 11:00–21:00',
      isFeatured: true,
      listingTier: 'standard'
    },
    {
      id: 'Salon',
      name: 'Salon',
      category: 'beauty',
      categoryLabel: 'Hair & Beauty',
      description: 'Offering professional hair styling, cutting, treatments and beauty services to help you look and feel your best. 💇‍♀️',
      emoji: '💇',
      imageUrl: 'assets/images/digital/salon.jpg',
      phone: '077 678 9012',
      address: 'Corner Hope & Main, Tshepisong',
      hours: 'Mon–Sun · 06:00–21:00',
      isFeatured: false,
      listingTier: 'standard'
    },
    {
      id: 'kim',
      name: 'KIM Fast Food',
      category: 'food',
      categoryLabel: 'Food & Spaza',
      description: 'Serving freshly prepared fat cakes, kotas, burgers and other tasty fast-food favourites at affordable prices. 🍔',
      emoji: '🍔',
      imageUrl: 'assets/images/digital/ktm.jpg',
      phone: '077 678 9012',
      address: 'Corner Hope & Main, Tshepisong',
      hours: 'Mon–Sun · 06:00–21:00',
      isFeatured: false,
      listingTier: 'standard'
    },
    {
      id: 'emseni',
      name: 'Emseni Pre-school',
      category: 'childcare',
      categoryLabel: 'Childcare',
      description: 'Providing a safe, caring and stimulating learning environment where young children grow, play and develop essential early learning skills. 🎨📚',
      emoji: '👶',
      imageUrl: 'assets/images/digital/emseni.jpg',
      phone: '074 345 6789',
      whatsapp: '27743456789',
      address: 'Tshepisong',
      hours: 'Mon–Sat · 07:00–17:00',
      isFeatured: true,
      listingTier: 'standard'
    },
    {
      id: 'hardware',
      name: 'Tshepisong Hardware',
      category: 'trades',
      categoryLabel: 'Repairs & Trades',
      description: 'Your local source for quality building materials, tools, paint, plumbing supplies and everyday DIY essentials at affordable prices. 🔨',
      emoji: '🔧',
      imageUrl: 'assets/images/digital/hardware.jpg',
      phone: '074 345 6789',
      whatsapp: '27743456789',
      address: 'Tshepisong',
      hours: 'Mon–Sat · 07:00–17:00',
      isFeatured: true,
      listingTier: 'standard'
    },
    {
      id: 'boitumelo',
      name: 'BOITUMELO DAYCARE',
      category: 'childcare',
      categoryLabel: 'Childcare',
      description: 'Creating a nurturing space where little minds learn, explore and build a strong foundation for a brighter future. 🌱📚',
      emoji: '👶',
      imageUrl: 'assets/images/digital/boitumelo.jpg',
      phone: '075 456 7890',
      whatsapp: '27744301516',
      address: 'Main Taxi Rank, Tshepisong',
      hours: 'Mon–Fri · 06:30–17:00',
      isFeatured: true,
      listingTier: 'standard'
    },
    {
      id: 'little-stars',
      name: 'Zinnis Daycare',
      category: 'childcare',
      categoryLabel: 'Childcare',
      description: 'Registered home crèche for ages 6 months–5 years. Stimulating play-based learning. Meals provided. Subsidy accepted.',
      emoji: '🧒',
      imageUrl: 'assets/images/digital/zinny.jpg',
      phone: '076 567 8901',
      whatsapp: '27765678901',
      address: 'Hope Street, Tshepisong',
      hours: 'Mon–Fri · 06:30–17:30',
      isFeatured: false,
      listingTier: 'standard'
    },
    {
      id: 'goodhope',
      name: 'GOODHOPE DAYCARE',
      category: 'childcare',
      categoryLabel: 'Childcare',
      description: 'Caring for little ones through fun activities, early learning and play-based development in a safe and welcoming environment. 🌈',
      emoji: '👶',
      imageUrl: 'assets/images/digital/neo.jpg',
      phone: '077 678 9012',
      address: 'Corner Hope & Main, Tshepisong',
      hours: 'Mon–Sun · 06:00–21:00',
      isFeatured: false,
      listingTier: 'standard'
    },
    {
      id: 'transport',
      name: 'Goods Transportation',
      category: 'transport',
      categoryLabel: 'Transport',
      description: '🚚 Reliable and affordable transport services.',
      emoji: '🚐',
      imageUrl: 'assets/images/transport.jpg',
      phone: '077 678 9012',
      address: 'Corner Hope & Main, Tshepisong',
      hours: 'Mon–Sun · 06:00–21:00',
      isFeatured: false,
      listingTier: 'standard'
    }
  ]);

  readonly businesses = this._businesses.asReadonly();

  readonly featuredBusinesses = computed(() =>
    this._businesses().filter(b => b.isFeatured)
  );

  readonly premiumBusinesses = computed(() =>
    this._businesses().filter(b => b.listingTier === 'premium')
  );

  readonly standardBusinesses = computed(() =>
    this._businesses().filter(b => b.listingTier !== 'premium')
  );

  filterByCategory(category: BusinessCategory | 'all'): Business[] {
    if (category === 'all') {
      return this._businesses();
    }

    return this._businesses().filter(b => b.category === category);
  }

  getById(id: string): Business | undefined {
    return this._businesses().find(b => b.id === id);
  }

  isPremium(business: Business): boolean {
    return business.listingTier === 'premium';
  }

  getProductImages(business: Business): string[] {
    if (!this.isPremium(business)) {
      return [];
    }

    return (business.productImages ?? []).slice(0, 5);
  }

  setListingTier(
    id: string,
    tier: BusinessListingTier
  ): void {
    this._businesses.update(businesses =>
      businesses.map(business =>
        business.id === id
          ? {
            ...business,
            listingTier: tier,
            productImages: tier === 'premium'
              ? (business.productImages ?? []).slice(0, 5)
              : []
          }
          : business
      )
    );
  }

  updateProductImages(id: string, images: string[]): void {
    this._businesses.update(businesses =>
      businesses.map(business =>
        business.id === id && business.listingTier === 'premium'
          ? {
            ...business,
            productImages: images.slice(0, 5)
          }
          : business
      )
    );
  }
}
