
import { Component, signal, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  route: string;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent {
  mobileOpen = signal(false);
  mobileExpanded = signal<string | null>(null);

  navGroups: NavGroup[] = [
    {
      label: 'Explore',
      items: [
        { label: 'Community Spotlight', route: '/spotlight' },
        { label: 'Business Directory', route: '/businesses' },
        { label: 'Local Creatives', route: '/local-creatives' },
      ],
    },
    {
      label: 'Opportunities',
      items: [
        { label: 'Jobs & Careers', route: '/careers' },
      ],
    },
    {
      label: 'Community',
      items: [
        { label: 'Community Leaders', route: '/leaders' },
        { label: 'Community Services', route: '/services' },
      ],
    },
  ];

  toggleMobile(): void {
    this.mobileOpen.update(value => !value);
  }

  toggleGroup(label: string): void {
    this.mobileExpanded.update(value => value === label ? null : label);
  }

  closeMobile(): void {
    this.mobileOpen.set(false);
    this.mobileExpanded.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMobile();
  }
}
