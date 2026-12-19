
import { Routes } from '@angular/router';
import { LeadersComponent } from './features/leaders/leaders.component';
import { ServiceTrackerPageComponent } from './features/service-tracker/service-tracker-page/service-tracker-page.component';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then(m => m.HomeComponent),
    title: 'Home | Tshepisong Community Hub',
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./features/about/about.component').then(m => m.AboutComponent),
    title: 'About Tshepisong | Community Hub',
  },
  {
    path: 'spotlight',
    loadComponent: () =>
      import('./features/spotlight/spotlight.component').then(m => m.SpotlightComponent),
    title: 'Community Spotlight | Tshepisong',
  },
  {
    path: 'businesses',
    loadComponent: () =>
      import('./features/businesses/businesses.component').then(m => m.BusinessesComponent),
    title: 'Local Businesses | Tshepisong',
  },

  // Local Creatives
  {
    path: 'local-creatives/:slug',
    loadComponent: () =>
      import('./features/local-creatives/pages/creative-profile/creative-profile.component')
        .then(m => m.CreativeProfileComponent),
    title: 'Creative Profile | Tshepisong Community Hub',
  },
  {
    path: 'local-creatives',
    loadComponent: () =>
      import('./features/local-creatives/pages/creatives/creatives.component')
        .then(m => m.CreativesComponent),
    title: 'Local Creatives | Tshepisong Community Hub',
  },

  {
    path: 'services',
    loadComponent: () =>
      import('./features/services/services.component').then(m => m.ServicesComponent),
    title: 'Services | Tshepisong Community Hub',
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./features/contact/contact.component').then(m => m.ContactComponent),
    title: 'Get Involved | Tshepisong Community Hub',
  },
  {
    path: 'leaders',
    component: LeadersComponent,
    title: 'Community Leaders | Tshepisong Community Hub',
  },
  {
    path: 'careers',
    loadComponent: () =>
      import('./features/youth/sections/careers/careers.component')
        .then(m => m.CareersComponent),
    title: 'Careers & Opportunities | Tshepisong Community Hub',
  },

  // Backwards compatibility for older Opportunities links
  {
    path: 'opportunities',
    redirectTo: 'careers',
    pathMatch: 'full',
  },

  {
    path: 'community-heroes/:slug',
    loadComponent: () =>
      import('./features/community-heroes/community-hero-article.component')
        .then(m => m.CommunityHeroArticleComponent),
    title: 'Community Hero Story | Tshepisong Community Hub',
  },
  {
    path: 'community-heroes',
    loadComponent: () =>
      import('./features/community-heroes/community-heroes.component')
        .then(m => m.CommunityHeroesComponent),
    title: 'Community Heroes | Tshepisong Community Hub',
  },

  {
    path: 'service-tracker',
    component: ServiceTrackerPageComponent,
    title: 'Service Tracker | Tshepisong Community Hub',
  },
  {
    path: 'spotlight/stories/:slug',
    loadComponent: () =>
      import('./features/spotlight/pages/spotlight-story-detail/spotlight-story-detail.component')
        .then(m => m.SpotlightStoryDetailComponent),
    title: 'Community Story | Tshepisong Community Hub'
  },

  {
    path: '**',
    redirectTo: '',
  },
];
