
import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, SectionHeaderComponent],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
})
export class AboutComponent {
  selectedImageIndex: number | null = null;

  values = [
    {
      emoji: '🤝',
      title: 'Ubuntu',
      desc: 'Our strength comes from togetherness. We look out for one another and recognise the value every person brings.',
    },
    {
      emoji: '🏡',
      title: 'Pride of Place',
      desc: 'Our homes, streets, schools and shared spaces are part of our identity. Tshepisong is a community worth celebrating.',
    },
    {
      emoji: '🌱',
      title: 'Growth & Opportunity',
      desc: 'We believe in creating opportunities through education, entrepreneurship, creativity and community participation.',
    },
  ];

  facts = [
    { num: 'Gauteng', label: 'Province' },
    { num: 'Roodepoort', label: 'Area' },
    { num: '1998', label: 'Established' },
    { num: '6.56 km²', label: 'Area size' },
    { num: '6,142', label: 'Residential stands' },
    { num: 'Hope', label: 'Meaning of Tshepisong' },
  ];

  communityHighlights = [
    {
      emoji: '👥',
      title: 'Our People',
      desc: 'Families, young people, entrepreneurs, educators and community leaders who contribute to everyday life.',
    },
    {
      emoji: '🎨',
      title: 'Our Culture',
      desc: 'Music, art, sport, creativity and traditions that bring people together and express our community identity.',
    },
    {
      emoji: '🚀',
      title: 'Our Ambition',
      desc: 'A community with aspirations for learning, opportunity, entrepreneurship and a brighter future.',
    },
  ];

  aboutImages = Array.from({ length: 14 }, (_, i) => ({
    id: i + 1,
    src: `assets/images/about/about-${i + 1}.jpg`,
    alt: `Tshepisong community photograph ${i + 1}`,
    caption: `A glimpse of Tshepisong · Photograph ${i + 1}`,
  }));

  get activeImage() {
    return this.selectedImageIndex === null
      ? null
      : this.aboutImages[this.selectedImageIndex] ?? null;
  }

  openGallery(index: number): void {
    this.selectedImageIndex = index;
  }

  closeGallery(): void {
    this.selectedImageIndex = null;
  }

  showNextImage(): void {
    if (this.selectedImageIndex === null) return;

    this.selectedImageIndex =
      (this.selectedImageIndex + 1) % this.aboutImages.length;
  }

  showPreviousImage(): void {
    if (this.selectedImageIndex === null) return;

    this.selectedImageIndex =
      (this.selectedImageIndex - 1 + this.aboutImages.length) %
      this.aboutImages.length;
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent): void {
    if (this.selectedImageIndex === null) return;

    if (event.key === 'Escape') {
      this.closeGallery();
    } else if (event.key === 'ArrowRight') {
      this.showNextImage();
    } else if (event.key === 'ArrowLeft') {
      this.showPreviousImage();
    }
  }
}
