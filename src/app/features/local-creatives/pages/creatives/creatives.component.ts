
import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Creative {
    slug: string;
    name: string;
    category: string;
    location: string;
    description: string;
    icon: string;
    featured?: boolean;
    preview: boolean;
}

@Component({
    selector: 'app-creatives',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './creatives.component.html',
    styleUrl: './creatives.component.css',
})
export class CreativesComponent {
    selectedCategory = signal('All');

    categories: string[] = [
        'All',
        'Music & Entertainment',
        'Fashion & Design',
        'Visual Arts',
        'Dance & Performance',
        'Crafts & Handmade',
        'Digital Creatives',
    ];

    // Temporary preview content.
    // Replace these records with approved creative profiles later.
    creatives: Creative[] = [
        {
            slug: 'featured-musician',
            name: 'Verse-Star Profile Preview',
            category: 'Music & Entertainment',
            location: 'Tshepisong',
            description:
                'A space to introduce local musicians, showcase their sound and help residents discover their work.',
            icon: '🎵',
            featured: true,
            preview: true,
        },
        {
            slug: 'fashion-and-handmade',
            name: 'Fashion & Handmade Preview',
            category: 'Fashion & Design',
            location: 'Tshepisong',
            description:
                'Celebrating clothing creators, knitters, designers and makers turning creativity into something special.',
            icon: '🧵',
            preview: true,
        },
        {
            slug: 'dance-and-performance',
            name: 'Dance Profile Preview',
            category: 'Dance & Performance',
            location: 'Tshepisong',
            description:
                'A platform for dancers and performers to share their skills, performances and creative journeys.',
            icon: '💃',
            preview: true,
        },
    ];

    featuredCreative = this.creatives[0];

    displayedCreatives = computed(() => {
        const category = this.selectedCategory();

        const filtered = category === 'All'
            ? this.creatives
            : this.creatives.filter(
                creative => creative.category === category
            );

        return category === 'All'
            ? filtered.filter(
                creative => creative.slug !== this.featuredCreative.slug
            )
            : filtered;
    });

    selectCategory(category: string): void {
        this.selectedCategory.set(category);
    }
}
