
export interface SpotlightStoryImage {
    id: string;
    src: string;
    alt: string;
    caption?: string;
}

export interface SpotlightStoryVideo {
    id: string;
    title: string;
    src: string;
    poster?: string;
    caption?: string;
}

export interface SpotlightStory {
    id: string;
    slug: string;
    category: string;
    title: string;
    excerpt: string;
    dateLabel: string;
    location: string;
    coverImage: string;
    author: string;
    content: string[];
    images: SpotlightStoryImage[];
    videos: SpotlightStoryVideo[];
    sponsors?: string[];
    featured: boolean;
}
