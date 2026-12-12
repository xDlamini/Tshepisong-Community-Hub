
import { Component, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface PortfolioItem {
    title: string;
    description: string;
    icon: string;
    image?: string;
    imageAlt?: string;
}

interface MusicTrack {
    title: string;
    releaseType: 'Single' | 'EP' | 'Album';
    description: string;
    coverImage: string;
    coverImageAlt: string;
    platform: 'YouTube' | 'Spotify' | 'SoundCloud' | 'Other';
    musicUrl: string;
    releaseYear?: string;
}

interface CreativeProfile {
    slug: string;
    name: string;
    category: string;
    location: string;
    tagline: string;
    biography: string;
    icon: string;

    // Creative photographs
    profileImage?: string;
    profileImageAlt?: string;
    coverImage?: string;
    coverImageAlt?: string;

    // Creative skills and achievements
    specialties: string[];
    achievements: string[];

    // Portfolio and media
    portfolio: PortfolioItem[];

    // Music showcase
    musicShowcase: MusicTrack[];

    // Profile status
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

            // ==========================================
            // MUSICIAN PROFILE
            // ==========================================

            {
                slug: 'featured-musician',
                name: 'Verse-Star',
                category: 'Music & Entertainment',
                location: 'Tshepisong',
                tagline: 'Giving local sound a platform to be heard.',

                biography:
                    'Lungelo is an emerging local artist with a passion for using music as a form of expression, connection and storytelling. Inspired by everyday experiences, personal creativity and the energy of the community, Lungelo continues to explore a sound and style that reflects an individual musical journey. Through music, performance and creative collaboration, Lungelo hopes to connect with listeners and contribute to the growing creative culture of Tshepisong.',

                icon: '🎵',

                // Creative photographs
                profileImage: 'assets/images/lungelo.jpg',
                profileImageAlt: 'Lungelo - Featured local musician',

                coverImage: undefined,
                coverImageAlt: 'Lungelo musician cover photograph',

                // Specialties
                specialties: [
                    'Music',
                    'Live performance',
                    'Songwriting',
                    'Creative expression',
                    'Music collaboration',
                ],

                // Achievements
                achievements: [
                    'Emerging local music talent',
                    'Developing original musical projects',
                    'Contributing to the local creative community',
                ],

                // Portfolio
                portfolio: [
                    {
                        title: 'Music showcase',
                        description:
                            'Discover music, releases and creative sounds from Lungelo.',
                        icon: '🎧',
                        image: 'assets/images/lungelo.jpg',
                        imageAlt: 'Lungelo music showcase',
                    },
                    {
                        title: 'Live performance',
                        description:
                            'A glimpse into live performances, rehearsals and musical experiences.',
                        icon: '🎤',
                        image: undefined,
                        imageAlt: 'Lungelo performing live',
                    },
                    {
                        title: 'Behind the music',
                        description:
                            'Explore the inspiration, creativity and stories behind the music.',
                        icon: '🎼',
                        image: undefined,
                        imageAlt: 'Behind the scenes music production',
                    },
                ],

                // MUSIC SHOWCASE
                musicShowcase: [
                    {
                        title: 'A New Beginning',
                        releaseType: 'Single',
                        description:
                            'An expressive introduction to Lungelo’s musical journey. A track inspired by fresh beginnings, ambition and the courage to follow your dreams.',
                        coverImage: 'assets/images/lungelo.jpg',
                        coverImageAlt: 'A New Beginning single artwork',
                        platform: 'YouTube',
                        musicUrl: 'https://example.com/replace-with-lungelo-track-1',
                        releaseYear: '2026',
                    },
                    {
                        title: 'Through My Eyes',
                        releaseType: 'Single',
                        description:
                            'A creative expression of everyday experiences, emotions and the world from an artist’s perspective.',
                        coverImage: 'assets/images/lungelo.jpg',
                        coverImageAlt: 'Through My Eyes single artwork',
                        platform: 'Spotify',
                        musicUrl: 'https://example.com/replace-with-lungelo-track-2',
                        releaseYear: '2026',
                    },
                    {
                        title: 'The Journey EP',
                        releaseType: 'EP',
                        description:
                            'A collection of creative sounds and musical ideas representing growth, discovery and artistic expression.',
                        coverImage: 'assets/images/lungelo.jpg',
                        coverImageAlt: 'The Journey EP artwork',
                        platform: 'SoundCloud',
                        musicUrl: 'https://example.com/replace-with-lungelo-ep',
                        releaseYear: '2026',
                    },
                ],

                preview: true,
            },
            {
                slug: 'featured-musician',
                name: 'Lungelo',
                category: 'Music & Entertainment',
                location: 'Tshepisong',
                tagline: 'Giving local sound a platform to be heard.',

                biography:
                    'Lungelo is an emerging local artist with a passion for using music as a form of expression, connection and storytelling. Inspired by everyday experiences, personal creativity and the energy of the community, Lungelo continues to explore a sound and style that reflects an individual musical journey. Through music, performance and creative collaboration, Lungelo hopes to connect with listeners and contribute to the growing creative culture of Tshepisong.',

                icon: '🎵',

                // Creative photographs
                profileImage: 'assets/images/kasi.jpg',
                profileImageAlt: 'Lungelo - Featured local musician',

                coverImage: undefined,
                coverImageAlt: 'Lungelo musician cover photograph',

                // Specialties
                specialties: [
                    'Music',
                    'Live performance',
                    'Songwriting',
                    'Creative expression',
                    'Music collaboration',
                ],

                // Achievements
                achievements: [
                    'Emerging local music talent',
                    'Developing original musical projects',
                    'Contributing to the local creative community',
                ],

                // Portfolio
                portfolio: [
                    {
                        title: 'Music showcase',
                        description:
                            'Discover music, releases and creative sounds from Lungelo.',
                        icon: '🎧',
                        image: 'assets/images/lungelo.jpg',
                        imageAlt: 'Lungelo music showcase',
                    },
                    {
                        title: 'Live performance',
                        description:
                            'A glimpse into live performances, rehearsals and musical experiences.',
                        icon: '🎤',
                        image: undefined,
                        imageAlt: 'Lungelo performing live',
                    },
                    {
                        title: 'Behind the music',
                        description:
                            'Explore the inspiration, creativity and stories behind the music.',
                        icon: '🎼',
                        image: undefined,
                        imageAlt: 'Behind the scenes music production',
                    },
                ],

                // MUSIC SHOWCASE
                musicShowcase: [
                    {
                        title: 'A New Beginning',
                        releaseType: 'Single',
                        description:
                            'An expressive introduction to Lungelo’s musical journey. A track inspired by fresh beginnings, ambition and the courage to follow your dreams.',
                        coverImage: 'assets/images/lungelo.jpg',
                        coverImageAlt: 'A New Beginning single artwork',
                        platform: 'YouTube',
                        musicUrl: 'https://example.com/replace-with-lungelo-track-1',
                        releaseYear: '2026',
                    },
                    {
                        title: 'Through My Eyes',
                        releaseType: 'Single',
                        description:
                            'A creative expression of everyday experiences, emotions and the world from an artist’s perspective.',
                        coverImage: 'assets/images/lungelo.jpg',
                        coverImageAlt: 'Through My Eyes single artwork',
                        platform: 'Spotify',
                        musicUrl: 'https://example.com/replace-with-lungelo-track-2',
                        releaseYear: '2026',
                    },
                    {
                        title: 'The Journey EP',
                        releaseType: 'EP',
                        description:
                            'A collection of creative sounds and musical ideas representing growth, discovery and artistic expression.',
                        coverImage: 'assets/images/lungelo.jpg',
                        coverImageAlt: 'The Journey EP artwork',
                        platform: 'SoundCloud',
                        musicUrl: 'https://example.com/replace-with-lungelo-ep',
                        releaseYear: '2026',
                    },
                ],

                preview: true,
            },


            // ==========================================
            // FASHION & HANDMADE PROFILE
            // ==========================================

            {
                slug: 'fashion-and-handmade',
                name: 'Fashion & Handmade Preview',
                category: 'Fashion & Design',
                location: 'Tshepisong',
                tagline: 'Creativity, craftsmanship and ideas made by hand.',

                biography:
                    'This demonstration profile represents the clothing creators, knitters, illustrators and makers in our community. The final profile can showcase handmade products, design processes and the story behind each creative business or personal project.',

                icon: '🧵',

                profileImage: undefined,
                profileImageAlt: 'Featured fashion and handmade creative portrait',

                coverImage: undefined,
                coverImageAlt: 'Fashion and handmade creative cover photograph',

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
                        description:
                            'A space for approved clothing and fashion photographs.',
                        icon: '👕',
                        image: undefined,
                        imageAlt: 'Local fashion and clothing designs',
                    },
                    {
                        title: 'Handmade creations',
                        description:
                            'A space to showcase knitting and handmade work.',
                        icon: '🧶',
                        image: undefined,
                        imageAlt: 'Handmade knitting and craft creations',
                    },
                    {
                        title: 'Art and illustration',
                        description:
                            'A space for approved drawings and original designs.',
                        icon: '🎨',
                        image: undefined,
                        imageAlt: 'Original artwork and illustrations',
                    },
                ],

                musicShowcase: [],

                preview: true,
            },


            // ==========================================
            // DANCE & PERFORMANCE PROFILE
            // ==========================================

            {
                slug: 'dance-and-performance',
                name: 'Dance Profile Preview',
                category: 'Dance & Performance',
                location: 'Tshepisong',
                tagline: 'Movement, expression and performance.',

                biography:
                    'This demonstration profile is designed for a local dancer or performer. A completed profile can introduce their dance style, performance experience, creative journey and opportunities to collaborate or perform.',

                icon: '💃',

                profileImage: undefined,
                profileImageAlt: 'Featured local dancer portrait',

                coverImage: undefined,
                coverImageAlt: 'Dance and performance cover photograph',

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
                        description:
                            'A space for an approved dance photograph or video.',
                        icon: '💃',
                        image: undefined,
                        imageAlt: 'Local dancer showcase',
                    },
                    {
                        title: 'Performance moments',
                        description:
                            'A space to highlight approved performance highlights.',
                        icon: '🎭',
                        image: undefined,
                        imageAlt: 'Dance performance moments',
                    },
                    {
                        title: 'Creative journey',
                        description:
                            'A space to introduce the performer and their story.',
                        icon: '✨',
                        image: undefined,
                        imageAlt: 'Dancer creative journey',
                    },
                ],

                musicShowcase: [],

                preview: true,
            },

        ];

        return profiles.find(profile => profile.slug === slug) ?? null;
    }
}
