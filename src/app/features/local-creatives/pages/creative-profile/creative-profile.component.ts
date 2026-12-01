
import { Component, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface PortfolioItem {
    title: string;
    description: string;
    icon: string;
}

interface CreativeProfile {
    slug: string;
    name: string;
    category: string;
    location: string;
    tagline: string;
    biography: string;
    icon: string;
    specialties: string[];
    achievements: string[];
    portfolio: PortfolioItem[];
    preview: boolean;
}

@Component({
    selector: 'app-creative-profile',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './creative-profile.component.html',
    styleUrl: './creative-profile.component.css',
})
export class CreativeProfileComponent {
    creative = signal<CreativeProfile | null>(null);

    constructor(private route: ActivatedRoute) {
        const slug = this.route.snapshot.paramMap.get('slug');
        this.creative.set(this.getCreative(slug));
    }

    private getCreative(slug: string | null): CreativeProfile | null {
        const profiles: CreativeProfile[] = [
            {
                slug: 'featured-musician',
                name: 'Musician Profile Preview',
                category: 'Music & Entertainment',
                location: 'Tshepisong',
                tagline: 'Giving local sound a platform to be heard.',
                biography:
                    'This is a demonstration profile for a local musician. The finished profile will tell the creative’s story, introduce their musical style and give residents a place to explore their work. The published version will use information and media approved by the musician.',
                icon: '🎵',
                specialties: [
                    'Music',
                    'Live performance',
                    'Original creative work',
                ],
                achievements: [
                    'Achievements and milestones will be added after verification.',
                ],
                portfolio: [
                    {
                        title: 'Music showcase',
                        description: 'A space for an approved music sample or performance.',
                        icon: '🎧',
                    },
                    {
                        title: 'Live performance',
                        description: 'A space for an approved live performance photograph or video.',
                        icon: '🎤',
                    },
                    {
                        title: 'Behind the music',
                        description: 'A space to share the story behind the creative work.',
                        icon: '🎼',
                    },
                ],
                preview: true,
            },
            {
                slug: 'fashion-and-handmade',
                name: 'Fashion & Handmade Preview',
                category: 'Fashion & Design',
                location: 'Tshepisong',
                tagline: 'Creativity, craftsmanship and ideas made by hand.',
                biography:
                    'This demonstration profile represents the clothing creators, knitters, illustrators and makers in our community. The final profile can showcase handmade products, design processes and the story behind each creative business or personal project.',
                icon: '🧵',
                specialties: [
                    'Fashion and clothing',
                    'Knitting and handmade crafts',
                    'Drawing and design',
                ],
                achievements: [
                    'Verified projects, exhibitions and milestones can be added here.',
                ],
                portfolio: [
                    {
                        title: 'Clothing and design',
                        description: 'A space for approved clothing and fashion photographs.',
                        icon: '👕',
                    },
                    {
                        title: 'Handmade creations',
                        description: 'A space to showcase knitting and handmade work.',
                        icon: '🧶',
                    },
                    {
                        title: 'Art and illustration',
                        description: 'A space for approved drawings and original designs.',
                        icon: '🎨',
                    },
                ],
                preview: true,
            },
            {
                slug: 'dance-and-performance',
                name: 'Dance Profile Preview',
                category: 'Dance & Performance',
                location: 'Tshepisong',
                tagline: 'Movement, expression and performance.',
                biography:
                    'This demonstration profile is designed for a local dancer or performer. A completed profile can introduce their dance style, performance experience, creative journey and opportunities to collaborate or perform.',
                icon: '💃',
                specialties: [
                    'Dance',
                    'Choreography',
                    'Live performance',
                ],
                achievements: [
                    'Verified performances, competitions and milestones can be added here.',
                ],
                portfolio: [
                    {
                        title: 'Dance showcase',
                        description: 'A space for an approved dance photograph or video.',
                        icon: '💃',
                    },
                    {
                        title: 'Performance moments',
                        description: 'A space to highlight approved performance highlights.',
                        icon: '🎭',
                    },
                    {
                        title: 'Creative journey',
                        description: 'A space to introduce the performer and their story.',
                        icon: '✨',
                    },
                ],
                preview: true,
            },
        ];

        return profiles.find(profile => profile.slug === slug) ?? null;
    }
}
